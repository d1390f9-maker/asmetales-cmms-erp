import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ForecastingService } from './forecasting.service';

@ApiTags('Forecasting')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('forecasting')
export class ForecastingController {
  constructor(private readonly service: ForecastingService) {}

  @Get('costos')
  @ApiOperation({ summary: 'Proyección de costos de mantenimiento (suavización exponencial)' })
  forecastCostos(
    @CurrentUser('empresa_id') eid: string,
    @Query('historico') historico?: string,
    @Query('futuro') futuro?: string,
  ) {
    return this.service.forecastCostos(eid, historico ? parseInt(historico) : 12, futuro ? parseInt(futuro) : 6);
  }

  @Get('fallas')
  @ApiOperation({ summary: 'Proyección de fallas y horas de parada' })
  forecastFallas(
    @CurrentUser('empresa_id') eid: string,
    @Query('historico') historico?: string,
    @Query('futuro') futuro?: string,
  ) {
    return this.service.forecastFallas(eid, historico ? parseInt(historico) : 12, futuro ? parseInt(futuro) : 6);
  }
}
