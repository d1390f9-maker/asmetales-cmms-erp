import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ProveedoresService } from './proveedores.service';
import { CreateProveedorDto, UpdateProveedorDto } from './dto/create-proveedor.dto';

@ApiTags('Proveedores') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('compras')
@Controller('proveedores')
export class ProveedoresController {
  constructor(private readonly service: ProveedoresService) {}
  @Get() @ApiOperation({ summary: 'Listar proveedores' }) findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }
  @Get(':id') @ApiOperation({ summary: 'Obtener proveedor' }) findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }
  @Post() @ApiOperation({ summary: 'Crear proveedor' }) create(@Body() dto: CreateProveedorDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }
  @Put(':id') @ApiOperation({ summary: 'Actualizar proveedor' }) update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProveedorDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }
  @Delete(':id') @ApiOperation({ summary: 'Desactivar proveedor' }) remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.remove(id, eid); }
}
