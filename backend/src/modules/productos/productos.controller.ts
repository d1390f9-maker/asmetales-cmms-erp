import { Controller, Get, Post, Put, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { ProductosService } from './productos.service';
import { CreateProductoDto, UpdateProductoDto } from './dto/create-producto.dto';

@ApiTags('Productos') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('inventario')
@Controller('productos')
export class ProductosController {
  constructor(private readonly service: ProductosService) {}
  @Get() @ApiOperation({ summary: 'Listar productos' }) findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }
  @Get(':id') @ApiOperation({ summary: 'Obtener producto' }) findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }
  @Post() @ApiOperation({ summary: 'Crear producto' }) create(@Body() dto: CreateProductoDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }
  @Put(':id') @ApiOperation({ summary: 'Actualizar producto' }) update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateProductoDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }
}
