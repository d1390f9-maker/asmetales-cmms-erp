import { Controller, Get, Post, Put, Delete, Param, Body, Query, Req, Res, UseGuards, UseInterceptors, Header } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { RequierePermiso } from '../../common/guards/permissions.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { FacturacionService } from './facturacion.service';
import { DianElectronicaService } from './dian-electronica.service';
import { CreateFacturaDto, CreateDetalleFacturaDto, CreateResolucionDianDto } from './dto/create-factura.dto';
import { Response } from 'express';

@ApiTags('Facturación')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(AuditInterceptor)
@Auditar('factura')
@RequiereModulo('facturacion')
@Controller('facturacion')
export class FacturacionController {
  constructor(
    private readonly service: FacturacionService,
    private readonly dianService: DianElectronicaService,
  ) {}

  @Get('facturas') @RequierePermiso('facturacion:ver')
  findAll(@Req() req: any, @Query('tipo_documento') tipo?: string) {
    return this.service.findAllFacturas(req.user.empresa_id, tipo, req.user.cliente_id || undefined);
  }

  @Get('facturas/:id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.service.findFacturaById(id, req.user.empresa_id);
  }

  @Post('facturas') @RequierePermiso('facturacion:crear')
  create(@Body() data: CreateFacturaDto, @Req() req: any) {
    return this.service.createFactura(req.user.empresa_id, data);
  }

  @Put('facturas/:id') @RequierePermiso('facturacion:editar')
  update(@Param('id') id: string, @Body() data: Partial<CreateFacturaDto>, @Req() req: any) {
    return this.service.updateFactura(id, req.user.empresa_id, data);
  }

  @Delete('facturas/:id') @RequierePermiso('facturacion:eliminar')
  deleteFactura(@Param('id') id: string, @Req() req: any) {
    return this.service.deleteFactura(id, req.user.empresa_id);
  }

  @Get('facturas/:id/detalles')
  findDetalles(@Param('id') id: string, @Req() req: any) {
    return this.service.findDetallesByFactura(id, req.user.empresa_id);
  }

  @Post('detalles')
  createDetalle(@Body() data: CreateDetalleFacturaDto, @Req() req: any) {
    return this.service.createDetalle(req.user.empresa_id, data);
  }

  @Get('resoluciones')
  findResoluciones(@Req() req: any) {
    return this.service.findAllResoluciones(req.user.empresa_id);
  }

  @Post('resoluciones')
  createResolucion(@Body() data: CreateResolucionDianDto, @Req() req: any) {
    return this.service.createResolucion(req.user.empresa_id, data);
  }

  @Get('resumen')
  getResumen(@Req() req: any) {
    return this.service.getResumenFacturacion(req.user.empresa_id);
  }

  @Post('facturas/:id/cufe')
  generarCufe(@Param('id') id: string, @Req() req: any) {
    return this.dianService.generarCUFE(id, req.user.empresa_id);
  }

  @Get('facturas/:id/xml')
  async descargarXml(@Param('id') id: string, @Req() req: any, @Res() res: Response) {
    const xml = await this.dianService.generarXmlUBL21(id, req.user.empresa_id);
    res.set({ 'Content-Type': 'application/xml', 'Content-Disposition': `attachment; filename="factura-${id}.xml"` });
    res.send(xml);
  }

  @Post('facturas/:id/enviar-dian') @RequierePermiso('facturacion:enviar_dian')
  enviarDian(@Param('id') id: string, @Req() req: any) {
    return this.dianService.enviarDian(id, req.user.empresa_id);
  }

  @Get('facturas/export/excel')
  async exportExcel(@Req() req: any, @Res() res: Response) {
    const buffer = await this.service.exportFacturasExcel(req.user.empresa_id);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=facturas.xlsx' });
    res.send(buffer);
  }
}
