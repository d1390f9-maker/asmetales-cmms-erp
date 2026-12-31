import { PERMISOS_CATALOGO, ROLES_PREDEFINIDOS, todosLosPermisos } from './permisos-catalogo';

describe('Permissions catalog integrity', () => {
  it('catalog has at least 30 modules', () => {
    const modules = Object.keys(PERMISOS_CATALOGO);
    expect(modules.length).toBeGreaterThanOrEqual(30);
  });

  it('every module has at least a "ver" action', () => {
    for (const [, acciones] of Object.entries(PERMISOS_CATALOGO)) {
      expect(acciones).toContain('ver');
    }
  });

  it('todosLosPermisos() generates modulo:accion format', () => {
    const all = todosLosPermisos();
    expect(all.length).toBeGreaterThan(100);
    for (const p of all) {
      expect(p).toMatch(/^[a-z_-]+:[a-z_]+$/);
    }
  });

  it('no duplicate permissions in catalog', () => {
    const all = todosLosPermisos();
    const unique = new Set(all);
    expect(unique.size).toBe(all.length);
  });

  it('predefined roles: administrador, supervisor, tecnico, contador, vendedor, solo_lectura', () => {
    const slugs = Object.keys(ROLES_PREDEFINIDOS);
    expect(slugs).toContain('administrador');
    expect(slugs).toContain('supervisor');
    expect(slugs).toContain('tecnico');
    expect(slugs).toContain('contador');
    expect(slugs).toContain('vendedor');
    expect(slugs).toContain('solo_lectura');
  });

  it('administrador has wildcard permission', () => {
    expect(ROLES_PREDEFINIDOS.administrador.permisos).toContain('*');
  });

  it('solo_lectura only has :ver permissions', () => {
    for (const p of ROLES_PREDEFINIDOS.solo_lectura.permisos) {
      expect(p).toMatch(/:ver$/);
    }
  });

  it('all predefined role permissions reference valid catalog entries (except wildcard)', () => {
    const validPerms = new Set(todosLosPermisos());
    for (const [, role] of Object.entries(ROLES_PREDEFINIDOS)) {
      for (const p of role.permisos) {
        if (p === '*') continue;
        expect(validPerms.has(p)).toBe(true);
      }
    }
  });
});
