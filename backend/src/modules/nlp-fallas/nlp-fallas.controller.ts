import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { NlpFallasService } from './nlp-fallas.service';

@ApiTags('NLP Fallas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('nlp-fallas')
export class NlpFallasController {
  constructor(private readonly service: NlpFallasService) {}

  @Post('clasificar')
  @ApiOperation({ summary: 'Clasificar texto de falla con NLP (componente, modo, severidad)' })
  clasificar(@Body('texto') texto: string) {
    return this.service.clasificarTexto(texto);
  }

  @Get('historial')
  @ApiOperation({ summary: 'Clasificar historial de fallas con sugerencias NLP' })
  historial(@CurrentUser('empresa_id') eid: string, @Query('limit') limit?: string) {
    return this.service.clasificarHistorial(eid, limit ? parseInt(limit) : 50);
  }

  @Get('estadisticas')
  @ApiOperation({ summary: 'Estadísticas de clasificación NLP' })
  estadisticas(@CurrentUser('empresa_id') eid: string) {
    return this.service.getEstadisticasClasificacion(eid);
  }
}
