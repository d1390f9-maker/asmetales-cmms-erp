import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { ProduccionService } from './produccion.service';
import { CreateBOMDto, CreateOrdenProduccionDto } from './dto/create-produccion.dto';

@UseInterceptors(AuditInterceptor)
@Auditar('orden_produccion')
@RequiereModulo('produccion')
@Controller('produccion')
@UseGuards(JwtAuthGuard)
export class ProduccionController {
  constructor(private readonly service: ProduccionService) {}

  // --- BOM ---
  @Get('bom')
  findAllBOM(@Req() req: any) { return this.service.findAllBOM(req.user.empresa_id); }

  @Get('bom/:id')
  findOneBOM(@Param('id') id: string, @Req() req: any) { return this.service.findOneBOM(id, req.user.empresa_id); }

  @Get('bom/:id/costo')
  costoBOM(@Param('id') id: string, @Req() req: any) { return this.service.costoBOM(id, req.user.empresa_id); }

  @Post('bom')
  createBOM(@Body() dto: CreateBOMDto, @Req() req: any) { return this.service.createBOM(req.user.empresa_id, dto); }

  @Put('bom/:id')
  updateBOM(@Param('id') id: string, @Body() dto: Partial<CreateBOMDto>, @Req() req: any) {
    return this.service.updateBOM(id, req.user.empresa_id, dto);
  }

  @Delete('bom/:id')
  deleteBOM(@Param('id') id: string, @Req() req: any) { return this.service.deleteBOM(id, req.user.empresa_id); }

  // --- Órdenes de Producción ---
  @Get('ordenes')
  findAllOrdenes(@Req() req: any) { return this.service.findAllOrdenes(req.user.empresa_id); }

  @Get('ordenes/:id')
  findOneOrden(@Param('id') id: string, @Req() req: any) { return this.service.findOneOrden(id, req.user.empresa_id); }

  @Post('ordenes')
  createOrden(@Body() dto: CreateOrdenProduccionDto, @Req() req: any) {
    return this.service.createOrden(req.user.empresa_id, dto);
  }

  @Put('ordenes/:id')
  updateOrden(@Param('id') id: string, @Body() dto: Partial<CreateOrdenProduccionDto>, @Req() req: any) {
    return this.service.updateOrden(id, req.user.empresa_id, dto);
  }

  @Post('ordenes/:id/estado')
  cambiarEstado(@Param('id') id: string, @Body() body: { estado: string }, @Req() req: any) {
    return this.service.cambiarEstado(id, req.user.empresa_id, body.estado);
  }
}
