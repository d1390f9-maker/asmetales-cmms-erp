import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OrdenesTrabajoService } from './ordenes-trabajo.service';
import { CreateOtDto, UpdateOtDto, CreateOtRepuestoDto } from './dto/create-ot.dto';

@ApiTags('Ordenes de Trabajo') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('ot')
@Controller('ordenes-trabajo')
export class OrdenesTrabajoController {
  constructor(private readonly service: OrdenesTrabajoService) {}

  @Get() @ApiOperation({ summary: 'Listar OTs' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('activo_id') activoId?: string, @Query('cliente_id') clienteId?: string) {
    return this.service.findAll(eid, { activo_id: activoId, cliente_id: cid || clienteId });
  }

  @Get('estadisticas') @ApiOperation({ summary: 'Estadísticas de OTs' })
  estadisticas(@CurrentUser('empresa_id') eid: string) { return this.service.estadisticas(eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener OT' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear OT' })
  create(@Body() dto: CreateOtDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar OT' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOtDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Get(':id/repuestos') @ApiOperation({ summary: 'Repuestos de OT' })
  repuestos(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.repuestos(id, eid); }

  @Post(':id/repuestos') @ApiOperation({ summary: 'Agregar repuesto a OT' })
  addRepuesto(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CreateOtRepuestoDto) { return this.service.addRepuesto(id, dto); }

  @Get('historico/equipo/:activoId') @ApiOperation({ summary: 'Histórico repuestos por equipo' })
  historicoEquipo(@Param('activoId', ParseUUIDPipe) aid: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.historicoRepuestosEquipo(aid, eid);
  }

  @Get('historico/cliente/:clienteId') @ApiOperation({ summary: 'Histórico repuestos por cliente' })
  historicoCliente(@Param('clienteId', ParseUUIDPipe) cid: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.historicoRepuestosCliente(cid, eid);
  }
}
