import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, ParseUUIDPipe, Inject } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { EmpresasService } from './empresas.service';
import { OnboardingService } from './onboarding.service';
import { CreateEmpresaDto, UpdateEmpresaDto, UpdateConfigDianDto } from './dto/create-empresa.dto';
import { OnboardingDto } from './dto/onboarding.dto';
import {
  UpdateTenantDto,
  CambiarPlanDto,
  ToggleActivoDto,
  AgregarModulosExtrasDto,
  CambiarEstadoSuscripcionDto,
  ExtenderTrialDto,
  CambiarTamanoDto,
} from './dto/tenant-management.dto';

@ApiTags('Empresas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('empresas')
export class EmpresasController {
  constructor(
    private readonly service: EmpresasService,
    private readonly onboarding: OnboardingService,
    private readonly jwtService: JwtService,
    private readonly ds: DataSource,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Listar empresas' })
  findAll() {
    return this.service.findAll();
  }

  @Get('mi-empresa')
  @ApiOperation({ summary: 'Obtener empresa del usuario autenticado' })
  getMiEmpresa(@Req() req: any) {
    return this.service.findOne(req.user.empresa_id);
  }

  @Get('mi-empresa/config-fiscal')
  @ApiOperation({ summary: 'Config fiscal del país del tenant (impuestos, retenciones, facturación electrónica)' })
  getConfigFiscal(@Req() req: any) {
    return this.onboarding.getConfigFiscalTenant(req.user.empresa_id);
  }

  @Put('configuracion-dian')
  @ApiOperation({ summary: 'Actualizar configuración DIAN de la empresa del usuario' })
  updateConfigDian(@Req() req: any, @Body() dto: UpdateConfigDianDto) {
    return this.service.update(req.user.empresa_id, dto as any);
  }

  @Get('plataforma/stats')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Estadísticas de la plataforma (super admin)' })
  estadisticasPlataforma() {
    return this.onboarding.estadisticasPlataforma();
  }

  @Get('tenants')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Listar todos los tenants (super admin)' })
  listarTenants() {
    return this.onboarding.listarTenants();
  }

  @Post('onboarding')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Crear nuevo tenant con wizard (super admin)' })
  crearTenant(@Body() dto: OnboardingDto) {
    return this.onboarding.crearTenant(dto);
  }

  @Get('tenants/analytics')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Analytics de la plataforma (super admin)' })
  async platformAnalytics() {
    const [tenantCount] = await this.ds.query(`SELECT COUNT(*) as total FROM empresas`);
    const [userCount] = await this.ds.query(`SELECT COUNT(*) as total FROM usuarios`);
    const planDist = await this.ds.query(`SELECT p.clave AS plan_clave, p.nombre, COUNT(*) as count FROM suscripciones s JOIN planes p ON p.id = s.plan_id GROUP BY p.clave, p.nombre ORDER BY count DESC`);
    const tamDist = await this.ds.query(`SELECT s.tamano_clave, COUNT(*) as count FROM suscripciones s WHERE s.tamano_clave IS NOT NULL GROUP BY s.tamano_clave ORDER BY count DESC`);
    const paisDist = await this.ds.query(`SELECT e.pais_principal as pais, COUNT(*) as count FROM empresas e WHERE e.pais_principal IS NOT NULL GROUP BY e.pais_principal ORDER BY count DESC`);
    const recentTenants = await this.ds.query(`SELECT id, nombre_comercial, pais_principal, created_at FROM empresas ORDER BY created_at DESC LIMIT 10`);
    const estadoSuscripciones = await this.ds.query(`SELECT s.estado, COUNT(*) as count FROM suscripciones s GROUP BY s.estado`);
    return {
      tenants_total: parseInt(tenantCount.total),
      usuarios_total: parseInt(userCount.total),
      distribucion_planes: planDist,
      distribucion_tamanos: tamDist,
      distribucion_paises: paisDist,
      tenants_recientes: recentTenants,
      estado_suscripciones: estadoSuscripciones,
    };
  }

  @Get('tenants/:id')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Detalle completo de un tenant (super admin)' })
  detalleTenant(@Param('id', ParseUUIDPipe) id: string) {
    return this.onboarding.detalleTenant(id);
  }

  @Put('tenants/:id')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar datos de un tenant (super admin)' })
  actualizarTenant(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateTenantDto) {
    return this.onboarding.actualizarTenant(id, dto);
  }

  @Put('tenants/:id/plan')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Cambiar plan de un tenant (super admin)' })
  cambiarPlan(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CambiarPlanDto) {
    return this.onboarding.cambiarPlan(id, dto);
  }

  @Put('tenants/:id/activar')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Activar/desactivar tenant (super admin)' })
  toggleActivo(@Param('id', ParseUUIDPipe) id: string, @Body() dto: ToggleActivoDto) {
    return this.onboarding.toggleActivo(id, dto);
  }

  @Put('tenants/:id/suscripcion-estado')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Cambiar estado de suscripción (super admin)' })
  cambiarEstadoSuscripcion(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CambiarEstadoSuscripcionDto) {
    return this.onboarding.cambiarEstadoSuscripcion(id, dto);
  }

  @Put('tenants/:id/extender-trial')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Extender periodo de trial (super admin)' })
  extenderTrial(@Param('id', ParseUUIDPipe) id: string, @Body() dto: ExtenderTrialDto) {
    return this.onboarding.extenderTrial(id, dto.dias);
  }

  @Put('tenants/:id/tamano')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Cambiar tamaño de empresa del tenant (super admin)' })
  cambiarTamano(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CambiarTamanoDto) {
    return this.onboarding.cambiarTamano(id, dto.tamano_clave);
  }

  @Post('tenants/:id/modulos-extras')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Agregar módulos extras a suscripción (super admin)' })
  agregarModulosExtras(@Param('id', ParseUUIDPipe) id: string, @Body() dto: AgregarModulosExtrasDto) {
    return this.onboarding.agregarModulosExtras(id, dto);
  }

  @Delete('tenants/:id/modulos-extras/:modulo')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Quitar módulo extra de suscripción (super admin)' })
  quitarModuloExtra(@Param('id', ParseUUIDPipe) id: string, @Param('modulo') modulo: string) {
    return this.onboarding.quitarModuloExtra(id, modulo);
  }

  @Post('tenants/:id/entidades-legales')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Crear entidad legal para un tenant (super admin)' })
  crearEntidadLegal(@Param('id', ParseUUIDPipe) id: string, @Body() body: any) {
    return this.onboarding.crearEntidadLegal(id, body);
  }

  @Put('tenants/:tenantId/entidades-legales/:entidadId')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar entidad legal de un tenant (super admin)' })
  actualizarEntidadLegal(
    @Param('tenantId', ParseUUIDPipe) tenantId: string,
    @Param('entidadId', ParseUUIDPipe) entidadId: string,
    @Body() body: any,
  ) {
    return this.onboarding.actualizarEntidadLegal(tenantId, entidadId, body);
  }

  @Delete('tenants/:tenantId/entidades-legales/:entidadId')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Eliminar entidad legal de un tenant (super admin)' })
  eliminarEntidadLegal(
    @Param('tenantId', ParseUUIDPipe) tenantId: string,
    @Param('entidadId', ParseUUIDPipe) entidadId: string,
  ) {
    return this.onboarding.eliminarEntidadLegal(tenantId, entidadId);
  }

  @Post('tenants/:id/datos-demo')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Generar datos demo (clientes, activos, OT, facturas, productos) para un tenant (super admin)' })
  generarDatosDemo(@Param('id', ParseUUIDPipe) tenantId: string) {
    return this.onboarding.generarDatosDemo(tenantId);
  }

  @Post('tenants/:id/impersonar')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Generar JWT temporal para operar como admin de otro tenant (super admin)' })
  async impersonarTenant(@Param('id', ParseUUIDPipe) tenantId: string, @Req() req: any) {
    const tenant = await this.onboarding.obtenerTenant(tenantId);
    const payload = {
      sub: req.user.id,
      email: req.user.email,
      empresa_id: tenantId,
      rol: 'Administrador',
      es_super_admin: true,
      cliente_id: null,
    };
    return {
      access_token: this.jwtService.sign(payload),
      tenant: { id: tenant.id, nombre_comercial: tenant.nombre_comercial, pais_principal: tenant.pais_principal, moneda_reporte: tenant.moneda_reporte },
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener empresa por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear empresa' })
  create(@Body() dto: CreateEmpresaDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar empresa' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEmpresaDto) {
    return this.service.update(id, dto);
  }

}
