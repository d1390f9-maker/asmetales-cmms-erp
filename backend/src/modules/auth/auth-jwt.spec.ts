import { AuthService } from './auth.service';
import * as bcrypt from 'bcrypt';

jest.mock('bcrypt');

describe('AuthService — JWT payload', () => {
  let service: AuthService;
  const mockRepo = { findOne: jest.fn(), save: jest.fn(), create: jest.fn() };
  let signedPayload: any;
  const mockJwt = {
    sign: jest.fn((payload) => {
      signedPayload = payload;
      return 'token-abc';
    }),
  };

  beforeEach(() => {
    service = new AuthService(mockRepo as any, mockJwt as any);
    jest.clearAllMocks();
  });

  it('JWT includes empresa_id, rol_id and es_super_admin', async () => {
    mockRepo.findOne.mockResolvedValue({
      id: 'u1',
      email: 'admin@test.com',
      nombre: 'Admin',
      password_hash: 'h',
      activo: true,
      empresa_id: 'e-uuid',
      rol_id: 'r-uuid',
      es_super_admin: true,
      cliente_id: null,
      rol: { nombre: 'Administrador', permisos: ['*'] },
      empresa: { razon_social: 'Test SAS' },
    });
    mockRepo.save.mockResolvedValue({});
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    const result = await service.login({ email: 'admin@test.com', password: 'pass' });

    expect(signedPayload.empresa_id).toBe('e-uuid');
    expect(signedPayload.rol_id).toBe('r-uuid');
    expect(signedPayload.es_super_admin).toBe(true);
    expect(signedPayload.sub).toBe('u1');
    expect(result.usuario.permisos).toEqual(['*']);
  });

  it('JWT sets rol_id=null when user has no role', async () => {
    mockRepo.findOne.mockResolvedValue({
      id: 'u2',
      email: 'norole@test.com',
      nombre: 'NoRole',
      password_hash: 'h',
      activo: true,
      empresa_id: 'e1',
      rol_id: null,
      es_super_admin: false,
      cliente_id: null,
      rol: null,
      empresa: { razon_social: 'X' },
    });
    mockRepo.save.mockResolvedValue({});
    (bcrypt.compare as jest.Mock).mockResolvedValue(true);

    await service.login({ email: 'norole@test.com', password: 'pass' });

    expect(signedPayload.rol_id).toBeNull();
    expect(signedPayload.rol).toBeNull();
  });

  it('register does not leak password hash', async () => {
    mockRepo.findOne.mockResolvedValue(null);
    (bcrypt as any).hash = jest.fn().mockResolvedValue('hashed');
    mockRepo.create.mockReturnValue({
      id: 'new-id',
      nombre: 'New',
      email: 'new@test.com',
      password_hash: 'hashed',
    });
    mockRepo.save.mockResolvedValue({
      id: 'new-id',
      nombre: 'New',
      email: 'new@test.com',
    });

    const result = await service.register({
      nombre: 'New',
      email: 'new@test.com',
      password: 'Secret123',
      empresa_id: 'e1',
    } as any);

    expect(result).not.toHaveProperty('password_hash');
    expect(result).not.toHaveProperty('password');
  });
});
