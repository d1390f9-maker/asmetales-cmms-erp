import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { DataSource } from 'typeorm';
import { Public } from '../../common/decorators/public.decorator';

@ApiTags('Tenant Resolver')
@Public()
@Controller('tenant')
export class TenantResolverController {
  constructor(private readonly ds: DataSource) {}

  @Get('resolver/:slug')
  @ApiOperation({ summary: 'Resolver slug/subdominio a información pública del tenant' })
  async resolver(@Param('slug') slug: string) {
    const [empresa] = await this.ds.query(
      `SELECT id, razon_social, nombre_comercial, slug, subdominio, pais_principal, moneda_reporte, idioma_default, activa
         FROM empresas
        WHERE (slug = $1 OR subdominio = $1) AND activa = true
        LIMIT 1`,
      [slug],
    );

    if (!empresa) {
      return { found: false };
    }

    return {
      found: true,
      empresa_id: empresa.id,
      razon_social: empresa.razon_social,
      nombre_comercial: empresa.nombre_comercial,
      slug: empresa.slug,
      subdominio: empresa.subdominio,
      pais_principal: empresa.pais_principal,
      moneda_reporte: empresa.moneda_reporte,
      idioma_default: empresa.idioma_default,
    };
  }
}
