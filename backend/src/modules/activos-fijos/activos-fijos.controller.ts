import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { ActivosFijosService } from './activos-fijos.service';
import { CreateActivoFijoDto, DepreciarDto, BajaActivoDto } from './dto/create-activo-fijo.dto';

@UseInterceptors(AuditInterceptor)
@Auditar('activo_fijo')
@RequiereModulo('activos-fijos')
@Controller('activos-fijos')
@UseGuards(JwtAuthGuard)
export class ActivosFijosController {
  constructor(private readonly service: ActivosFijosService) {}

  @Get()
  findAll(@Req() req: any) {
    return this.service.findAll(req.user.empresa_id);
  }

  @Get('resumen')
  resumen(@Req() req: any) {
    return this.service.resumen(req.user.empresa_id);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.service.findOne(id, req.user.empresa_id);
  }

  @Post()
  create(@Body() dto: CreateActivoFijoDto, @Req() req: any) {
    return this.service.create(req.user.empresa_id, dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: Partial<CreateActivoFijoDto>, @Req() req: any) {
    return this.service.update(id, req.user.empresa_id, dto);
  }

  @Post(':id/baja')
  darDeBaja(@Param('id') id: string, @Body() dto: BajaActivoDto, @Req() req: any) {
    return this.service.darDeBaja(id, req.user.empresa_id, dto.motivo_baja, dto.fecha_baja);
  }

  @Post('depreciar')
  depreciar(@Body() dto: DepreciarDto, @Req() req: any) {
    return this.service.depreciar(req.user.empresa_id, dto.anio, dto.mes);
  }

  @Get(':id/depreciaciones')
  historial(@Param('id') id: string, @Req() req: any) {
    return this.service.historialDepreciacion(id, req.user.empresa_id);
  }
}
