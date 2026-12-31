import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { InspeccionesService } from './inspecciones.service';
import { CreateInspeccionDto, UpdateEstadoDto } from './dto/create-inspeccion.dto';

@ApiTags('Inspecciones 360°')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(EmpresaInterceptor)
@RequiereModulo('inspecciones')
@Controller('inspecciones')
export class InspeccionesController {
  constructor(private readonly service: InspeccionesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar inspecciones' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('activo_id') activoId?: string) {
    return this.service.findAll(eid, activoId, cid || undefined);
  }

  @Get('resumen')
  @ApiOperation({ summary: 'Resumen de inspecciones' })
  getResumen(@CurrentUser('empresa_id') eid: string) {
    return this.service.getResumen(eid);
  }

  @Get('plantilla/:activoId')
  @ApiOperation({ summary: 'Obtener plantilla de inspección para un equipo' })
  getPlantilla(@Param('activoId', ParseUUIDPipe) activoId: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.getPlantilla(activoId, eid);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Detalle de inspección' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.findOne(id, eid);
  }

  @Post()
  @ApiOperation({ summary: 'Crear inspección 360°' })
  create(@Body() dto: CreateInspeccionDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.create(dto, eid);
  }

  @Put(':id/estado')
  @ApiOperation({ summary: 'Cambiar estado de inspección' })
  updateEstado(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEstadoDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.updateEstado(id, dto, eid);
  }

  @Post(':id/detalles')
  @ApiOperation({ summary: 'Agregar detalle a inspección' })
  addDetalle(@Param('id', ParseUUIDPipe) id: string, @Body() body: any, @CurrentUser('empresa_id') eid: string) {
    return this.service.addDetalle(id, body, eid);
  }

  @Put(':id/detalles/:detalleId')
  @ApiOperation({ summary: 'Actualizar detalle de inspección' })
  updateDetalle(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('detalleId', ParseUUIDPipe) detalleId: string,
    @Body() body: any,
    @CurrentUser('empresa_id') eid: string,
  ) {
    return this.service.updateDetalle(id, detalleId, body, eid);
  }

  @Post(':id/calcular')
  @ApiOperation({ summary: 'Calcular calificación global' })
  calcular(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.calcularCalificacion(id, eid);
  }

  @Get(':id/reporte')
  @ApiOperation({ summary: 'Generar reporte de inspección' })
  generarReporte(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.generarReporte(id, eid);
  }

  @Post(':id/cotizacion')
  @ApiOperation({ summary: 'Convertir inspección a cotización' })
  convertirACotizacion(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.convertirACotizacion(id, eid);
  }

  @Post(':id/ot')
  @ApiOperation({ summary: 'Convertir inspección cotizada a OT' })
  convertirAOT(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.convertirAOT(id, eid);
  }

}
