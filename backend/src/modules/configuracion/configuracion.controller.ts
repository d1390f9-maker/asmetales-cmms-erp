import {
  Controller,
  Get,
  Put,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { ConfiguracionService } from './configuracion.service';
import { FeatureFlagsService } from '../../common/services/feature-flags.service';
import { LicenciasService } from '../licencias/licencias.service';

@ApiTags('Configuración')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('configuracion')
export class ConfiguracionController {
  constructor(
    private readonly configService: ConfiguracionService,
    private readonly licenciasService: LicenciasService,
  ) {}

  @Get('claves')
  @ApiOperation({ summary: 'Listar todas las claves de configuración' })
  findAllClaves() {
    return this.configService.findAllClaves();
  }

  @Get('tamanos')
  @ApiOperation({ summary: 'Listar tamaños de empresa y multiplicadores' })
  findAllTamanos() {
    return this.configService.findAllTamanos();
  }

  @Get('resolver/:clave')
  @ApiOperation({ summary: 'Resolver el valor efectivo de una clave para la empresa del usuario' })
  async resolver(@Param('clave') clave: string, @Request() req: any) {
    const user = req.user;
    return this.configService.resolver(clave, {
      empresa_id: user.empresa_id,
    });
  }

  @Put('valor')
  @ApiOperation({ summary: 'Establecer un valor de configuración' })
  async setValor(
    @Body() body: { clave: string; capa: string; ref_id?: string; valor: any },
    @Request() req: any,
  ) {
    return this.configService.setValor(
      body.clave,
      body.capa,
      body.ref_id || null,
      body.valor,
      req.user?.id,
    );
  }
}

@ApiTags('Contexto')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('me')
export class ContextoController {
  constructor(
    private readonly configService: ConfiguracionService,
    private readonly licenciasService: LicenciasService,
    private readonly featureFlagsService: FeatureFlagsService,
  ) {}

  @Get('contexto')
  @ApiOperation({ summary: 'Obtener contexto completo del usuario: módulos, permisos, config, feature flags' })
  async getContexto(@Request() req: any) {
    const user = req.user;
    const empresaId = user.empresa_id;

    const [modulosHabilitados, config, featureFlags] = await Promise.all([
      this.licenciasService.getModulosHabilitados(empresaId),
      this.configService.getContextoEmpresa(empresaId),
      this.featureFlagsService.getAll(empresaId),
    ]);

    return {
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        es_super_admin: user.es_super_admin || false,
      },
      empresa_id: empresaId,
      modulos: modulosHabilitados,
      permisos: user.permisos || [],
      config,
      feature_flags: featureFlags,
    };
  }
}
