import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from '../usuarios/usuario.entity';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepo: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.usuarioRepo.findOne({
      where: { email: dto.email },
      relations: ['rol', 'empresa'],
    });
    if (!user || !user.activo) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
    const valid = await bcrypt.compare(dto.password, user.password_hash);
    if (!valid) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    user.ultimo_acceso = new Date();
    await this.usuarioRepo.save(user);

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      empresa_id: user.empresa_id,
      rol: user.rol?.nombre || null,
      rol_id: user.rol_id || null,
      es_super_admin: user.es_super_admin ?? false,
      cliente_id: user.cliente_id || null,
    };

    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        empresa_id: user.empresa_id,
        empresa_nombre: user.empresa?.razon_social,
        rol: user.rol?.nombre,
        permisos: user.rol?.permisos || [],
        es_super_admin: user.es_super_admin ?? false,
        cliente_id: user.cliente_id || null,
      },
    };
  }

  async register(dto: RegisterDto) {
    const existing = await this.usuarioRepo.findOne({ where: { email: dto.email } });
    if (existing) {
      throw new ConflictException('El email ya está registrado');
    }

    const hash = await bcrypt.hash(dto.password, 10);
    const user = this.usuarioRepo.create({
      nombre: dto.nombre,
      email: dto.email,
      password_hash: hash,
      empresa_id: dto.empresa_id,
      cargo: dto.cargo,
    });

    const saved = await this.usuarioRepo.save(user);
    return { id: saved.id, nombre: saved.nombre, email: saved.email };
  }
}
