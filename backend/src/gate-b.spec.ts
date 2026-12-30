/**
 * Gate B — Verify a second Colombian tenant can operate without code changes.
 *
 * Static code audit: confirms no hardcoded tenant IDs, no client-specific
 * logic, and all multi-tenant infrastructure is in place.
 */
import * as fs from 'fs';
import * as path from 'path';

function readAllTsFiles(dir: string): { file: string; content: string }[] {
  const results: { file: string; content: string }[] = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const item of items) {
    const full = path.join(dir, item.name);
    if (item.isDirectory() && !item.name.startsWith('.') && item.name !== 'node_modules' && item.name !== 'dist') {
      results.push(...readAllTsFiles(full));
    } else if (item.isFile() && (item.name.endsWith('.ts') || item.name.endsWith('.tsx')) && !item.name.endsWith('.spec.ts')) {
      results.push({ file: full, content: fs.readFileSync(full, 'utf-8') });
    }
  }
  return results;
}

describe('Gate B: Code audit for second Colombian tenant', () => {
  const srcDir = path.join(__dirname);

  it('no hardcoded empresa_id UUIDs in source code', () => {
    const files = readAllTsFiles(srcDir);
    const uuidRegex = /['"][0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}['"]/gi;
    const violations: string[] = [];

    for (const { file, content } of files) {
      if (file.includes('seed') || file.includes('migration')) continue;
      const matches = content.match(uuidRegex);
      if (matches) {
        violations.push(`${file}: ${matches.join(', ')}`);
      }
    }

    expect(violations).toEqual([]);
  });

  it('TenantIsolationInterceptor is registered globally', () => {
    const interceptorPath = path.join(srcDir, 'common/interceptors/tenant-isolation.interceptor.ts');
    expect(fs.existsSync(interceptorPath)).toBe(true);

    // May be registered in app.module.ts or main.ts
    const appModulePath = path.join(srcDir, 'app.module.ts');
    const mainPath = path.join(srcDir, 'main.ts');
    const appModule = fs.readFileSync(appModulePath, 'utf-8');
    const main = fs.readFileSync(mainPath, 'utf-8');
    const registered = appModule.includes('TenantIsolation') || main.includes('TenantIsolation');
    expect(registered).toBe(true);
  });

  it('onboarding creates empresa + roles + user + subscription in one transaction', () => {
    const onboardingPath = path.join(srcDir, 'modules/empresas/onboarding.service.ts');
    const content = fs.readFileSync(onboardingPath, 'utf-8');

    const hasTransaction = content.includes('.transaction(') || content.includes('queryRunner.startTransaction');
    expect(hasTransaction).toBe(true);
    expect(content).toContain('empresa_id');
    expect(content).toContain('plan_id');
    expect(content).toContain('rol_id');
  });

  it('no client-specific names in backend source (except seeds)', () => {
    const files = readAllTsFiles(srcDir);
    const clientNames = ['asmetales', 'backhus', 'backkus', 'eggersmann'];
    const violations: string[] = [];

    for (const { file, content } of files) {
      if (file.includes('seed') || file.includes('.spec.') || file.includes('migration')) continue;
      const lower = content.toLowerCase();
      for (const name of clientNames) {
        if (lower.includes(name)) {
          violations.push(`${path.basename(file)}: contains "${name}"`);
        }
      }
    }

    expect(violations).toEqual([]);
  });

  it('ModuloHabilitadoGuard exists and uses empresa_id from request', () => {
    const guardPath = path.join(srcDir, 'common/guards/modulo-habilitado.guard.ts');
    expect(fs.existsSync(guardPath)).toBe(true);

    const content = fs.readFileSync(guardPath, 'utf-8');
    expect(content).toContain('empresa_id');
    expect(content).toContain('getModulosHabilitados');
  });

  it('all 13 ERP/CMMS controllers use @RequiereModulo decorator', () => {
    const controllers = [
      'activos-fijos', 'cartera', 'compras', 'contabilidad', 'facturacion',
      'nomina', 'ordenes-servicio', 'pos', 'produccion', 'proyectos',
      'registro-horas', 'remisiones', 'tesoreria',
    ];

    for (const ctrl of controllers) {
      const files = readAllTsFiles(srcDir).filter(f => f.file.includes(ctrl) && f.file.includes('controller'));
      expect(files.length).toBeGreaterThan(0);
      const hasDecorator = files.some(f => f.content.includes('@RequiereModulo'));
      expect(hasDecorator).toBe(true);
    }
  });

  it('seed-tenants-demo creates 2 Colombian tenants (#017 and #020)', () => {
    const seedPath = path.join(srcDir, 'modules/empresas/seed-tenants-demo.ts');
    const content = fs.readFileSync(seedPath, 'utf-8');

    const coMatches = content.match(/pais_principal:\s*'CO'/g);
    expect(coMatches?.length).toBeGreaterThanOrEqual(2);
  });

  it('tenant resolver endpoint exists (public, no auth required)', () => {
    const resolverPath = path.join(srcDir, 'modules/empresas/tenant-resolver.controller.ts');
    expect(fs.existsSync(resolverPath)).toBe(true);

    const content = fs.readFileSync(resolverPath, 'utf-8');
    expect(content).toContain("'tenant'");
    expect(content).toContain('resolver');
    // Should NOT have JwtAuthGuard
    expect(content).not.toContain('JwtAuthGuard');
  });

  it('config system resolves by cascade layers (not hardcoded per tenant)', () => {
    const servicePath = path.join(srcDir, 'modules/configuracion/configuracion.service.ts');
    const content = fs.readFileSync(servicePath, 'utf-8');

    const capas = ['plataforma', 'pais', 'idioma', 'sector', 'plan', 'empresa', 'sede'];
    for (const capa of capas) {
      expect(content).toContain(capa);
    }
  });

  it('extra fields and approval flows are tenant-scoped', () => {
    const camposEntity = path.join(srcDir, 'modules/configuracion/campos-extra.entity.ts');
    const aprobEntity = path.join(srcDir, 'modules/configuracion/aprobaciones.entity.ts');

    expect(fs.existsSync(camposEntity)).toBe(true);
    expect(fs.existsSync(aprobEntity)).toBe(true);

    const camposContent = fs.readFileSync(camposEntity, 'utf-8');
    const aprobContent = fs.readFileSync(aprobEntity, 'utf-8');

    expect(camposContent).toContain('empresa_id');
    expect(aprobContent).toContain('empresa_id');
  });
});
