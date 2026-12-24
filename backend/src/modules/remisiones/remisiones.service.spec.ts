import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { RemisionesService } from './remisiones.service';
import { Remision } from './remision.entity';

describe('RemisionesService', () => {
  let service: RemisionesService;
  const mockRepo = { find: jest.fn(), findOne: jest.fn(), count: jest.fn(), save: jest.fn(), create: jest.fn(), update: jest.fn() };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RemisionesService,
        { provide: getRepositoryToken(Remision), useValue: mockRepo },
      ],
    }).compile();
    service = module.get(RemisionesService);
    jest.clearAllMocks();
  });

  describe('findAll', () => {
    it('returns all remisiones for empresa', async () => {
      const data = [{ id: '1', consecutivo: 'REM-00001' }];
      mockRepo.find.mockResolvedValue(data);
      const result = await service.findAll('emp1');
      expect(result).toEqual(data);
      expect(mockRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1' },
        relations: ['cliente', 'proveedor'],
      }));
    });

    it('filters by tipo_documento when provided', async () => {
      mockRepo.find.mockResolvedValue([]);
      await service.findAll('emp1', 'venta');
      expect(mockRepo.find).toHaveBeenCalledWith(expect.objectContaining({
        where: { empresa_id: 'emp1', tipo_documento: 'venta' },
      }));
    });
  });

  describe('findOne', () => {
    it('returns remision when found', async () => {
      const rem = { id: '1', consecutivo: 'REM-00001' };
      mockRepo.findOne.mockResolvedValue(rem);
      expect(await service.findOne('1', 'emp1')).toEqual(rem);
    });

    it('throws NotFoundException when not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne('bad', 'emp1')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('generates consecutivo REM-XXXXX', async () => {
      mockRepo.count.mockResolvedValue(10);
      mockRepo.create.mockImplementation(d => d);
      mockRepo.save.mockImplementation(d => Promise.resolve({ ...d, id: 'new1' }));

      const result = await service.create({ empresa_id: 'emp1', cliente_id: 'cl1', fecha: '2026-01-01' } as any);
      expect(result.consecutivo).toBe('REM-00011');
    });
  });
});
