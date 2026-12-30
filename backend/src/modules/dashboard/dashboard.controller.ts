import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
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
}
