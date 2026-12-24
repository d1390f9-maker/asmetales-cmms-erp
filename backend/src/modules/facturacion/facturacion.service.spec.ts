import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { FacturacionService } from './facturacion.service';
import { Factura, DetalleFactura, ResolucionDian } from './facturacion.entity';
import { AutoContabilizacionService } from '../contabilidad/auto-contabilizacion.service';

describe('FacturacionService', () => {
  let service: FacturacionService;
  const mockFacturasRepo = { find: jest.fn(), findOne: jest.fn(), create: jest.fn(), save: jest.fn(), update: jest.fn() };
  const mockDetallesRepo = { find: jest.fn(), create: jest.fn(), save: jest.fn() };
  const mockResolucionesRepo = { find: jest.fn(), create: jest.fn(), save: jest.fn() };
  const mockAutoContab = { contabilizarFacturaVenta: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FacturacionService,
        { provide: getRepositoryToken(Factura), useValue: mockFacturasRepo },
        { provide: getRepositoryToken(DetalleFactura), useValue: mockDetallesRepo },
        { provide: getRepositoryToken(ResolucionDian), useValue: mockResolucionesRepo },
        { provide: AutoContabilizacionService, useValue: mockAutoContab },
      ],
    }).compile();
    service = module.get(FacturacionService);
    jest.clearAllMocks();
  });

  describe('findAllFacturas', () => {
    it('returns facturas for empresa', async () => {
      const data = [{ id: '1', consecutivo: 'FV-001' }];
      mockFacturasRepo.find.mockResolvedValue(data);
      const result = await service.findAllFacturas('emp1');
      expect(result).toEqual(data);
      expect(mockFacturasRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1' },
        relations: ['proveedor'],
      }));
    });

    it('filters by tipo_documento', async () => {
      mockFacturasRepo.find.mockResolvedValue([]);
      await service.findAllFacturas('emp1', 'compra');
      expect(mockFacturasRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1', tipo_documento: 'compra' },
      }));
    });
  });

  describe('findFacturaById', () => {
    it('returns factura when found', async () => {
      const fac = { id: '1', consecutivo: 'FV-001' };
      mockFacturasRepo.findOne.mockResolvedValue(fac);
      expect(await service.findFacturaById('1', 'emp1')).toEqual(fac);
    });

    it('returns null when not found', async () => {
      mockFacturasRepo.findOne.mockResolvedValue(null);
      expect(await service.findFacturaById('bad', 'emp1')).toBeNull();
    });
  });

  describe('createFactura', () => {
    it('creates factura and triggers auto-contabilizacion', async () => {
      const facData = { consecutivo: 'FV-001', total: 1000000 };
      mockFacturasRepo.create.mockReturnValue(facData);
      mockFacturasRepo.save.mockResolvedValue({ ...facData, id: 'new1' });
      mockAutoContab.contabilizarFacturaVenta.mockResolvedValue({});

      const result = await service.createFactura('emp1', facData);
      expect(result.id).toBe('new1');
      expect(mockAutoContab.contabilizarFacturaVenta).toHaveBeenCalledWith('emp1', expect.objectContaining({ id: 'new1' }));
    });

    it('does not throw if auto-contabilizacion fails', async () => {
      mockFacturasRepo.create.mockReturnValue({});
      mockFacturasRepo.save.mockResolvedValue({ id: 'new1' });
      mockAutoContab.contabilizarFacturaVenta.mockRejectedValue(new Error('missing PUC'));

      await expect(service.createFactura('emp1', {})).resolves.toBeDefined();
    });
  });
});
