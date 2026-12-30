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

  @Get('buscar') @ApiOperation({ summary: 'Búsqueda global en todos los módulos' })
  @ApiQuery({ name: 'q', required: true })
  buscarGlobal(@CurrentUser('empresa_id') eid: string, @Query('q') q: string) {
    return this.service.buscarGlobal(eid, q);
  }
}
