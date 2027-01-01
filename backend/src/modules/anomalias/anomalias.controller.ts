import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AnomaliasService } from './anomalias.service';

@ApiTags('Detección de Anomalías')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('anomalias')
export class AnomaliasController {
  constructor(private readonly service: AnomaliasService) {}

  @Get('resumen')
  @ApiOperation({ summary: 'Resumen de anomalías detectadas (mediciones + lecturas)' })
  getResumen(@CurrentUser('empresa_id') eid: string) {
    return this.service.getResumen(eid);
  }

  @Get('mediciones')
  @ApiOperation({ summary: 'Anomalías en mediciones predictivas (Z-score)' })
  detectarMediciones(@CurrentUser('empresa_id') eid: string, @Query('umbral') umbral?: string) {
    return this.service.detectarAnomalias(eid, umbral ? parseFloat(umbral) : 2.0);
  }

  @Get('lecturas')
  @ApiOperation({ summary: 'Anomalías en lecturas de medidores (variación atípica)' })
  detectarLecturas(@CurrentUser('empresa_id') eid: string, @Query('umbral') umbral?: string) {
    return this.service.detectarAnomaliasLecturas(eid, umbral ? parseFloat(umbral) : 2.0);
  }
}
