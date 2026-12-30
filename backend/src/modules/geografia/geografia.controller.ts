import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Body,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { GeografiaService } from './geografia.service';

@Controller('geografia')
export class GeografiaController {
  constructor(private readonly service: GeografiaService) {}

  // ── Públicos (referencia) ─────────────────────────────
  @Get('paises')
  @UseGuards(JwtAuthGuard)
  findPaises() {
    return this.service.findPaises();
  }

  @Get('paises/:codigo')
  @UseGuards(JwtAuthGuard)
  findPais(@Param('codigo') codigo: string) {
    return this.service.findPais(codigo.toUpperCase());
  }

  @Get('paises/:codigo/subdivisiones')
  @UseGuards(JwtAuthGuard)
  findSubdivisiones(@Param('codigo') codigo: string) {
    return this.service.findSubdivisiones(codigo.toUpperCase());
  }

  @Get('paises/:codigo/ciudades')
  @UseGuards(JwtAuthGuard)
  findCiudades(@Param('codigo') codigo: string, @Query('subdivision') sub?: string) {
    return this.service.findCiudades(codigo.toUpperCase(), sub);
  }

  @Get('monedas')
  @UseGuards(JwtAuthGuard)
  findMonedas() {
    return this.service.findMonedas();
  }

  @Get('monedas/:codigo')
  @UseGuards(JwtAuthGuard)
  findMoneda(@Param('codigo') codigo: string) {
    return this.service.findMoneda(codigo.toUpperCase());
  }

  // ── Tasas de cambio ───────────────────────────────────
  @Get('tasas/:origen/:destino')
  @UseGuards(JwtAuthGuard)
  getTasa(@Param('origen') origen: string, @Param('destino') destino: string) {
    return this.service.getTasa(origen.toUpperCase(), destino.toUpperCase());
  }

  @Get('tasas/:origen/:destino/historial')
  @UseGuards(JwtAuthGuard)
  findTasas(@Param('origen') origen: string, @Param('destino') destino: string) {
    return this.service.findTasas(origen.toUpperCase(), destino.toUpperCase());
  }

  @Post('tasas')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  crearTasa(@Body() body: any) {
    return this.service.crearTasa(body);
  }

  @Get('convertir')
  @UseGuards(JwtAuthGuard)
  convertir(
    @Query('monto') monto: string,
    @Query('origen') origen: string,
    @Query('destino') destino: string,
  ) {
    return this.service.convertir(Number(monto), origen.toUpperCase(), destino.toUpperCase());
  }

  // ── Paquetes país (super-admin) ───────────────────────
  @Get('paquetes')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  findPaquetes() {
    return this.service.findPaquetes();
  }

  @Get('paquetes/:pais')
  @UseGuards(JwtAuthGuard, SuperAdminGuard)
  findPaquete(@Param('pais') pais: string) {
    return this.service.findPaquete(pais.toUpperCase());
  }

  @Get('paquetes/:pais/impuestos')
  @UseGuards(JwtAuthGuard)
  getImpuestos(@Param('pais') pais: string) {
    return this.service.getImpuestos(pais.toUpperCase());
  }

  @Get('paquetes/:pais/retenciones')
  @UseGuards(JwtAuthGuard)
  getRetenciones(@Param('pais') pais: string) {
    return this.service.getRetenciones(pais.toUpperCase());
  }

  @Get('paquetes/:pais/plan-cuentas')
  @UseGuards(JwtAuthGuard)
  getPlanCuentas(@Param('pais') pais: string) {
    return this.service.getPlanCuentasTemplate(pais.toUpperCase());
  }

  @Get('paquetes/:pais/facturacion-electronica')
  @UseGuards(JwtAuthGuard)
  getFacturacionElectronica(@Param('pais') pais: string) {
    return this.service.getFacturacionElectronica(pais.toUpperCase());
  }

  @Get('paquetes/:pais/regulaciones')
  @UseGuards(JwtAuthGuard)
  getRegulaciones(@Param('pais') pais: string) {
    return this.service.getRegulaciones(pais.toUpperCase());
  }
}

@Controller('entidades-legales')
@UseGuards(JwtAuthGuard)
export class EntidadesLegalesController {
  constructor(private readonly service: GeografiaService) {}

  @Get()
  findAll(@Request() req: any) {
    return this.service.findEntidadesLegales(req.user.empresa_id);
  }

  @Get(':id')
  findOne(@Request() req: any, @Param('id') id: string) {
    return this.service.findEntidadLegal(req.user.empresa_id, id);
  }

  @Post()
  create(@Request() req: any, @Body() body: any) {
    return this.service.createEntidadLegal(req.user.empresa_id, body);
  }

  @Put(':id')
  update(@Request() req: any, @Param('id') id: string, @Body() body: any) {
    return this.service.updateEntidadLegal(req.user.empresa_id, id, body);
  }
}
