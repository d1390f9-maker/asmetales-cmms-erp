import { Controller, Get, Post, Param, Body, Req, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { POSService } from './pos.service';
import { CreateVentaPOSDto } from './dto/create-pos.dto';

@UseInterceptors(AuditInterceptor)
@Auditar('venta_pos')
@RequiereModulo('pos')
@Controller('pos')
@UseGuards(JwtAuthGuard)
export class POSController {
  constructor(private readonly service: POSService) {}

  @Get()
  findAll(@Req() req: any) { return this.service.findAll(req.user.empresa_id); }

  @Get('resumen-diario')
  resumenDiario(@Query('fecha') fecha: string, @Req() req: any) {
    return this.service.resumenDiario(req.user.empresa_id, fecha);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) { return this.service.findOne(id, req.user.empresa_id); }

  @Post()
  create(@Body() dto: CreateVentaPOSDto, @Req() req: any) {
    return this.service.create(req.user.empresa_id, req.user.nombre || 'Cajero', dto);
  }

  @Post(':id/anular')
  anular(@Param('id') id: string, @Req() req: any) { return this.service.anular(id, req.user.empresa_id); }
}
