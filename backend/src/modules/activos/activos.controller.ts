import { Controller, Get, Post, Put, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ActivosService } from './activos.service';
import { CreateActivoDto, UpdateActivoDto } from './dto/create-activo.dto';

@ApiTags('Activos CMMS') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('activos')
@Controller('activos')
export class ActivosController {
  constructor(private readonly service: ActivosService) {}

  @Get() @ApiOperation({ summary: 'Listar activos' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) { return this.service.findAll(eid, cid || undefined); }

  @Get(':id') @ApiOperation({ summary: 'Obtener activo' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear activo' })
  create(@Body() dto: CreateActivoDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar activo' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateActivoDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Get(':id/metricas') @ApiOperation({ summary: 'Métricas MTBF/MTTR/Disponibilidad' })
  metricas(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.metricas(id, eid); }

  @Post(':id/lecturas') @ApiOperation({ summary: 'Registrar lectura de medidor' })
  registrarLectura(@Param('id', ParseUUIDPipe) id: string, @Body() body: { tipo: string; valor: number }, @CurrentUser('empresa_id') eid: string) {
    return this.service.registrarLectura({ activo_id: id, tipo: body.tipo, valor: body.valor, empresa_id: eid });
  }

  @Get(':id/lecturas') @ApiOperation({ summary: 'Lecturas de medidor del activo' })
  lecturas(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.lecturas(id, eid); }
}
