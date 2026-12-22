import { Controller, Get, Post, Put, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { FacturacionService } from './facturacion.service';
import { Factura, DetalleFactura, ResolucionDian } from './facturacion.entity';

@ApiTags('Facturación')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('facturacion')
export class FacturacionController {
  constructor(private readonly service: FacturacionService) {}

  @Get('facturas')
  findAll(@Req() req: any) {
    return this.service.findAllFacturas(req.user.empresa_id);
  }

  @Get('facturas/:id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.service.findFacturaById(id, req.user.empresa_id);
  }

  @Post('facturas')
  create(@Body() data: Partial<Factura>, @Req() req: any) {
    return this.service.createFactura(req.user.empresa_id, data);
  }

  @Put('facturas/:id')
  update(@Param('id') id: string, @Body() data: Partial<Factura>, @Req() req: any) {
    return this.service.updateFactura(id, req.user.empresa_id, data);
  }

  @Get('facturas/:id/detalles')
  findDetalles(@Param('id') id: string, @Req() req: any) {
    return this.service.findDetallesByFactura(id, req.user.empresa_id);
  }

  @Post('detalles')
  createDetalle(@Body() data: Partial<DetalleFactura>, @Req() req: any) {
    return this.service.createDetalle(req.user.empresa_id, data);
  }

  @Get('resoluciones')
  findResoluciones(@Req() req: any) {
    return this.service.findAllResoluciones(req.user.empresa_id);
  }

  @Post('resoluciones')
  createResolucion(@Body() data: Partial<ResolucionDian>, @Req() req: any) {
    return this.service.createResolucion(req.user.empresa_id, data);
  }

  @Get('resumen')
  getResumen(@Req() req: any) {
    return this.service.getResumenFacturacion(req.user.empresa_id);
  }
}
