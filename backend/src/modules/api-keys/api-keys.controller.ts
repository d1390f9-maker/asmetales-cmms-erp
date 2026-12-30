import { Controller, Get, Post, Delete, Body, Param, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { ApiKey } from './api-key.entity';
import * as crypto from 'crypto';

@ApiTags('API Keys')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api-keys')
export class ApiKeysController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Listar API keys del tenant (sin mostrar la key completa)' })
  async list(@Req() req: any) {
    const repo = this.ds.getRepository(ApiKey);
    const keys = await repo.find({
      where: { empresa_id: req.user.empresa_id },
      select: ['id', 'nombre', 'key_prefix', 'permisos', 'activa', 'ultimo_uso', 'uso_total', 'expira_en', 'created_at'],
      order: { created_at: 'DESC' },
    });
    return keys;
  }

  @Post()
  @ApiOperation({ summary: 'Generar nueva API key (devuelve key completa solo esta vez)' })
  async create(@Req() req: any, @Body() body: { nombre: string; permisos?: string[] }) {
    const rawKey = `apk_${crypto.randomBytes(32).toString('hex')}`;
    const keyHash = crypto.createHash('sha256').update(rawKey).digest('hex');
    const keyPrefix = rawKey.slice(0, 11);

    const repo = this.ds.getRepository(ApiKey);
    const apiKey = await repo.save(repo.create({
      empresa_id: req.user.empresa_id,
      nombre: body.nombre,
      key_hash: keyHash,
      key_prefix: keyPrefix,
      permisos: body.permisos || ['read'],
      activa: true,
    }));

    return {
      id: apiKey.id,
      nombre: apiKey.nombre,
      key: rawKey,
      key_prefix: keyPrefix,
      message: 'Guarda esta key — no se mostrará de nuevo',
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Revocar API key' })
  async revoke(@Param('id') id: number, @Req() req: any) {
    const repo = this.ds.getRepository(ApiKey);
    await repo.update({ id, empresa_id: req.user.empresa_id }, { activa: false });
    return { revoked: true };
  }
}
