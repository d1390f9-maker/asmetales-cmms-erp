import { ConfiguracionService } from './configuracion.service';

describe('ConfiguracionService — cascade resolver', () => {
  let service: ConfiguracionService;
  let claveRepo: any;
  let valorRepo: any;

  beforeEach(() => {
    claveRepo = {
      find: jest.fn(),
      findOne: jest.fn(),
    };
    valorRepo = {
      find: jest.fn(),
    };
    const tamanoRepo = { find: jest.fn(), findOne: jest.fn() } as any;
    const plantillaRepo = { find: jest.fn(), findOne: jest.fn() } as any;
    service = new ConfiguracionService(claveRepo, valorRepo, tamanoRepo, plantillaRepo);
  });

  it('returns default_valor when no overrides exist', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'moneda',
      default_valor: 'USD',
      capas_permitidas: ['plataforma', 'pais', 'empresa'],
    });
    valorRepo.find.mockResolvedValue([]);

    const result = await service.resolver('moneda', { pais: 'CO', empresa_id: 'e1' });
    expect(result).toBe('USD');
  });

  it('country layer overrides platform default', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'moneda',
      default_valor: 'USD',
      capas_permitidas: ['plataforma', 'pais', 'empresa'],
    });
    valorRepo.find.mockResolvedValue([
      { clave: 'moneda', capa: 'pais', ref_id: 'CO', valor: 'COP', bloqueado: false },
    ]);

    const result = await service.resolver('moneda', { pais: 'CO', empresa_id: 'e1' });
    expect(result).toBe('COP');
  });

  it('empresa layer overrides country layer', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'moneda',
      default_valor: 'USD',
      capas_permitidas: ['plataforma', 'pais', 'empresa'],
    });
    valorRepo.find.mockResolvedValue([
      { clave: 'moneda', capa: 'pais', ref_id: 'CO', valor: 'COP', bloqueado: false },
      { clave: 'moneda', capa: 'empresa', ref_id: 'e1', valor: 'EUR', bloqueado: false },
    ]);

    const result = await service.resolver('moneda', { pais: 'CO', empresa_id: 'e1' });
    expect(result).toBe('EUR');
  });

  it('bloqueado=true in country stops higher layers from overriding', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'moneda',
      default_valor: 'USD',
      capas_permitidas: ['plataforma', 'pais', 'empresa'],
    });
    valorRepo.find.mockResolvedValue([
      { clave: 'moneda', capa: 'pais', ref_id: 'CO', valor: 'COP', bloqueado: true },
      { clave: 'moneda', capa: 'empresa', ref_id: 'e1', valor: 'EUR', bloqueado: false },
    ]);

    const result = await service.resolver('moneda', { pais: 'CO', empresa_id: 'e1' });
    expect(result).toBe('COP');
  });

  it('skips layers not in capas_permitidas', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'tasa_iva',
      default_valor: '0',
      capas_permitidas: ['plataforma', 'pais'],
    });
    valorRepo.find.mockResolvedValue([
      { clave: 'tasa_iva', capa: 'pais', ref_id: 'CO', valor: '19', bloqueado: false },
      { clave: 'tasa_iva', capa: 'empresa', ref_id: 'e1', valor: '5', bloqueado: false },
    ]);

    const result = await service.resolver('tasa_iva', { pais: 'CO', empresa_id: 'e1' });
    expect(result).toBe('19');
  });

  it('returns null for unknown key', async () => {
    claveRepo.findOne.mockResolvedValue(null);
    const result = await service.resolver('nonexistent', {});
    expect(result).toBeNull();
  });

  it('plataforma layer works without ref_id', async () => {
    claveRepo.findOne.mockResolvedValue({
      clave: 'app_name',
      default_valor: 'Default',
      capas_permitidas: ['plataforma'],
    });
    valorRepo.find.mockResolvedValue([
      { clave: 'app_name', capa: 'plataforma', ref_id: null, valor: 'Apeiron Suite', bloqueado: false },
    ]);

    const result = await service.resolver('app_name', {});
    expect(result).toBe('Apeiron Suite');
  });
});
