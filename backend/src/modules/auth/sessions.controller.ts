import { Controller, Get, Post, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { UserSession } from './session.entity';

@ApiTags('Sessions')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('auth/sessions')
export class SessionsController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Listar sesiones activas del usuario' })
  async list(@Req() req: any) {
    const userId = req.user.id || req.user.sub;
    const repo = this.ds.getRepository(UserSession);
    return repo.find({
      where: { usuario_id: userId, activa: true },
      order: { last_activity: 'DESC' },
    });
  }

  @Post(':id/revoke')
  @ApiOperation({ summary: 'Revocar sesión (cerrar sesión remota)' })
  async revoke(@Param('id') id: number, @Req() req: any) {
    const userId = req.user.id || req.user.sub;
    const repo = this.ds.getRepository(UserSession);
    await repo.update({ id, usuario_id: userId }, { activa: false });
    return { revoked: true };
  }

  @Post('revoke-all')
  @ApiOperation({ summary: 'Revocar todas las sesiones excepto la actual' })
  async revokeAll(@Req() req: any) {
    const userId = req.user.id || req.user.sub;
    await this.ds.query(
      `UPDATE user_sessions SET activa = false WHERE usuario_id = $1 AND activa = true`,
      [userId],
    );
    return { revoked_all: true };
  }
}
