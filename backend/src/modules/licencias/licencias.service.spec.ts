import { NotFoundException } from '@nestjs/common';
import { LicenciasService } from './licencias.service';

describe('LicenciasService', () => {
  let service: LicenciasService;
  const planRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'p1', ...d })),
  };
  const suscripcionRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 's1', ...d })),
  };
  const moduloRepo = { find: jest.fn() };
  const auditRepo = {
    save: jest.fn((d: any) => Promise.resolve(d)),
    create: jest.fn((d: any) => d),
    createQueryBuilder: jest.fn(),
  };

  beforeEach(() => {
    service = new LicenciasService(
      planRepo as any,
      suscripcionRepo as any,
      moduloRepo as any,
      auditRepo as any,
    );
    jest.clearAllMocks();
  });

  it('findPlan throws NotFoundException for missing plan', async () => {
    planRepo.findOne.mockResolvedValue(null);
    await expect(service.findPlan('nonexistent')).rejects.toThrow(NotFoundException);
  });

  it('getModulosHabilitados returns empty when no active subscription', async () => {
    suscripcionRepo.findOne.mockResolvedValue(null);
    const result = await service.getModulosHabilitados('e1');
    expect(result).toEqual([]);
  });

  it('getModulosHabilitados merges plan modules + adicionales (deduplicated)', async () => {
    suscripcionRepo.findOne.mockResolvedValue({
      plan: { modulos_incluidos: ['facturacion', 'contabilidad'] },
      modulos_adicionales: ['nomina', 'facturacion'],
    });
    const result = await service.getModulosHabilitados('e1');
    expect(result).toContain('facturacion');
    expect(result).toContain('contabilidad');
    expect(result).toContain('nomina');
    const unique = new Set(result);
    expect(unique.size).toBe(result.length);
  });

  it('registrar creates audit log entry', async () => {
    await service.registrar({
      empresa_id: 'e1',
      usuario_id: 'u1',
      accion: 'crear',
      entidad: 'factura',
      entidad_id: 'f1',
    });
    expect(auditRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ accion: 'crear', entidad: 'factura' }),
    );
    expect(auditRepo.save).toHaveBeenCalled();
  });

  it('createSuscripcion uses plan price as default', async () => {
    planRepo.findOne.mockResolvedValue({
      id: 'p1',
      precio_suscripcion_mensual: 350000,
    });
    const result = await service.createSuscripcion({
      empresa_id: 'e1',
      plan_id: 'p1',
    } as any);
    expect(suscripcionRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ monto_mensual: 350000 }),
    );
  });
});
