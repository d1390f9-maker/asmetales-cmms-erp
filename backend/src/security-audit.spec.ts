/**
 * Security audit: verifies that critical controllers have proper protection.
 * Static code analysis — no runtime dependencies.
 */
import * as fs from 'fs';
import * as path from 'path';

const SRC = path.join(__dirname);

function readFile(relPath: string): string {
  return fs.readFileSync(path.join(SRC, relPath), 'utf-8');
}

describe('Security audit', () => {
  describe('RBAC on sensitive controllers', () => {
    const sensible = [
      { ctrl: 'modules/usuarios/usuarios.controller.ts', perm: 'usuarios' },
      { ctrl: 'modules/facturacion/facturacion.controller.ts', perm: 'facturacion' },
      { ctrl: 'modules/contabilidad/contabilidad.controller.ts', perm: 'contabilidad' },
      { ctrl: 'modules/roles/roles.controller.ts', perm: 'roles' },
    ];

    for (const { ctrl, perm } of sensible) {
      it(`${ctrl} has @RequierePermiso('${perm}:...')`, () => {
        const content = readFile(ctrl);
        expect(content).toContain('@RequierePermiso');
        expect(content).toContain(`${perm}:`);
      });
    }
  });

  describe('Feature gating on licensed modules', () => {
    const gated = [
      'modules/facturacion/facturacion.controller.ts',
      'modules/contabilidad/contabilidad.controller.ts',
      'modules/nomina/nomina.controller.ts',
      'modules/activos/activos.controller.ts',
      'modules/ordenes-trabajo/ordenes-trabajo.controller.ts',
      'modules/inventario/inventario.controller.ts',
    ];

    for (const ctrl of gated) {
      it(`${ctrl} has @RequiereModulo`, () => {
        const content = readFile(ctrl);
        expect(content).toContain('@RequiereModulo');
      });
    }
  });

  describe('Guards registered as APP_GUARD', () => {
    it('ModuloHabilitadoGuard is APP_GUARD in LicenciasModule', () => {
      const content = readFile('modules/licencias/licencias.module.ts');
      expect(content).toContain('APP_GUARD');
      expect(content).toContain('ModuloHabilitadoGuard');
    });

    it('PermissionsGuard is APP_GUARD in RolesModule', () => {
      const content = readFile('modules/roles/roles.module.ts');
      expect(content).toContain('APP_GUARD');
      expect(content).toContain('PermissionsGuard');
    });
  });

  describe('Auth protection', () => {
    it('JWT secret has no fallback in main.ts', () => {
      const content = readFile('main.ts');
      expect(content).not.toMatch(/JWT_SECRET.*\|\|.*['"][^'"]+['"]/);
    });

    it('health endpoint does not require auth', () => {
      const content = readFile('modules/health/health.controller.ts');
      const checkMethod = content.split('@Get()')[1]?.split('@Get')[0] || '';
      expect(checkMethod).not.toContain('JwtAuthGuard');
    });

    it('portal-cliente does NOT use JwtAuthGuard (uses token auth)', () => {
      const content = readFile('modules/portal-cliente/portal-cliente.controller.ts');
      expect(content).not.toContain('JwtAuthGuard');
      expect(content).not.toContain('@RequiereModulo');
    });
  });

  describe('Tenant isolation', () => {
    it('TenantIsolationInterceptor is registered in main.ts', () => {
      const content = readFile('main.ts');
      expect(content).toContain('TenantIsolation');
    });

    it('no raw SQL without empresa_id parameter in services', () => {
      const servicesDir = path.join(SRC, 'modules');
      const violations: string[] = [];

      function scanDir(dir: string) {
        const items = fs.readdirSync(dir, { withFileTypes: true });
        for (const item of items) {
          const full = path.join(dir, item.name);
          if (item.isDirectory() && item.name !== 'node_modules') {
            scanDir(full);
          } else if (
            item.name.endsWith('.service.ts') &&
            !item.name.includes('.spec.') &&
            !item.name.includes('onboarding') &&
            !item.name.includes('import-export') &&
            !item.name.includes('backup')
          ) {
            const content = fs.readFileSync(full, 'utf-8');
            const rawQueries = content.match(/\.query\(\s*`[^`]+`/g) || [];
            for (const q of rawQueries) {
              const safe =
                q.includes('empresa_id') ||
                q.includes('information_schema') ||
                q.includes('pg_') ||
                q.includes('$1') ||
                q.includes('INSERT') ||
                q.includes('UPDATE') ||
                q.includes('CREATE') ||
                q.includes('ALTER');
              if (!safe) {
                violations.push(`${item.name}: raw query without empresa_id filter`);
              }
            }
          }
        }
      }

      scanDir(servicesDir);
      expect(violations).toEqual([]);
    });
  });
});
