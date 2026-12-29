import { Controller, Get, Post, Put, Param, Body, Query, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequiereModulo } from '../../common/guards/modulo-habilitado.guard';
import { AuditInterceptor, Auditar } from '../../common/interceptors/audit.interceptor';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RemisionesService } from './remisiones.service';
import { CreateRemisionDto, UpdateRemisionDto } from './dto/create-remision.dto';

@ApiTags('Remisiones') @ApiBearerAuth() @UseGuards(JwtAuthGuard) @UseInterceptors(EmpresaInterceptor)
@UseInterceptors(AuditInterceptor)
@Auditar('remision')
@RequiereModulo('remisiones')
@Controller('remisiones')
export class RemisionesController {
  constructor(private readonly service: RemisionesService) {}

  @Get() @ApiOperation({ summary: 'Listar remisiones' })
  findAll(@CurrentUser('empresa_id') eid: string, @CurrentUser('cliente_id') cid: string, @Query('tipo_documento') tipo?: string) { return this.service.findAll(eid, tipo, cid || undefined); }

  @Get(':id') @ApiOperation({ summary: 'Obtener remisión' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) { return this.service.findOne(id, eid); }

  @Post() @ApiOperation({ summary: 'Crear remisión' })
  create(@Body() dto: CreateRemisionDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar remisión' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRemisionDto, @CurrentUser('empresa_id') eid: string) { return this.service.update(id, eid, dto); }
}
