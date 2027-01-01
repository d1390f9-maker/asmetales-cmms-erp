import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ScoringRiesgoService } from './scoring-riesgo.service';

@ApiTags('Scoring de Riesgo')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('scoring-riesgo')
export class ScoringRiesgoController {
  constructor(private readonly service: ScoringRiesgoService) {}

  @Get('flota')
  @ApiOperation({ summary: 'Score de salud de toda la flota con distribución de riesgo' })
  getFlota(@CurrentUser('empresa_id') eid: string) {
    return this.service.calcularScoreFlota(eid);
  }

  @Get('activo/:activoId')
  @ApiOperation({ summary: 'Score de salud detallado de un activo' })
  getActivo(@CurrentUser('empresa_id') eid: string, @Param('activoId') aid: string) {
    return this.service.calcularScoreActivo(eid, aid);
  }

  @Get('matriz')
  @ApiOperation({ summary: 'Matriz de riesgo probabilidad×impacto' })
  getMatriz(@CurrentUser('empresa_id') eid: string) {
    return this.service.getMatrizRiesgo(eid);
  }
}
