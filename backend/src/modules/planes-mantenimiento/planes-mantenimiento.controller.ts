import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PlanesMantenimientoService } from './planes-mantenimiento.service';
import { CreatePmDto, UpdatePmDto } from './dto/create-pm.dto';

@ApiTags('Planes Mantenimiento') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('pm')
@Controller('planes-pm')
export class PlanesMantenimientoController {
  constructor(private readonly service: PlanesMantenimientoService) {}

  @Get() @ApiOperation({ summary: 'Listar planes PM' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('activo_id') activoId?: string) { return this.service.findAll(eid, activoId, cid || undefined); }

  @Get('vencidos') @ApiOperation({ summary: 'PM vencidos' })
  vencidos(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) { return this.service.vencidos(eid, cid || undefined); }

  @Get('presupuesto') @ApiOperation({ summary: 'Proyección presupuesto PM' })
  presupuesto(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('meses') meses?: string) {
    return this.service.presupuesto(eid, meses ? parseInt(meses) : 12, cid || undefined);
  }

  @Get(':id') @ApiOperation({ summary: 'Obtener plan PM' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear plan PM' })
  create(@Body() dto: CreatePmDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar plan PM' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdatePmDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Post(':id/ejecutar') @ApiOperation({ summary: 'Ejecutar PM — genera OT preventiva y actualiza próxima ejecución' })
  ejecutar(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.ejecutar(id, eid); }
}
