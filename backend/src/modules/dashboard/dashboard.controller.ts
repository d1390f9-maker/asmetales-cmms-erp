import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { Response } from 'express';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard') @ApiBearerAuth() @UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly service: DashboardService) {}

  @Get() @ApiOperation({ summary: 'KPIs del dashboard principal' })
  getKpis(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) { return this.service.getKpis(eid, cid || undefined); }

  @Get('rentabilidad-clientes') @ApiOperation({ summary: 'Rentabilidad por cliente (OS + Facturación + Cartera)' })
  getRentabilidadClientes(@CurrentUser('empresa_id') eid: string) { return this.service.getRentabilidadClientes(eid); }

  @Get('rentabilidad-clientes/excel') @ApiOperation({ summary: 'Exportar rentabilidad a Excel' })
  async exportRentabilidadExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportRentabilidadExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=rentabilidad-clientes.xlsx' });
    res.send(buffer);
  }

  @Get('indicadores') @ApiOperation({ summary: 'Indicadores de salud del negocio (DSO, rotación, utilización)' })
  getIndicadores(@CurrentUser('empresa_id') eid: string) { return this.service.getIndicadoresSalud(eid); }

  @Get('actividad-reciente') @ApiOperation({ summary: 'Timeline de actividad reciente cross-module' })
  getActividadReciente(@CurrentUser('empresa_id') eid: string) { return this.service.getActividadReciente(eid); }

  @Get('flujo-caja') @ApiOperation({ summary: 'Proyección de flujo de caja (12 semanas)' })
  getFlujoCaja(@CurrentUser('empresa_id') eid: string) { return this.service.getFlujoCaja(eid); }

  @Get('costo-equipos') @ApiOperation({ summary: 'Análisis de costo total por equipo (OT + OS + repuestos)' })
  getCostoEquipos(@CurrentUser('empresa_id') eid: string) { return this.service.getCostoEquipos(eid); }

  @Get('cumplimiento-pm') @ApiOperation({ summary: 'Cumplimiento de planes de mantenimiento preventivo' })
  getCumplimientoPM(@CurrentUser('empresa_id') eid: string) { return this.service.getCumplimientoPM(eid); }

  @Get('productividad-tecnicos') @ApiOperation({ summary: 'Productividad de técnicos (horas, OS, ingresos)' })
  getProductividadTecnicos(@CurrentUser('empresa_id') eid: string) { return this.service.getProductividadTecnicos(eid); }

  @Get('historial-repuestos') @ApiOperation({ summary: 'Historial de consumo de repuestos por equipo/cliente' })
  getHistorialRepuestos(@CurrentUser('empresa_id') eid: string) { return this.service.getHistorialRepuestos(eid); }

  @Get('presupuesto-mantenimiento') @ApiOperation({ summary: 'Proyección de presupuesto de mantenimiento por equipo (12 meses)' })
  getPresupuestoMantenimiento(@CurrentUser('empresa_id') eid: string) { return this.service.getPresupuestoMantenimiento(eid); }

  @Get('viaticos') @ApiOperation({ summary: 'Resumen de viáticos y hospedaje por OS' })
  getViaticos(@CurrentUser('empresa_id') eid: string) { return this.service.getViaticos(eid); }

  @Get('resumen-ejecutivo') @ApiOperation({ summary: 'Resumen ejecutivo consolidado — vista gerencial' })
  getResumenEjecutivo(@CurrentUser('empresa_id') eid: string) { return this.service.getResumenEjecutivo(eid); }

  @Get('alertas') @ApiOperation({ summary: 'Alertas operativas activas' })
  getAlertas(@CurrentUser('empresa_id') eid: string) { return this.service.getAlertas(eid); }

  @Get('productividad-tecnicos/excel') @ApiOperation({ summary: 'Exportar productividad a Excel' })
  async exportProductividadExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportProductividadExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=productividad-tecnicos.xlsx' });
    res.send(buffer);
  }

  @Get('costo-equipos/excel') @ApiOperation({ summary: 'Exportar costo por equipo a Excel' })
  async exportCostoEquiposExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportCostoEquiposExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=costo-equipos.xlsx' });
    res.send(buffer);
  }

  @Get('presupuesto-mantenimiento/excel') @ApiOperation({ summary: 'Exportar presupuesto de mantenimiento a Excel' })
  async exportPresupuestoExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportPresupuestoExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=presupuesto-mantenimiento.xlsx' });
    res.send(buffer);
  }

  @Get('viaticos/excel') @ApiOperation({ summary: 'Exportar viáticos a Excel' })
  async exportViaticosExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportViaticosExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=viaticos-hospedaje.xlsx' });
    res.send(buffer);
  }

  @Get('historial-repuestos/excel') @ApiOperation({ summary: 'Exportar historial repuestos a Excel' })
  async exportHistorialRepuestosExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportHistorialRepuestosExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=historial-repuestos.xlsx' });
    res.send(buffer);
  }

  @Get('resumen-ejecutivo/excel') @ApiOperation({ summary: 'Exportar resumen ejecutivo a Excel' })
  async exportResumenEjecutivoExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportResumenEjecutivoExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=resumen-ejecutivo.xlsx' });
    res.send(buffer);
  }

  @Get('alertas/excel') @ApiOperation({ summary: 'Exportar alertas a Excel' })
  async exportAlertasExcel(@CurrentUser('empresa_id') eid: string, @Res() res: Response) {
    const buffer = await this.service.exportAlertasExcel(eid);
    res.set({ 'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'Content-Disposition': 'attachment; filename=alertas-operativas.xlsx' });
    res.send(buffer);
  }

  @Get('buscar') @ApiOperation({ summary: 'Búsqueda global en todos los módulos' })
  @ApiQuery({ name: 'q', required: true })
  buscarGlobal(@CurrentUser('empresa_id') eid: string, @Query('q') q: string) {
    return this.service.buscarGlobal(eid, q);
  }
}
