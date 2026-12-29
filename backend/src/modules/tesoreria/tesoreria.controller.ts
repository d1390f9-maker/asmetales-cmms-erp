import { Controller, Get, Post, Put, Delete, Param, Body, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { TesoreriaService } from './tesoreria.service';
import { CreateCuentaBancariaDto, CreateMovimientoBancarioDto } from './dto/create-tesoreria.dto';

@ApiTags('Tesorería')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('movimiento_bancario')
@RequiereModulo('tesoreria')
@Controller('tesoreria')
export class TesoreriaController {
  constructor(private readonly service: TesoreriaService) {}

  @Get('cuentas')
  findAllCuentas(@Req() req: any) {
    return this.service.findAllCuentas(req.user.empresa_id);
  }

  @Get('cuentas/:id')
  findCuenta(@Param('id') id: string, @Req() req: any) {
    return this.service.findCuentaById(id, req.user.empresa_id);
  }

  @Post('cuentas')
  createCuenta(@Body() data: CreateCuentaBancariaDto, @Req() req: any) {
    return this.service.createCuenta(req.user.empresa_id, data);
  }

  @Put('cuentas/:id')
  updateCuenta(@Param('id') id: string, @Body() data: Partial<CreateCuentaBancariaDto>, @Req() req: any) {
    return this.service.updateCuenta(id, req.user.empresa_id, data);
  }

  @Delete('cuentas/:id')
  deleteCuenta(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteCuenta(id, req.user.empresa_id);
  }

  @Get('cuentas/:id/movimientos')
  findMovimientos(@Param('id') id: string, @Req() req: any) {
    return this.service.findMovimientos(id, req.user.empresa_id);
  }

  @Post('movimientos')
  createMovimiento(@Body() data: CreateMovimientoBancarioDto, @Req() req: any) {
    return this.service.createMovimiento(req.user.empresa_id, data);
  }

  @Get('resumen')
  getResumen(@Req() req: any) {
    return this.service.getResumenTesoreria(req.user.empresa_id);
  }

  @Post('conciliar')
  conciliar(@Body() body: { ids: string[] }, @Req() req: any) {
    return this.service.conciliarMovimientos(req.user.empresa_id, body.ids);
  }

  @Get('cuentas/:id/conciliacion')
  getConciliacion(@Param('id') id: string, @Req() req: any) {
    return this.service.getEstadoConciliacion(id, req.user.empresa_id);
  }
}
