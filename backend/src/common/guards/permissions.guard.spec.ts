import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PermissionsGuard } from './permissions.guard';

function mockContext(user: any): ExecutionContext {
  return {
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
    getHandler: () => ({}),
    getClass: () => ({}),
  } as any;
}

function createGuard(
  permisos: string[] | null,
  metadata: string[] | undefined,
) {
  const rolRepo = {
    findOne: jest.fn().mockResolvedValue(
      permisos !== null ? { id: 'r1', permisos } : null,
    ),
  };
  const reflector = {
    getAllAndOverride: jest.fn().mockReturnValue(metadata),
  };
  const guard = new PermissionsGuard(
    reflector as unknown as Reflector,
    rolRepo as any,
  );
  return { guard, rolRepo, reflector };
}

describe('PermissionsGuard', () => {
  it('passes when no @RequierePermiso metadata', async () => {
    const { guard } = createGuard(null, undefined);
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('passes for super_admin regardless of permissions', async () => {
    const { guard } = createGuard([], ['facturacion:crear']);
    const ctx = mockContext({ id: 'u1', es_super_admin: true });
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('throws when user has no rol_id', async () => {
    const { guard } = createGuard([], ['activos:ver']);
    const ctx = mockContext({ id: 'u1', rol_id: null });
    await expect(guard.canActivate(ctx)).rejects.toThrow(ForbiddenException);
  });

  it('passes when user has required permission', async () => {
    const { guard } = createGuard(
      ['activos:ver', 'activos:crear'],
      ['activos:ver'],
    );
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('throws when user lacks required permission', async () => {
    const { guard } = createGuard(['activos:ver'], ['activos:eliminar']);
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    await expect(guard.canActivate(ctx)).rejects.toThrow(ForbiddenException);
  });

  it('wildcard * grants all permissions', async () => {
    const { guard } = createGuard(['*'], ['contabilidad:cerrar_periodo']);
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    expect(await guard.canActivate(ctx)).toBe(true);
  });

  it('caches role permissions (second call skips DB)', async () => {
    const { guard, rolRepo } = createGuard(
      ['ot:ver'],
      ['ot:ver'],
    );
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    await guard.canActivate(ctx);
    await guard.canActivate(ctx);
    expect(rolRepo.findOne).toHaveBeenCalledTimes(1);
  });

  it('requires ALL listed permissions (AND logic)', async () => {
    const { guard } = createGuard(
      ['facturacion:ver', 'facturacion:crear'],
      ['facturacion:ver', 'facturacion:crear', 'facturacion:enviar_dian'],
    );
    const ctx = mockContext({ id: 'u1', rol_id: 'r1' });
    await expect(guard.canActivate(ctx)).rejects.toThrow(/enviar_dian/);
  });
});
