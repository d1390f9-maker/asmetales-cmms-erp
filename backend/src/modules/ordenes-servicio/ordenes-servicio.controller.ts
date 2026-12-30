import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { OrdenesServicioService } from './ordenes-servicio.service';
import { CreateOrdenServicioDto, RegistrarHorasDto, RegistrarRepuestoDto } from './dto/create-orden-servicio.dto';

@UseInterceptors(AuditInterceptor)
@Auditar('orden_servicio')
@RequiereModulo('ordenes-servicio')
@Controller('ordenes-servicio')
@UseGuards(JwtAuthGuard)
export class OrdenesServicioController {
  constructor(private readonly service: OrdenesServicioService) {}

  @Get()
  findAll(@Req() req: any) { return this.service.findAll(req.user.empresa_id, req.user.cliente_id || undefined); }

  @Get('resumen')
  getResumen(@Req() req: any) { return this.service.getResumen(req.user.empresa_id); }

  @Get('equipo/:activoId/historial')
  historicoEquipo(@Param('activoId') activoId: string, @Req() req: any) {
    return this.service.historicoEquipo(activoId, req.user.empresa_id);
  }

  @Get('cliente/:clienteId/historial')
  historicoCliente(@Param('clienteId') clienteId: string, @Req() req: any) {
    return this.service.historicoCliente(clienteId, req.user.empresa_id);
  }

  @Get('equipo/:activoId/consumo-repuestos')
  consumoRepuestosEquipo(@Param('activoId') activoId: string, @Req() req: any) {
    return this.service.consumoRepuestosEquipo(activoId, req.user.empresa_id);
  }

  @Get('cliente/:clienteId/consumo-repuestos')
  consumoRepuestosCliente(@Param('clienteId') clienteId: string, @Req() req: any) {
    return this.service.consumoRepuestosCliente(clienteId, req.user.empresa_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) { return this.service.findOneDetalle(id, req.user.empresa_id); }

  @Post()
  create(@Body() dto: CreateOrdenServicioDto, @Req() req: any) {
    return this.service.create(req.user.empresa_id, dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateOrdenServicioDto>, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, dto);
  }

  @Post(':id/estado')
  cambiarEstado(@Param('id') id: string, @Body() body: { estado: string }, @Req() req: any) {
    return this.service.cambiarEstado(id, req.user.empresa_id, body.estado);
  }

  @Post(':id/horas')
  registrarHoras(@Param('id') id: string, @Body() dto: RegistrarHorasDto, @Req() req: any) {
    return this.service.registrarHoras(id, req.user.empresa_id, dto);
  }

  @Post(':id/repuestos')
  registrarRepuesto(@Param('id') id: string, @Body() dto: RegistrarRepuestoDto, @Req() req: any) {
    return this.service.registrarRepuesto(id, req.user.empresa_id, dto);
  }

}
