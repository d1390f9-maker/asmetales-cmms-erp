import {
  Controller,
  Get,
  Put,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { ConfiguracionService } from './configuracion.service';
import { FeatureFlagsService } from '../../common/services/feature-flags.service';
import { LicenciasService } from '../licencias/licencias.service';
import { DataSource } from 'typeorm';
import { UpdateBrandingDto } from '../empresas/dto/branding.dto';

@ApiTags('Configuración')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('configuracion')
export class ConfiguracionController {
  constructor(
    private readonly configService: ConfiguracionService,
    private readonly licenciasService: LicenciasService,
  ) {}

  @Get('claves')
  @ApiOperation({ summary: 'Listar todas las claves de configuración' })
  findAllClaves() {
    return this.configService.findAllClaves();
  }

  @Get('tamanos')
  @ApiOperation({ summary: 'Listar tamaños de empresa y multiplicadores' })
  findAllTamanos() {
    return this.configService.findAllTamanos();
  }

  @Get('resolver/:clave')
  @ApiOperation({ summary: 'Resolver el valor efectivo de una clave para la empresa del usuario' })
  async resolver(@Param('clave') clave: string, @Request() req: any) {
    const user = req.user;
    return this.configService.resolver(clave, {
      empresa_id: user.empresa_id,
    });
  }

  @Put('valor')
  @ApiOperation({ summary: 'Establecer un valor de configuración' })
  async setValor(
    @Body() body: { clave: string; capa: string; ref_id?: string; valor: any },
    @Request() req: any,
  ) {
    return this.configService.setValor(
      body.clave,
      body.capa,
      body.ref_id || null,
      body.valor,
      req.user?.id,
    );
  }

  @Get('plantillas')
  @ApiOperation({ summary: 'Listar plantillas sectoriales activas' })
  findAllPlantillas() {
    return this.configService.findAllPlantillas();
  }

  @Get('plantillas/:clave')
  @ApiOperation({ summary: 'Obtener plantilla sectorial por clave' })
  findPlantilla(@Param('clave') clave: string) {
    return this.configService.findPlantilla(clave);
  }

  @Post('plantillas')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Crear plantilla sectorial (super admin)' })
  createPlantilla(@Body() body: any) {
    return this.configService.createPlantilla(body);
  }

  @Put('plantillas/:clave')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar plantilla sectorial (super admin)' })
  updatePlantilla(@Param('clave') clave: string, @Body() body: any) {
    return this.configService.updatePlantilla(clave, body);
  }

  @Post('plantillas/:clave/aplicar/:empresaId')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Aplicar plantilla a un tenant (super admin)' })
  aplicarPlantilla(@Param('clave') clave: string, @Param('empresaId') empresaId: string) {
    return this.configService.aplicarPlantilla(clave, empresaId);
  }
}

@ApiTags('Contexto')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('me')
export class ContextoController {
  constructor(
    private readonly configService: ConfiguracionService,
    private readonly licenciasService: LicenciasService,
    private readonly featureFlagsService: FeatureFlagsService,
    private readonly ds: DataSource,
  ) {}

  @Get('contexto')
  @ApiOperation({ summary: 'Obtener contexto completo del usuario: módulos, permisos, config, feature flags, tenant info' })
  async getContexto(@Request() req: any) {
    const user = req.user;
    const empresaId = user.empresa_id;

    const [modulosHabilitados, config, featureFlags, empresa] = await Promise.all([
      this.licenciasService.getModulosHabilitados(empresaId),
      this.configService.getContextoEmpresa(empresaId),
      this.featureFlagsService.getAll(empresaId),
      this.ds.getRepository('empresas').findOne({ where: { id: empresaId }, select: ['id', 'nombre_comercial', 'pais_principal', 'idioma_default', 'moneda_reporte'] }),
    ]);

    return {
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        es_super_admin: user.es_super_admin || false,
      },
      empresa_id: empresaId,
      empresa_nombre: empresa?.nombre_comercial || '',
      pais: empresa?.pais_principal || 'CO',
      idioma: empresa?.idioma_default || 'es-CO',
      moneda: empresa?.moneda_reporte || 'COP',
      modulos: modulosHabilitados,
      permisos: user.permisos || [],
      config,
      feature_flags: featureFlags,
    };
  }

  @Get('suscripcion')
  @ApiOperation({ summary: 'Mi suscripción actual: plan, estado, vencimiento, módulos' })
  async getSuscripcion(@Request() req: any) {
    const empresaId = req.user.empresa_id;
    const rows = await this.ds.query(`
      SELECT s.id, s.estado, s.fecha_inicio, s.fecha_fin, s.monto_mensual,
             s.tamano_clave, s.modulos_adicionales,
             p.clave AS plan_clave, p.nombre AS plan_nombre, p.descripcion AS plan_descripcion,
             p.modulos_incluidos, p.precio_suscripcion_mensual,
             e.razon_social, e.nombre_comercial, e.pais_principal, e.moneda_reporte,
             e.estado_licencia, e.licencia_vence
      FROM suscripciones s
      JOIN planes p ON s.plan_id = p.id
      JOIN empresas e ON e.id = s.empresa_id
      WHERE s.empresa_id = $1
      ORDER BY s.fecha_inicio DESC
      LIMIT 1
    `, [empresaId]);
    return rows[0] || { error: 'Sin suscripción activa' };
  }

  @Get('perfil')
  @ApiOperation({ summary: 'Mi perfil de usuario' })
  async getPerfil(@Request() req: any) {
    const rows = await this.ds.query(`
      SELECT u.id, u.nombre, u.email, u.cargo, u.activo, u.created_at,
             r.nombre AS rol_nombre
      FROM usuarios u
      LEFT JOIN roles r ON u.rol_id = r.id
      WHERE u.id = $1
    `, [req.user.id || req.user.sub]);
    return rows[0] || {};
  }

  @Put('perfil')
  @ApiOperation({ summary: 'Actualizar mi nombre y cargo' })
  async updatePerfil(@Request() req: any, @Body() body: { nombre?: string; cargo?: string }) {
    const userId = req.user.id || req.user.sub;
    const fields: string[] = [];
    const params: any[] = [];
    let idx = 1;
    if (body.nombre) { fields.push(`nombre = $${idx++}`); params.push(body.nombre); }
    if (body.cargo) { fields.push(`cargo = $${idx++}`); params.push(body.cargo); }
    if (fields.length === 0) return { updated: false };
    params.push(userId);
    await this.ds.query(`UPDATE usuarios SET ${fields.join(', ')} WHERE id = $${idx}`, params);
    return { updated: true };
  }

  @Put('cambiar-password')
  @ApiOperation({ summary: 'Cambiar mi contraseña' })
  async cambiarPassword(@Request() req: any, @Body() body: { actual: string; nueva: string }) {
    const bcrypt = await import('bcrypt');
    const userId = req.user.id || req.user.sub;
    const rows = await this.ds.query('SELECT password_hash FROM usuarios WHERE id = $1', [userId]);
    if (!rows[0]) return { error: 'Usuario no encontrado' };
    const valid = await bcrypt.compare(body.actual, rows[0].password_hash);
    if (!valid) return { error: 'Contraseña actual incorrecta' };
    if (!body.nueva || body.nueva.length < 8) return { error: 'La nueva contraseña debe tener al menos 8 caracteres' };
    const hash = await bcrypt.hash(body.nueva, 10);
    await this.ds.query('UPDATE usuarios SET password_hash = $1 WHERE id = $2', [hash, userId]);
    return { updated: true };
  }

  @Get('branding')
  @ApiOperation({ summary: 'Obtener branding del tenant' })
  async getBranding(@Request() req: any) {
    const empresaId = req.user.empresa_id;
    const rows = await this.ds.query(
      `SELECT logo_url, favicon_url, color_primario, color_secundario, nombre_app FROM empresas WHERE id = $1`,
      [empresaId],
    );
    return rows[0] || {};
  }

  @Put('branding')
  @ApiOperation({ summary: 'Actualizar branding del tenant' })
  async updateBranding(@Request() req: any, @Body() dto: UpdateBrandingDto) {
    const empresaId = req.user.empresa_id;
    const fields: string[] = [];
    const params: any[] = [];
    let idx = 1;
    for (const [key, val] of Object.entries(dto)) {
      if (val !== undefined) { fields.push(`${key} = $${idx++}`); params.push(val); }
    }
    if (fields.length === 0) return { updated: false };
    params.push(empresaId);
    await this.ds.query(`UPDATE empresas SET ${fields.join(', ')} WHERE id = $${idx}`, params);
    return { updated: true };
  }
}
