import { Controller, Get, Post, Put, Delete, Param, Body, UseGuards, UseInterceptors, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { RequierePermiso } from '../../common/guards/permissions.guard';
import { EmpresaInterceptor } from '../../common/interceptors/empresa.interceptor';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UsuariosService } from './usuarios.service';
import { CreateUsuarioDto, UpdateUsuarioDto } from './dto/create-usuario.dto';

@ApiTags('Usuarios')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@UseInterceptors(EmpresaInterceptor)
@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly service: UsuariosService) {}

  @Get()
  @RequierePermiso('usuarios:ver')
  @ApiOperation({ summary: 'Listar usuarios de la empresa' })
  findAll(@CurrentUser('empresa_id') empresaId: string) {
    return this.service.findAll(empresaId);
  }

  @Get(':id')
  @RequierePermiso('usuarios:ver')
  @ApiOperation({ summary: 'Obtener usuario' })
  findOne(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') empresaId: string) {
    return this.service.findOne(id, empresaId);
  }

  @Post()
  @RequierePermiso('usuarios:crear')
  @ApiOperation({ summary: 'Crear usuario' })
  create(@Body() dto: CreateUsuarioDto, @CurrentUser('empresa_id') eid: string) {
    dto.empresa_id = eid;
    return this.service.create(dto);
  }

  @Put(':id')
  @RequierePermiso('usuarios:editar')
  @ApiOperation({ summary: 'Actualizar usuario' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateUsuarioDto,
    @CurrentUser('empresa_id') empresaId: string,
  ) {
    return this.service.update(id, empresaId, dto);
  }

  @Delete(':id')
  @RequierePermiso('usuarios:eliminar')
  @ApiOperation({ summary: 'Desactivar usuario' })
  remove(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') empresaId: string) {
    return this.service.remove(id, empresaId);
  }

  @Put(':id/toggle-active')
  @RequierePermiso('usuarios:editar')
  @ApiOperation({ summary: 'Activar/desactivar usuario' })
  toggleActive(@Param('id', ParseUUIDPipe) id: string, @CurrentUser('empresa_id') empresaId: string) {
    return this.service.toggleActive(id, empresaId);
  }

  @Put(':id/toggle-super-admin')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Activar/desactivar super admin' })
  toggleSuperAdmin(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.toggleSuperAdmin(id);
  }

  @Put(':id/reset-password')
  @RequierePermiso('usuarios:editar')
  @ApiOperation({ summary: 'Resetear contraseña' })
  resetPassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body('password') password: string,
    @CurrentUser('empresa_id') empresaId: string,
  ) {
    return this.service.resetPassword(id, empresaId, password);
  }
}
