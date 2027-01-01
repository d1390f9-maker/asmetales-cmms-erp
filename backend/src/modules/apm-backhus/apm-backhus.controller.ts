import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ApmBachhusService } from './apm-backhus.service';

@ApiTags('APM Backhus')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('apm-backhus')
export class ApmBachhusController {
  constructor(private readonly service: ApmBachhusService) {}

  @Get('flota')
  @ApiOperation({ summary: 'Vista de flota de equipos Backhus' })
  getFlota(@CurrentUser('empresa_id') eid: string) {
    return this.service.getFlotaBachhus(eid);
  }

  @Get('equipo/:activoId')
  @ApiOperation({ summary: 'Perfil completo de equipo Backhus (fallas, OTs, costos, subsistemas)' })
  getPerfil(@CurrentUser('empresa_id') eid: string, @Param('activoId') aid: string) {
    return this.service.getPerfilEquipo(eid, aid);
  }

  @Get('comparativa')
  @ApiOperation({ summary: 'Comparativa de flota Backhus (costo/hora, fallas, horometro)' })
  getComparativa(@CurrentUser('empresa_id') eid: string) {
    return this.service.getComparativaFlota(eid);
  }
}
