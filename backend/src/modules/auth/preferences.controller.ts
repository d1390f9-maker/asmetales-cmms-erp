import { Controller, Get, Put, Body, UseGuards, Req } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { DataSource } from 'typeorm';
import { IsOptional, IsString, IsBoolean } from 'class-validator';

class UpdatePreferencesDto {
  @IsOptional() @IsString() idioma?: string;
  @IsOptional() @IsString() tema?: string;
  @IsOptional() @IsString() timezone?: string;
  @IsOptional() @IsBoolean() notif_email?: boolean;
  @IsOptional() @IsBoolean() notif_push?: boolean;
  @IsOptional() @IsBoolean() notif_ot_asignada?: boolean;
  @IsOptional() @IsBoolean() notif_pm_vencido?: boolean;
  @IsOptional() @IsBoolean() notif_stock_bajo?: boolean;
  @IsOptional() @IsBoolean() notif_factura_vencer?: boolean;
  @IsOptional() @IsString() formato_fecha?: string;
  @IsOptional() @IsString() pagina_inicio?: string;
}

@ApiTags('Preferencias')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('me/preferencias')
export class PreferencesController {
  constructor(private readonly ds: DataSource) {}

  @Get()
  @ApiOperation({ summary: 'Obtener preferencias del usuario' })
  async get(@Req() req: any) {
    const userId = req.user.id || req.user.sub;
    const [row] = await this.ds.query(
      `SELECT * FROM user_preferences WHERE usuario_id = $1`,
      [userId],
    );
    return row || this.defaults();
  }

  @Put()
  @ApiOperation({ summary: 'Actualizar preferencias' })
  async update(@Body() dto: UpdatePreferencesDto, @Req() req: any) {
    const userId = req.user.id || req.user.sub;

    const [existing] = await this.ds.query(
      `SELECT id FROM user_preferences WHERE usuario_id = $1`,
      [userId],
    );

    const fields = Object.entries(dto).filter(([, v]) => v !== undefined);
    if (fields.length === 0) return { ok: true };

    if (existing) {
      const sets = fields.map(([k], i) => `${k} = $${i + 2}`).join(', ');
      const vals = fields.map(([, v]) => v);
      await this.ds.query(
        `UPDATE user_preferences SET ${sets}, updated_at = NOW() WHERE usuario_id = $1`,
        [userId, ...vals],
      );
    } else {
      const cols = ['usuario_id', ...fields.map(([k]) => k)];
      const placeholders = cols.map((_, i) => `$${i + 1}`).join(', ');
      const vals = [userId, ...fields.map(([, v]) => v)];
      await this.ds.query(
        `INSERT INTO user_preferences (${cols.join(', ')}) VALUES (${placeholders})`,
        vals,
      );
    }

    return { ok: true };
  }

  private defaults() {
    return {
      idioma: 'es', tema: 'light', timezone: 'America/Bogota',
      notif_email: true, notif_push: true,
      notif_ot_asignada: true, notif_pm_vencido: true,
      notif_stock_bajo: true, notif_factura_vencer: true,
      formato_fecha: 'DD/MM/YYYY', pagina_inicio: '/dashboard',
    };
  }
}
