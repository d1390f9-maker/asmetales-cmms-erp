import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from './usuario.entity';
import { CreateUsuarioDto, UpdateUsuarioDto } from './dto/create-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly repo: Repository<Usuario>,
  ) {}

  findAll(empresaId: string) {
    return this.repo.find({
      where: { empresa_id: empresaId },
      relations: ['rol'],
      order: { nombre: 'ASC' },
    });
  }

  async findOne(id: string, empresaId: string) {
    const u = await this.repo.findOne({
      where: { id, empresa_id: empresaId },
      relations: ['rol'],
    });
    if (!u) throw new NotFoundException('Usuario no encontrado');
    return u;
  }

  async create(dto: CreateUsuarioDto) {
    const hash = await bcrypt.hash(dto.password, 10);
    const user = this.repo.create({
      ...dto,
      password_hash: hash,
    });
    return this.repo.save(user);
  }

  async update(id: string, empresaId: string, dto: UpdateUsuarioDto) {
    await this.findOne(id, empresaId);
    const data: any = { ...dto };
    if (dto.password) {
      data.password_hash = await bcrypt.hash(dto.password, 10);
      delete data.password;
    }
    await this.repo.update(id, data);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, { activo: false });
    return { deleted: true };
  }

  async toggleActive(id: string, empresaId: string) {
    const user = await this.findOne(id, empresaId);
    await this.repo.update(id, { activo: !user.activo });
    return this.findOne(id, empresaId);
  }

  async toggleSuperAdmin(id: string) {
    const user = await this.repo.findOne({ where: { id }, relations: ['rol'] });
    if (!user) throw new NotFoundException('Usuario no encontrado');
    await this.repo.update(id, { es_super_admin: !user.es_super_admin });
    return this.repo.findOne({ where: { id }, relations: ['rol'] });
  }

  async resetPassword(id: string, empresaId: string, newPassword: string) {
    await this.findOne(id, empresaId);
    const hash = await bcrypt.hash(newPassword, 10);
    await this.repo.update(id, { password_hash: hash });
    return { message: 'Contraseña actualizada' };
  }
}
