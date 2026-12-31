import { Controller, Get, Post, Put, Delete, Param, Body, Req, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { RequierePermiso } from '../../common/guards/permissions.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { ContabilidadService } from './contabilidad.service';
import { CreateCuentaContableDto, CreateAsientoDto, CreateMovimientoDto } from './dto/create-cuenta.dto';

@ApiTags('Contabilidad')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('contabilidad')
@RequiereModulo('contabilidad')
@RequierePermiso('contabilidad:ver')
@Controller('contabilidad')
export class ContabilidadController {
  constructor(private readonly service: ContabilidadService) {}

  @Get('cuentas')
  findAllCuentas(@Req() req: any) {
    return this.service.findAllCuentas(req.user.empresa_id);
  }

  @Get('cuentas/:id')
  findCuenta(@Param('id') id: string, @Req() req: any) {
    return this.service.findCuentaById(id, req.user.empresa_id);
  }

  @Post('cuentas') @RequierePermiso('contabilidad:crear')
  createCuenta(@Body() data: CreateCuentaContableDto, @Req() req: any) {
    return this.service.createCuenta(req.user.empresa_id, data);
  }

  @Put('cuentas/:id') @RequierePermiso('contabilidad:editar')
  updateCuenta(@Param('id') id: string, @Body() data: Partial<CreateCuentaContableDto>, @Req() req: any) {
    return this.service.updateCuenta(id, req.user.empresa_id, data);
  }

  @Delete('cuentas/:id') @RequierePermiso('contabilidad:eliminar')
  deleteCuenta(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteCuenta(id, req.user.empresa_id);
  }

  @Get('asientos')
  findAllAsientos(@Req() req: any) {
    return this.service.findAllAsientos(req.user.empresa_id);
  }

  @Get('asientos/:id')
  findAsiento(@Param('id') id: string, @Req() req: any) {
    return this.service.findAsientoById(id, req.user.empresa_id);
  }

  @Post('asientos') @RequierePermiso('contabilidad:crear')
  createAsiento(@Body() data: CreateAsientoDto, @Req() req: any) {
    return this.service.createAsiento(req.user.empresa_id, data);
  }

  @Delete('asientos/:id') @RequierePermiso('contabilidad:eliminar')
  deleteAsiento(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteAsiento(id, req.user.empresa_id);
  }

  @Get('asientos/:id/movimientos')
  findMovimientos(@Param('id') asientoId: string, @Req() req: any) {
    return this.service.findMovimientosByAsiento(asientoId, req.user.empresa_id);
  }

  @Post('movimientos')
  createMovimiento(@Body() data: CreateMovimientoDto, @Req() req: any) {
    return this.service.createMovimiento(req.user.empresa_id, data);
  }

  @Post('inicializar-puc')
  inicializarPlanCuentas(@Req() req: any) {
    return this.service.inicializarPlanCuentasPais(req.user.empresa_id);
  }

  @Get('balance')
  getBalance(@Req() req: any) {
    return this.service.getBalanceGeneral(req.user.empresa_id);
  }

  @Get('balance-prueba')
  getBalancePrueba(@Req() req: any) {
    return this.service.getBalancePrueba(req.user.empresa_id);
  }

  @Get('libro-mayor/:cuentaId')
  getLibroMayor(@Param('cuentaId') cuentaId: string, @Req() req: any) {
    return this.service.getLibroMayor(req.user.empresa_id, cuentaId);
  }

  @Get('estado-resultados')
  @ApiQuery({ name: 'desde', required: false })
  @ApiQuery({ name: 'hasta', required: false })
  getEstadoResultados(@Req() req: any, @Query('desde') desde?: string, @Query('hasta') hasta?: string) {
    return this.service.getEstadoResultados(req.user.empresa_id, desde, hasta);
  }

  @Get('resumen-financiero')
  getResumenFinanciero(@Req() req: any) {
    return this.service.getResumenFinanciero(req.user.empresa_id);
  }
}
