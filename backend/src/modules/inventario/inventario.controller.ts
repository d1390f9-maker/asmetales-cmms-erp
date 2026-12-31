import { Controller, Get, Post, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { InventarioService } from './inventario.service';
import { CreateInventarioDto, CreateMovimientoDto } from './dto/create-inventario.dto';

@ApiTags('Inventario') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('inventario')
@Controller('inventario')
export class InventarioController {
  constructor(private readonly service: InventarioService) {}

  @Get() @ApiOperation({ summary: 'Listar inventario' })
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }

  @Get('movimientos/lista') @ApiOperation({ summary: 'Listar movimientos' })
  movimientos(@CurrentUser('empresa_id') eid: string) { return this.service.movimientos(eid); }

  @Get('kardex/:productoId') @ApiOperation({ summary: 'Kardex de producto (movimientos con saldo acumulado)' })
  kardex(@Param('productoId', ParseUUIDPipe) pid: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.kardex(pid, eid);
  }

  @Get('valorizacion/resumen') @ApiOperation({ summary: 'Valorización de inventario' })
  valorizacion(@CurrentUser('empresa_id') eid: string) { return this.service.resumenValorizacion(eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener registro inventario' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear registro inventario' })
  create(@Body() dto: CreateInventarioDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Post('movimiento') @ApiOperation({ summary: 'Registrar movimiento (entrada/salida)' })
  movimiento(@Body() dto: CreateMovimientoDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.registrarMovimiento(dto); }
}
