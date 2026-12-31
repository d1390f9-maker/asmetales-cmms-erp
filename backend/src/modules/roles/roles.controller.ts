import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RequierePermiso } from '../../common/guards/permissions.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RolesService } from './roles.service';
import { CreateRolDto, UpdateRolDto } from './dto/create-rol.dto';
import { PERMISOS_CATALOGO, ROLES_PREDEFINIDOS } from './permisos-catalogo';

@ApiTags('Roles')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(EmpresaInterceptor)
@Controller('roles')
export class RolesController {
  constructor(private readonly service: RolesService) {}

  @Get('catalogo-permisos')
  @ApiOperation({ summary: 'Catálogo completo de permisos disponibles' })
  getCatalogo() {
    return { permisos: PERMISOS_CATALOGO, roles_predefinidos: Object.keys(ROLES_PREDEFINIDOS) };
  }

  @Get() @ApiOperation({ summary: 'Listar roles con conteo de usuarios' })
  @RequierePermiso('roles:ver')
  findAll(@CurrentUser('empresa_id') eid: string) { return this.service.findAll(eid); }

  @Get(':id') @ApiOperation({ summary: 'Obtener rol por ID' })
  @RequierePermiso('roles:ver')
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.findOne(id, eid);
  }

  @Post() @ApiOperation({ summary: 'Crear rol personalizado' })
  @RequierePermiso('roles:crear')
  create(@Body() dto: CreateRolDto, @CurrentUser('empresa_id') eid: string) { dto.empresa_id = eid; return this.service.create(dto); }

  @Put(':id') @ApiOperation({ summary: 'Actualizar rol (solo personalizados)' })
  @RequierePermiso('roles:editar')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateRolDto, @CurrentUser('empresa_id') eid: string) {
    return this.service.update(id, eid, dto);
  }

  @Delete(':id') @ApiOperation({ summary: 'Eliminar rol (solo personalizados sin usuarios)' })
  @RequierePermiso('roles:eliminar')
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') eid: string) {
    return this.service.remove(id, eid);
  }
}
