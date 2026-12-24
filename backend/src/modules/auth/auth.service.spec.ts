import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { Usuario } from '../usuarios/usuario.entity';

jest.mock('bcrypt');

describe('AuthService', () => {
  let service: AuthService;
  const mockRepo = { findOne: jest.fn(), save: jest.fn(), create: jest.fn() };
  const mockJwt = { sign: jest.fn().mockReturnValue('mock-token') };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(Usuario), useValue: mockRepo },
        { provide: JwtService, useValue: mockJwt },
      ],
    }).compile();
    service = module.get(AuthService);
    jest.clearAllMocks();
  });

  describe('login', () => {
    const mockUser = {
      id: 'u1', email: 'test@test.com', nombre: 'Test', password_hash: 'hashed',
      activo: true, empresa_id: 'e1', es_super_admin: false,
      rol: { nombre: 'admin', permisos: ['ver'] }, empresa: { razon_social: 'Test SAS' },
    };

    it('returns token and user data for valid credentials', async () => {
      mockRepo.findOne.mockResolvedValue({ ...mockUser });
      mockRepo.save.mockResolvedValue(mockUser);
      (bcrypt.compare as jest.Mock).mockResolvedValue(true);

      const result = await service.login({ email: 'test@test.com', password: 'pass' });

      expect(result.access_token).toBe('mock-token');
      expect(result.usuario.email).toBe('test@test.com');
      expect(result.usuario.rol).toBe('admin');
      expect(mockJwt.sign).toHaveBeenCalledWith(expect.objectContaining({ sub: 'u1', empresa_id: 'e1' }));
    });

    it('throws UnauthorizedException when user not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.login({ email: 'no@test.com', password: 'pass' })).rejects.toThrow(UnauthorizedException);
    });

    it('throws UnauthorizedException when password is wrong', async () => {
      mockRepo.findOne.mockResolvedValue({ ...mockUser });
      (bcrypt.compare as jest.Mock).mockResolvedValue(false);
      await expect(service.login({ email: 'test@test.com', password: 'wrong' })).rejects.toThrow(UnauthorizedException);
    });

    it('throws UnauthorizedException when user is inactive', async () => {
      mockRepo.findOne.mockResolvedValue({ ...mockUser, activo: false });
      await expect(service.login({ email: 'test@test.com', password: 'pass' })).rejects.toThrow(UnauthorizedException);
    });
  });
});
