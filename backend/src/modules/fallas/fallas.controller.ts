import { Controller, Get, Post, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { FallasService } from './fallas.service';
import { CreateFallaDto } from './dto/create-falla.dto';

@ApiTags('Registros de Falla') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@RequiereModulo('ot')
@Controller('fallas')
export class FallasController {
  constructor(private readonly service: FallasService) {}

  @Get() @ApiOperation({ summary: 'Listar fallas' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string) { return this.service.findAll(eid, cid || undefined); }

  @Get('activo/:activoId') @ApiOperation({ summary: 'Fallas por activo' })
  porActivo(@Param('activoId', ParseUUIDPipe) activoId: string, @CurrentUser('empresa_id') eid: string) { return this.service.porActivo(activoId, eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener falla' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Registrar falla' })
  create(@Body() dto: CreateFallaDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }
}
