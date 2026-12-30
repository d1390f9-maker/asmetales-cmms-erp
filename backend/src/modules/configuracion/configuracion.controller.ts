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
}
