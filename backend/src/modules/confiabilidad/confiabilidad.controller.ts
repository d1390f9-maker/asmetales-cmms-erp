import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ConfiabilidadService } from './confiabilidad.service';
import { CreateAmefDto, UpdateAmefDto, CreateModoFallaDto, UpdateModoFallaDto } from './confiabilidad.dto';

@ApiTags('Confiabilidad / AMEF')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('confiabilidad')
export class ConfiabilidadController {
  constructor(private readonly service: ConfiabilidadService) {}

  // ─── Indicadores de Confiabilidad ─────────────────────────────────

  @Get('indicadores/flota')
  @ApiOperation({ summary: 'MTBF/MTTR/Disponibilidad de toda la flota' })
  getFlota(@CurrentUser('empresa_id') eid: string, @Query('meses') meses?: string) {
    return this.service.getIndicadoresFlota(eid, meses ? parseInt(meses) : 12);
  }

  @Get('indicadores/activo/:activoId')
  @ApiOperation({ summary: 'MTBF/MTTR/Disponibilidad de un activo' })
  getActivo(@CurrentUser('empresa_id') eid: string, @Param('activoId') aid: string, @Query('meses') meses?: string) {
    return this.service.getIndicadoresActivo(eid, aid, meses ? parseInt(meses) : 12);
  }

  @Get('tendencia/:activoId')
  @ApiOperation({ summary: 'Tendencia mensual de fallas de un activo' })
  getTendencia(@CurrentUser('empresa_id') eid: string, @Param('activoId') aid: string, @Query('meses') meses?: string) {
    return this.service.getTendenciaFallas(eid, aid, meses ? parseInt(meses) : 12);
  }

  @Get('distribucion-modos')
  @ApiOperation({ summary: 'Distribución de modos de falla (global o por activo)' })
  getDistribucion(@CurrentUser('empresa_id') eid: string, @Query('activo_id') aid?: string) {
    return this.service.getDistribucionModosFalla(eid, aid);
  }

  @Get('top-criticos')
  @ApiOperation({ summary: 'Top activos más críticos por cantidad de fallas' })
  getTopCriticos(@CurrentUser('empresa_id') eid: string, @Query('limit') limit?: string) {
    return this.service.getTopActivosCriticos(eid, limit ? parseInt(limit) : 10);
  }

  // ─── AMEF CRUD ────────────────────────────────────────────────────

  @Get('amef')
  @ApiOperation({ summary: 'Listar análisis AMEF' })
  findAllAmef(@CurrentUser('empresa_id') eid: string) {
    return this.service.findAllAmef(eid);
  }

  @Get('amef/:id')
  @ApiOperation({ summary: 'Detalle de un análisis AMEF' })
  findOneAmef(@CurrentUser('empresa_id') eid: string, @Param('id') id: string) {
    return this.service.findOneAmef(eid, id);
  }

  @Post('amef')
  @ApiOperation({ summary: 'Crear análisis AMEF' })
  createAmef(@CurrentUser('empresa_id') eid: string, @Body() dto: CreateAmefDto) {
    return this.service.createAmef({ ...dto, empresa_id: eid });
  }

  @Put('amef/:id')
  @ApiOperation({ summary: 'Actualizar análisis AMEF' })
  updateAmef(@CurrentUser('empresa_id') eid: string, @Param('id') id: string, @Body() dto: UpdateAmefDto) {
    return this.service.updateAmef(eid, id, dto);
  }

  @Delete('amef/:id')
  @ApiOperation({ summary: 'Eliminar análisis AMEF' })
  deleteAmef(@CurrentUser('empresa_id') eid: string, @Param('id') id: string) {
    return this.service.deleteAmef(eid, id);
  }

  // ─── Modos de Falla ───────────────────────────────────────────────

  @Get('amef/:analisisId/modos')
  @ApiOperation({ summary: 'Listar modos de falla de un AMEF' })
  findModos(@CurrentUser('empresa_id') eid: string, @Param('analisisId') aid: string) {
    return this.service.findModosByAmef(eid, aid);
  }

  @Get('amef/:analisisId/resumen')
  @ApiOperation({ summary: 'Resumen RPN de un análisis AMEF' })
  getResumen(@CurrentUser('empresa_id') eid: string, @Param('analisisId') aid: string) {
    return this.service.getResumenAmef(eid, aid);
  }

  @Post('modos')
  @ApiOperation({ summary: 'Agregar modo de falla a un AMEF' })
  createModo(@CurrentUser('empresa_id') eid: string, @Body() dto: CreateModoFallaDto) {
    return this.service.createModo({ ...dto, empresa_id: eid });
  }

  @Put('modos/:id')
  @ApiOperation({ summary: 'Actualizar modo de falla' })
  updateModo(@CurrentUser('empresa_id') eid: string, @Param('id') id: string, @Body() dto: UpdateModoFallaDto) {
    return this.service.updateModo(eid, id, dto);
  }

  @Delete('modos/:id')
  @ApiOperation({ summary: 'Eliminar modo de falla' })
  deleteModo(@CurrentUser('empresa_id') eid: string, @Param('id') id: string) {
    return this.service.deleteModo(eid, id);
  }
}
