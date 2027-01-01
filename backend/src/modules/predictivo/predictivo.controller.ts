import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { PredictivoService } from './predictivo.service';
import { CreateMedicionDto } from './predictivo.dto';

@ApiTags('Mantenimiento Predictivo')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('predictivo')
export class PredictivoController {
  constructor(private readonly service: PredictivoService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'Dashboard predictivo: alertas, tipos, últimas mediciones' })
  getDashboard(@CurrentUser('empresa_id') eid: string) {
    return this.service.getDashboard(eid);
  }

  @Get('mediciones')
  @ApiOperation({ summary: 'Listar mediciones predictivas' })
  findMediciones(
    @CurrentUser('empresa_id') eid: string,
    @Query('activo_id') aid?: string,
    @Query('tipo') tipo?: string,
  ) {
    return this.service.findMediciones(eid, aid, tipo);
  }

  @Post('mediciones')
  @ApiOperation({ summary: 'Registrar medición predictiva (evalúa alertas automáticamente)' })
  createMedicion(@CurrentUser('empresa_id') eid: string, @Body() dto: CreateMedicionDto) {
    return this.service.createMedicion({ ...dto, empresa_id: eid });
  }

  @Delete('mediciones/:id')
  @ApiOperation({ summary: 'Eliminar medición' })
  deleteMedicion(@CurrentUser('empresa_id') eid: string, @Param('id') id: string) {
    return this.service.deleteMedicion(eid, id);
  }

  @Get('tendencia/:activoId/:tipo')
  @ApiOperation({ summary: 'Análisis de tendencia con regresión lineal' })
  analizarTendencia(
    @CurrentUser('empresa_id') eid: string,
    @Param('activoId') aid: string,
    @Param('tipo') tipo: string,
  ) {
    return this.service.analizarTendencia(eid, aid, tipo);
  }

  @Get('alertas')
  @ApiOperation({ summary: 'Listar alertas predictivas' })
  findAlertas(@CurrentUser('empresa_id') eid: string, @Query('estado') estado?: string) {
    return this.service.findAlertas(eid, estado);
  }

  @Put('alertas/:id/resolver')
  @ApiOperation({ summary: 'Resolver una alerta predictiva' })
  resolverAlerta(@CurrentUser('empresa_id') eid: string, @Param('id') id: string) {
    return this.service.resolverAlerta(eid, id);
  }
}
