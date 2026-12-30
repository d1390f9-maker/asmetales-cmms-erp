import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { ComprasService } from './compras.service';
import { CreateOrdenCompraDto, CreateDetalleOrdenCompraDto } from './dto/create-compra.dto';

@ApiTags('Compras')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('orden_compra')
@RequiereModulo('compras')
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
  create(@Body() data: CreateOrdenCompraDto, @Req() req: any) {
    return this.service.create(req.user.empresa_id, data);
  }

  @Put('ordenes/:id')
  update(@Param('id') id: string, @Body() data: Partial<CreateOrdenCompraDto>, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, data);
  }

  @Delete('ordenes/:id')
  deleteOrden(@Param('id') id: string, @Req() req: any) {
    return this.service.delete(id, req.user.empresa_id);
  }

  @Get('ordenes/:id/detalles')
  findDetalles(@Param('id') id: string, @Req() req: any) {
    return this.service.findDetalles(id, req.user.empresa_id);
  }

  @Post('detalles')
  createDetalle(@Body() data: CreateDetalleOrdenCompraDto, @Req() req: any) {
    return this.service.createDetalle(req.user.empresa_id, data);
  }

  @Post('ordenes/:id/recibir')
  recibirOrden(@Param('id') id: string, @Req() req: any) {
    return this.service.recibirOrden(id, req.user.empresa_id);
  }
}
