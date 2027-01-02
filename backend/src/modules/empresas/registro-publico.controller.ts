import { Controller, Post, Get, Body, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import { Public } from '../../common/decorators/public.decorator';
import { JwtService } from '@nestjs/jwt';
import { OnboardingService } from './onboarding.service';
import { RegistroPublicoDto } from './dto/registro-publico.dto';

const PAIS_DEFAULTS: Record<string, { moneda: string; idioma: string }> = {
  CO: { moneda: 'COP', idioma: 'es-CO' }, MX: { moneda: 'MXN', idioma: 'es-MX' },
  BR: { moneda: 'BRL', idioma: 'pt-BR' }, CL: { moneda: 'CLP', idioma: 'es-CL' },
  PE: { moneda: 'PEN', idioma: 'es-PE' }, AR: { moneda: 'ARS', idioma: 'es-AR' },
  EC: { moneda: 'USD', idioma: 'es-EC' }, UY: { moneda: 'UYU', idioma: 'es-UY' },
  CR: { moneda: 'CRC', idioma: 'es-CR' }, GT: { moneda: 'GTQ', idioma: 'es-GT' },
  BO: { moneda: 'BOB', idioma: 'es-BO' }, PY: { moneda: 'PYG', idioma: 'es-PY' },
  DO: { moneda: 'DOP', idioma: 'es-DO' }, PA: { moneda: 'USD', idioma: 'es-PA' },
  JM: { moneda: 'JMD', idioma: 'en-JM' }, TT: { moneda: 'TTD', idioma: 'en-TT' },
  HT: { moneda: 'HTG', idioma: 'fr-HT' }, SR: { moneda: 'SRD', idioma: 'nl-SR' },
};

@ApiTags('Registro Publico')
@Public()
@Controller('registro')
export class RegistroPublicoController {
  constructor(
    private readonly onboarding: OnboardingService,
    private readonly jwtService: JwtService,
  ) {}

  @Post()
  @Throttle({ default: { ttl: 60000, limit: 3 } })
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Registro público de nueva empresa + admin (trial 30 días)' })
  async registrar(@Body() dto: RegistroPublicoDto) {
    const defaults = PAIS_DEFAULTS[dto.pais] || PAIS_DEFAULTS.CO;

    const result = await this.onboarding.crearTenant({
      razon_social: dto.nombre_empresa,
      nombre_comercial: dto.nombre_empresa,
      pais_principal: dto.pais,
      idioma_default: defaults.idioma,
      moneda_reporte: defaults.moneda,
      plantilla_sector: dto.sector,
      plan_clave: dto.plan,
      tamano_clave: dto.tamano,
      admin_email: dto.email,
      admin_nombre: dto.nombre_admin,
      admin_password: dto.password,
    });

    const payload = {
      sub: result.admin.id,
      email: dto.email,
      empresa_id: result.empresa.id,
      rol: 'Administrador',
      es_super_admin: false,
      cliente_id: null,
    };

    return {
      access_token: this.jwtService.sign(payload),
      empresa: {
        id: result.empresa.id,
        nombre: result.empresa.nombre_comercial,
        slug: result.empresa.slug,
        plan: dto.plan,
        trial_hasta: result.suscripcion.fecha_fin,
      },
      usuario: {
        id: result.admin.id,
        nombre: result.admin.nombre,
        email: result.admin.email,
      },
    };
  }

  @Get('planes')
  @ApiOperation({ summary: 'Lista planes disponibles (público)' })
  async getPlanes() {
    return this.onboarding.listarPlanes();
  }

  @Get('paises')
  @ApiOperation({ summary: 'Lista países soportados con sus defaults' })
  getPaises() {
    return Object.entries(PAIS_DEFAULTS).map(([code, cfg]) => ({
      code,
      moneda: cfg.moneda,
      idioma: cfg.idioma,
    }));
  }
}
