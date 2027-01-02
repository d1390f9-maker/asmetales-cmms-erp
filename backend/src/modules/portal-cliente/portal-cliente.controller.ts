import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { Public } from '../../common/decorators/public.decorator';
import { PortalClienteService } from './portal-cliente.service';

@ApiTags('Portal Cliente')
@Public()
@Controller('portal-cliente')
export class PortalClienteController {
  constructor(private readonly service: PortalClienteService) {}

  @Get('verificar')
  @ApiOperation({ summary: 'Verificar token de acceso del cliente' })
  @ApiQuery({ name: 'token', required: true })
  verificar(@Query('token') token: string) {
    return this.service.verificar(token);
  }

  @Get('resumen')
  @ApiOperation({ summary: 'Resumen de documentos del cliente' })
  @ApiQuery({ name: 'token', required: true })
  resumen(@Query('token') token: string) {
    return this.service.getResumen(token);
  }

  @Get('ordenes-trabajo')
  @ApiOperation({ summary: 'Órdenes de trabajo del cliente' })
  @ApiQuery({ name: 'token', required: true })
  ordenesTrabajo(@Query('token') token: string) {
    return this.service.getOrdenesTrabajo(token);
  }

  @Get('cotizaciones')
  @ApiOperation({ summary: 'Cotizaciones del cliente' })
  @ApiQuery({ name: 'token', required: true })
  cotizaciones(@Query('token') token: string) {
    return this.service.getCotizaciones(token);
  }

  @Get('facturas')
  @ApiOperation({ summary: 'Facturas del cliente' })
  @ApiQuery({ name: 'token', required: true })
  facturas(@Query('token') token: string) {
    return this.service.getFacturas(token);
  }

  @Get('remisiones')
  @ApiOperation({ summary: 'Remisiones del cliente' })
  @ApiQuery({ name: 'token', required: true })
  remisiones(@Query('token') token: string) {
    return this.service.getRemisiones(token);
  }

  @Get('ordenes-compra')
  @ApiOperation({ summary: 'Órdenes de compra del cliente' })
  @ApiQuery({ name: 'token', required: true })
  ordenesCompra(@Query('token') token: string) {
    return this.service.getOcClientes(token);
  }

  @Get('inspecciones')
  @ApiOperation({ summary: 'Inspecciones del cliente' })
  @ApiQuery({ name: 'token', required: true })
  inspecciones(@Query('token') token: string) {
    return this.service.getInspecciones(token);
  }
}
