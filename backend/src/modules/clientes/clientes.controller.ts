import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ClientesService } from './clientes.service';
import { CreateClienteDto, UpdateClienteDto } from './dto/create-cliente.dto';

@ApiTags('Clientes') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@Controller('clientes')
export class ClientesController {
  constructor(private readonly service: ClientesService) {}

  @Get() @ApiOperation({ summary: 'Listar clientes' })
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener cliente' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear cliente' })
  create(@Body() dto: CreateClienteDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar cliente' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateClienteDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Delete(':id') @ApiOperation({ summary: 'Desactivar cliente' })
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.remove(id, eid); }

  @Post(':id/generar-token') @ApiOperation({ summary: 'Generar token de acceso portal' })
  generarToken(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.generarToken(id, eid); }

  @Post(':id/revocar-token') @ApiOperation({ summary: 'Revocar token de acceso portal' })
  revocarToken(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.revocarToken(id, eid); }
}
