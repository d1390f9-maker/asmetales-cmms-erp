import { Controller, Get, Post, Put, Param, Body, Req, UseGuards, ParseUUIDPipe } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { SuperAdminGuard } from '../../common/guards/super-admin.guard';
import { EmpresasService } from './empresas.service';
import { OnboardingService } from './onboarding.service';
import { CreateEmpresaDto, UpdateEmpresaDto, UpdateConfigDianDto } from './dto/create-empresa.dto';
import { OnboardingDto } from './dto/onboarding.dto';

@ApiTags('Empresas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('empresas')
export class EmpresasController {
  constructor(
    private readonly service: EmpresasService,
    private readonly onboarding: OnboardingService,
  ) {}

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

  @Get('tenants')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Listar todos los tenants (super admin)' })
  listarTenants() {
    return this.onboarding.listarTenants();
  }

  @Post('onboarding')
  @UseGuards(SuperAdminGuard)
  @ApiOperation({ summary: 'Crear nuevo tenant con wizard (super admin)' })
  crearTenant(@Body() dto: OnboardingDto) {
    return this.onboarding.crearTenant(dto);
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
