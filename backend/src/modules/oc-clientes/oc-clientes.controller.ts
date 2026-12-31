import { Controller, Get, Post, Put, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { OcClientesService } from './oc-clientes.service';
import { CreateOcClienteDto, UpdateOcClienteDto } from './dto/create-oc-cliente.dto';

@ApiTags('OC Clientes') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('ordenes-servicio')
@Controller('oc-clientes')
export class OcClientesController {
  constructor(private readonly service: OcClientesService) {}

  @Get() @ApiOperation({ summary: 'Listar órdenes de compra de clientes' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) { return this.service.findAll(eid, cid || undefined); }

  @Get(':id') @ApiOperation({ summary: 'Obtener OC cliente' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear OC cliente' })
  create(@Body() dto: CreateOcClienteDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar OC cliente' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOcClienteDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }

  @Get(':id/detalle') @ApiOperation({ summary: 'Detalle de OC cliente' })
  detalle(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.detalle(id, eid); }
}
