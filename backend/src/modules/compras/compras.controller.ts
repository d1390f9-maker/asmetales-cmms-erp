import { Controller, Get, Post, Put, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ComprasService } from './compras.service';
import { OrdenCompra, DetalleOrdenCompra } from './compras.entity';

@ApiTags('Compras')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('compras')
export class ComprasController {
  constructor(private readonly service: ComprasService) {}

  @Get('ordenes')
  findAll(@Req() req: any) {
    return this.service.findAll(req.user.empresa_id);
  }

  @Get('ordenes/:id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.service.findById(id, req.user.empresa_id);
  }

  @Post('ordenes')
  create(@Body() data: Partial<OrdenCompra>, @Req() req: any) {
    return this.service.create(req.user.empresa_id, data);
  }

  @Put('ordenes/:id')
  update(@Param('id') id: string, @Body() data: Partial<OrdenCompra>, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, data);
  }

  @Get('ordenes/:id/detalles')
  findDetalles(@Param('id') id: string, @Req() req: any) {
    return this.service.findDetalles(id, req.user.empresa_id);
  }

  @Post('detalles')
  createDetalle(@Body() data: Partial<DetalleOrdenCompra>, @Req() req: any) {
    return this.service.createDetalle(req.user.empresa_id, data);
  }
}
