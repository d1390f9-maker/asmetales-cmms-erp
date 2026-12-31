import { ContabilidadService } from './contabilidad.service';

describe('ContabilidadService', () => {
  let service: ContabilidadService;
  const cuentasRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'c1', ...d })),
    update: jest.fn(),
    delete: jest.fn(),
  };
  const asientosRepo = {
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'a1', ...d })),
    delete: jest.fn(),
  };
  const movimientosRepo = {
    find: jest.fn(),
    create: jest.fn((d: any) => d),
    save: jest.fn((d: any) => Promise.resolve({ id: 'm1', ...d })),
    createQueryBuilder: jest.fn(),
  };
  const mockDs = {} as any;

  beforeEach(() => {
    service = new ContabilidadService(mockDs, cuentasRepo as any, asientosRepo as any, movimientosRepo as any);
    jest.clearAllMocks();
  });

  it('createCuenta stamps empresa_id from caller', async () => {
    const result = await service.createCuenta('e-abc', { codigo: '1105', nombre: 'Bancos' });
    expect(cuentasRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ empresa_id: 'e-abc', codigo: '1105' }),
    );
    expect(result.empresa_id).toBe('e-abc');
  });

  it('findAllCuentas filters by empresa_id', async () => {
    cuentasRepo.find.mockResolvedValue([]);
    await service.findAllCuentas('e-xyz');
    expect(cuentasRepo.find).toHaveBeenCalledWith(
      expect.objectContaining({ where: { empresa_id: 'e-xyz' } }),
    );
  });

  it('deleteCuenta scoped to empresa_id', async () => {
    cuentasRepo.delete.mockResolvedValue({ affected: 1 });
    await service.deleteCuenta('c1', 'e1');
    expect(cuentasRepo.delete).toHaveBeenCalledWith({ id: 'c1', empresa_id: 'e1' });
  });

  it('createAsiento stamps empresa_id', async () => {
    const result = await service.createAsiento('e-123', { numero: 1, fecha: '2026-01-15', descripcion: 'Compra' });
    expect(asientosRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ empresa_id: 'e-123', numero: 1 }),
    );
    expect(result.empresa_id).toBe('e-123');
  });

  it('deleteAsiento scoped to empresa_id', async () => {
    asientosRepo.delete.mockResolvedValue({ affected: 1 });
    await service.deleteAsiento('a1', 'e1');
    expect(asientosRepo.delete).toHaveBeenCalledWith({ id: 'a1', empresa_id: 'e1' });
  });

  it('createMovimiento stamps empresa_id', async () => {
    const result = await service.createMovimiento('e-m', { asiento_id: 'a1', cuenta_id: 'c1', debito: 1000, credito: 0 });
    expect(movimientosRepo.create).toHaveBeenCalledWith(
      expect.objectContaining({ empresa_id: 'e-m', debito: 1000 }),
    );
  });
});
