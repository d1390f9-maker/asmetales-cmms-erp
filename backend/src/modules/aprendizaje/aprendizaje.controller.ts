import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { AprendizajeService } from './aprendizaje.service';
import { CreateDocumentoTecnicoDto, UpdateDocumentoTecnicoDto } from './aprendizaje.dto';

@ApiTags('Aprendizaje')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@RequiereModulo('aprendizaje')
@Controller('aprendizaje')
export class AprendizajeController {
  constructor(private readonly service: AprendizajeService) {}

  @Get()
  @ApiOperation({ summary: 'Listar documentos técnicos' })
  @ApiQuery({ name: 'tipo', required: false })
  @ApiQuery({ name: 'modelo', required: false })
  @ApiQuery({ name: 'categoria', required: false })
  @ApiQuery({ name: 'buscar', required: false })
  findAll(
    @CurrentUser('empresa_id') eid: string,
    @Query('tipo') tipo?: string,
    @Query('modelo') modelo?: string,
    @Query('categoria') categoria?: string,
    @Query('buscar') buscar?: string,
  ) {
    return this.service.findAll(eid, { tipo, modelo, categoria, buscar });
  }

  @Get('stats')
  @ApiOperation({ summary: 'Estadísticas de documentos técnicos' })
  getStats(@CurrentUser('empresa_id') eid: string) {
    return this.service.getStats(eid);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener documento técnico' })
  findOne(@Param('id') id: number, @CurrentUser('empresa_id') eid: string) {
    return this.service.findOne(id, eid);
  }

  @Post()
  @ApiOperation({ summary: 'Crear documento técnico' })
  create(@Body() dto: CreateDocumentoTecnicoDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.create({ ...dto, empresa_id: eid });
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar documento técnico' })
  update(@Param('id') id: number, @Body() dto: UpdateDocumentoTecnicoDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.update(id, eid, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar documento técnico (soft delete)' })
  remove(@Param('id') id: number, @CurrentUser('empresa_id') eid: string) {
    return this.service.remove(id, eid);
  }
}
