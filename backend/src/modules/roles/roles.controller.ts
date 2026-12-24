import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RolesService } from './roles.service';
import { CreateRolDto, UpdateRolDto } from './dto/create-rol.dto';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(EmpresaInterceptor)
@Controller('roles')
export class RolesController {
  constructor(private readonly service: RolesService) {}

  @Get() @ApiOperation({ summary: 'Listar roles con conteo de usuarios' })
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener rol por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.findOne(id, eid);
  }

  @Post() @ApiOperation({ summary: 'Crear rol personalizado' })
  create(@Body() dto: CreateRolDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar rol (solo personalizados)' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRolDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.update(id, eid, dto);
  }

  @Delete(':id') @ApiOperation({ summary: 'Eliminar rol (solo personalizados sin usuarios)' })
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.remove(id, eid);
  }
}
