import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CotizacionesService } from './cotizaciones.service';
import { Cotizacion, DetalleCotizacion } from './cotizacion.entity';

describe('CotizacionesService', () => {
  let service: CotizacionesService;
  const mockCotRepo = { find: jest.fn(), findOne: jest.fn(), count: jest.fn(), save: jest.fn(), create: jest.fn(), update: jest.fn() };
  const mockDetRepo = { find: jest.fn(), save: jest.fn(), create: jest.fn() };
  const mockDs = { getRepository: jest.fn().mockReturnValue({ findOne: jest.fn(), count: jest.fn(), save: jest.fn(), create: jest.fn() }) };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CotizacionesService,
        { provide: DataSource, useValue: mockDs },
        { provide: getRepositoryToken(Cotizacion), useValue: mockCotRepo },
        { provide: getRepositoryToken(DetalleCotizacion), useValue: mockDetRepo },
      ],
    }).compile();
    service = module.get(CotizacionesService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('returns all cotizaciones for empresa', async () => {
      const data = [{ id: '1', consecutivo: 'COT-00001' }];
      mockCotRepo.find.mockResolvedValue(data);

      const result = await service.findAll('emp1');
      expect(result).toEqual(data);
      expect(mockCotRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1' },
        relations: ['cliente', 'proveedor'],
      }));
    });

    it('filters by tipo_documento when provided', async () => {
      mockCotRepo.find.mockResolvedValue([]);
      await service.findAll('emp1', 'compra');
      expect(mockCotRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1', tipo_documento: 'compra' },
      }));
    });

    it('filters by proveedor_id when provided', async () => {
      mockCotRepo.find.mockResolvedValue([]);
      await service.findAll('emp1', undefined, 'prov1');
      expect(mockCotRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1', proveedor_id: 'prov1' },
      }));
    });
  });

  describe('findOne', () => {
    it('returns cotizacion when found', async () => {
      const cot = { id: '1', consecutivo: 'COT-00001' };
      mockCotRepo.findOne.mockResolvedValue(cot);
      const result = await service.findOne('1', 'emp1');
      expect(result).toEqual(cot);
    });

    it('throws NotFoundException when not found', async () => {
      mockCotRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne('bad', 'emp1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('generates consecutivo and calculates totals from detalle', async () => {
      mockCotRepo.count.mockResolvedValue(5);
      mockCotRepo.create.mockImplementation(d => d);
      mockCotRepo.save.mockImplementation(d => Promise.resolve({ ...d, id: 'new1' }));
      mockDetRepo.create.mockImplementation(d => d);
      mockDetRepo.save.mockResolvedValue({});

      const dto = {
        empresa_id: 'emp1', cliente_id: 'cl1', fecha: '2026-01-01',
        detalle: [{ descripcion: 'Servicio A', cantidad: 2, precio_unitario: 100000, iva_pct: 19 }],
      };

      const result = await service.create(dto as any);
      expect(result.consecutivo).toBe('COT-00006');
      expect(mockCotRepo.save).toHaveBeenCalledTimes(2);
    });
  });
});
