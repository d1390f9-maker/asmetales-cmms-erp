import { Controller, Get, Post, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { HorometroService } from './horometro.service';
import { CreateLecturaHorometroDto } from './dto/create-lectura-horometro.dto';

@ApiTags('Horómetro')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(EmpresaInterceptor)
@RequiereModulo('horometro')
@Controller('horometro')
export class HorometroController {
  constructor(private readonly service: HorometroService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todas las lecturas' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) {
    return this.service.findAll(eid, cid || undefined);
  }

  @Get('resumen')
  @ApiOperation({ summary: 'Resumen de horómetro por equipo' })
  getResumen(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) {
    return this.service.getResumen(eid, cid || undefined);
  }

  @Get('activo/:activoId')
  @ApiOperation({ summary: 'Historial de lecturas por equipo' })
  findByActivo(@Param('activoId', ParseUUIDPipe) activoId: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.findByActivo(activoId, eid);
  }

  @Post()
  @ApiOperation({ summary: 'Registrar nueva lectura de horómetro' })
  create(@Body() dto: CreateLecturaHorometroDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.create(dto, eid);
  }
}
