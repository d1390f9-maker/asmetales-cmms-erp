import { ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ModuloHabilitadoGuard } from './modulo-habilitado.guard';

describe('ModuloHabilitadoGuard', () => {
  let guard: ModuloHabilitadoGuard;
  let reflector: Reflector;
  let licenciasService: { getModulosHabilitados: jest.Mock };

  function mockContext(user: any) {
    return {
      getHandler: () => ({}),
      getClass: () => ({}),
      switchToHttp: () => ({ getRequest: () => ({ user }) }),
    } as any;
  }

  beforeEach(() => {
    reflector = new Reflector();
    licenciasService = { getModulosHabilitados: jest.fn() };
    guard = new ModuloHabilitadoGuard(reflector, licenciasService as any);
  });

  it('passes when no @RequiereModulo metadata is set', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);
    const result = await guard.canActivate(mockContext({ empresa_id: 'e1' }));
    expect(result).toBe(true);
  });

  it('passes for super admin regardless of modules', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue('facturacion');
    const result = await guard.canActivate(mockContext({ es_super_admin: true, empresa_id: 'e1' }));
    expect(result).toBe(true);
    expect(licenciasService.getModulosHabilitados).not.toHaveBeenCalled();
  });

  it('throws when user has no empresa_id', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue('facturacion');
    await expect(
      guard.canActivate(mockContext({ es_super_admin: false })),
    ).rejects.toThrow(ForbiddenException);
  });

  it('passes when tenant has empty module list (allow-all)', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue('facturacion');
    licenciasService.getModulosHabilitados.mockResolvedValue([]);
    const result = await guard.canActivate(mockContext({ empresa_id: 'e1', es_super_admin: false }));
    expect(result).toBe(true);
  });

  it('passes when module is in tenant enabled list', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue('facturacion');
    licenciasService.getModulosHabilitados.mockResolvedValue(['facturacion', 'contabilidad']);
    const result = await guard.canActivate(mockContext({ empresa_id: 'e1', es_super_admin: false }));
    expect(result).toBe(true);
  });

  it('throws when module is NOT in tenant enabled list', async () => {
    jest.spyOn(reflector, 'getAllAndOverride').mockReturnValue('nomina');
    licenciasService.getModulosHabilitados.mockResolvedValue(['facturacion', 'contabilidad']);
    await expect(
      guard.canActivate(mockContext({ empresa_id: 'e1', es_super_admin: false })),
    ).rejects.toThrow(/nomina/);
  });
});
