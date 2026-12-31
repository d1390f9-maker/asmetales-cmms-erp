import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CotizacionesService } from './cotizaciones.service';
import { CreateCotizacionDto, UpdateCotizacionDto } from './dto/create-cotizacion.dto';

@ApiTags('Cotizaciones') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('cotizaciones')
@Controller('cotizaciones')
export class CotizacionesController {
  constructor(private readonly service: CotizacionesService) {}

  @Get() @ApiOperation({ summary: 'Listar cotizaciones' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('tipo_documento') tipo?: string, @Query('proveedor_id') provId?: string) { return this.service.findAll(eid, tipo, provId, cid || undefined); }

  @Get(':id') @ApiOperation({ summary: 'Obtener cotización' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear cotización con detalle' })
  create(@Body() dto: CreateCotizacionDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar cotización' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateCotizacionDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Get(':id/detalle') @ApiOperation({ summary: 'Detalle de cotización' })
  detalle(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.detalle(id, eid); }

  @Post('recalcular-totales') @ApiOperation({ summary: 'Recalcular totales de todas las cotizaciones desde sus detalles' })
  recalcular(@CurrentUser('empresa_id') eid: string) { return this.service.recalcularTotales(eid); }

  @Post(':id/convertir-factura') @ApiOperation({ summary: 'Convertir cotización aprobada en factura' })
  convertirAFactura(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.convertirAFactura(id, eid); }

  @Post(':id/generar-os') @ApiOperation({ summary: 'Generar Orden de Servicio desde cotización aprobada' })
  generarOS(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.convertirAOS(id, eid); }
}
