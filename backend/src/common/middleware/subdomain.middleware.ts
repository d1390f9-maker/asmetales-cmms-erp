import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { DataSource } from 'typeorm';

@Injectable()
export class SubdomainMiddleware implements NestMiddleware {
  constructor(private readonly ds: DataSource) {}

  async use(req: Request, res: Response, next: NextFunction) {
    const host = req.headers.host || '';
    const baseDomains = (process.env.BASE_DOMAINS || 'localhost').split(',').map(d => d.trim());

    let subdomain: string | null = null;
    for (const base of baseDomains) {
      if (host.endsWith(`.${base}`)) {
        subdomain = host.replace(`.${base}`, '').split('.').pop() || null;
        break;
      }
    }

    if (subdomain && subdomain !== 'www' && subdomain !== 'api') {
      try {
        const [empresa] = await this.ds.query(
          `SELECT id, slug, razon_social, activa FROM empresas WHERE subdominio = $1 LIMIT 1`,
          [subdomain],
        );
        if (empresa && empresa.activa) {
          (req as any).tenantFromSubdomain = {
            empresa_id: empresa.id,
            slug: empresa.slug,
            razon_social: empresa.razon_social,
          };
        }
      } catch {}
    }

    next();
  }
}
