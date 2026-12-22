import { Controller, Get, Post, Put, Param, Body, Req, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { TesoreriaService } from './tesoreria.service';
import { CuentaBancaria, MovimientoBancario } from './tesoreria.entity';

@ApiTags('Tesorería')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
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
  createCuenta(@Body() data: Partial<CuentaBancaria>, @Req() req: any) {
    return this.service.createCuenta(req.user.empresa_id, data);
  }

  @Put('cuentas/:id')
  updateCuenta(@Param('id') id: string, @Body() data: Partial<CuentaBancaria>, @Req() req: any) {
    return this.service.updateCuenta(id, req.user.empresa_id, data);
  }

  @Get('cuentas/:id/movimientos')
  findMovimientos(@Param('id') id: string, @Req() req: any) {
    return this.service.findMovimientos(id, req.user.empresa_id);
  }

  @Post('movimientos')
  createMovimiento(@Body() data: Partial<MovimientoBancario>, @Req() req: any) {
    return this.service.createMovimiento(req.user.empresa_id, data);
  }

  @Get('resumen')
  getResumen(@Req() req: any) {
    return this.service.getResumenTesoreria(req.user.empresa_id);
  }
}
