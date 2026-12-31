import { Controller, Get, Post, Put, Delete, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { CodigosServicioService } from './codigos-servicio.service';
import { CreateCodigoServicioDto, UpdateCodigoServicioDto } from './dto/create-codigo-servicio.dto';

@ApiTags('Codigos de Servicio') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('ordenes-servicio')
@Controller('codigos-servicio')
export class CodigosServicioController {
  constructor(private readonly service: CodigosServicioService) {}

  @Get() @ApiOperation({ summary: 'Listar códigos de servicio' })
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }

  @Get('por-categoria') @ApiOperation({ summary: 'Filtrar por categoría' })
  byCategoria(@CurrentUser('empresa_id') eid: string, @Query('categoria') cat: string) {
    return this.service.findByCategoria(eid, cat);
  }

  @Get(':id') @ApiOperation({ summary: 'Obtener código de servicio' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.findOne(id, eid);
  }

  @Post() @ApiOperation({ summary: 'Crear código de servicio' })
  create(@Body() dto: CreateCodigoServicioDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar código de servicio' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateCodigoServicioDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.update(id, eid, dto);
  }

  @Delete(':id') @ApiOperation({ summary: 'Eliminar código de servicio' })
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.remove(id, eid);
  }
}
