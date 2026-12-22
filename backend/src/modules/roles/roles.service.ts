import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Rol } from './rol.entity';
import { CreateRolDto, UpdateRolDto } from './dto/create-rol.dto';

@Injectable()
export class RolesService {
  constructor(@InjectRepository(Rol) private readonly repo: Repository<Rol>) {}

  findAll(empresaId: string) {
    return this.repo.find({ where: { empresa_id: empresaId }, order: { nombre: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const r = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!r) throw new NotFoundException('Rol no encontrado');
    return r;
  }

  create(dto: CreateRolDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: string, empresaId: string, dto: UpdateRolDto) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    await this.findOne(id, empresaId);
    await this.repo.delete(id);
    return { deleted: true };
  }
}
