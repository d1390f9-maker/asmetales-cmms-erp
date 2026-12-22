import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { EmpresasService } from './empresas.service';
import { CreateEmpresaDto, UpdateEmpresaDto, UpdateConfigDianDto } from './dto/create-empresa.dto';

@ApiTags('Empresas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('empresas')
export class EmpresasController {
  constructor(private readonly service: EmpresasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar empresas' })
  findAll() {
    return this.service.findAll();
  }

  @Get('mi-empresa')
  @ApiOperation({ summary: 'Obtener empresa del usuario autenticado' })
  getMiEmpresa(@Req() req: any) {
    return this.service.findOne(req.user.empresa_id);
  }

  @Put('configuracion-dian')
  @ApiOperation({ summary: 'Actualizar configuración DIAN de la empresa del usuario' })
  updateConfigDian(@Req() req: any, @Body() dto: UpdateConfigDianDto) {
    return this.service.update(req.user.empresa_id, dto as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener empresa por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear empresa' })
  create(@Body() dto: CreateEmpresaDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar empresa' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateEmpresaDto) {
    return this.service.update(id, dto);
  }
}
