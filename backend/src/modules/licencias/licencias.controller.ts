import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  UseGuards,
  Request,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { LicenciasService } from './licencias.service';
import {
  CreatePlanDto,
  UpdatePlanDto,
  CreateSuscripcionDto,
  UpdateSuscripcionDto,
} from './dto/licencias.dto';

@ApiTags('Licencias')
@ApiBearerAuth()
@Controller('licencias')
export class LicenciasController {
  constructor(private readonly service: LicenciasService) {}

  // ── Planes (super admin only) ────────────────────────

  @Get('planes')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Listar planes disponibles' })
  findAllPlanes() {
    return this.service.findAllPlanes();
  }

  @Get('planes/:id')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Detalle de un plan' })
  findPlan(@Param('id') id: string) {
    return this.service.findPlan(id);
  }

  @Post('planes')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Crear plan (super admin)' })
  createPlan(@Body() dto: CreatePlanDto) {
    return this.service.createPlan(dto);
  }

  @Put('planes/:id')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar plan (super admin)' })
  updatePlan(@Param('id') id: string, @Body() dto: UpdatePlanDto) {
    return this.service.updatePlan(id, dto);
  }

  // ── Suscripciones ────────────────────────────────────

  @Get('suscripciones')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Suscripciones de mi empresa' })
  findMySuscripciones(@Request() req: any) {
    return this.service.findSuscripcionesByEmpresa(req.user.empresa_id);
  }

  @Get('suscripciones/empresa/:empresaId')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Suscripciones de una empresa (super admin)' })
  findSuscripcionesByEmpresa(@Param('empresaId') empresaId: string) {
    return this.service.findSuscripcionesByEmpresa(empresaId);
  }

  @Post('suscripciones')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Crear suscripción (super admin)' })
  createSuscripcion(@Body() dto: CreateSuscripcionDto) {
    return this.service.createSuscripcion(dto);
  }

  @Put('suscripciones/:id')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Actualizar suscripción (super admin)' })
  updateSuscripcion(@Param('id') id: string, @Body() dto: UpdateSuscripcionDto) {
    return this.service.updateSuscripcion(id, dto);
  }

  // ── Módulos ──────────────────────────────────────────

  @Get('modulos')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Catálogo de módulos' })
  findAllModulos() {
    return this.service.findAllModulos();
  }

  @Get('modulos/habilitados')
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Módulos habilitados para mi empresa' })
  getModulosHabilitados(@Request() req: any) {
    return this.service.getModulosHabilitados(req.user.empresa_id);
  }

  // ── Audit Log ────────────────────────────────────────

  @Get('audit')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  @ApiOperation({ summary: 'Consultar audit log (super admin)' })
  findAudit(@Request() req: any, @Query('limit') limit?: string) {
    return this.service.findAuditByEmpresa(
      req.user.empresa_id,
      limit ? parseInt(limit, 10) : 100,
    );
  }
}
