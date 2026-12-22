import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proveedor } from './proveedor.entity';
import { CreateProveedorDto, UpdateProveedorDto } from './dto/create-proveedor.dto';

@Injectable()
export class ProveedoresService {
  constructor(@InjectRepository(Proveedor) private readonly repo: Repository<Proveedor>) {}
  findAll(empresaId: string) { return this.repo.find({ where: { empresa_id: empresaId, activo: true }, order: { nombre: 'ASC' } }); }
  async findOne(id: string, empresaId: string) {
    const p = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!p) throw new NotFoundException('Proveedor no encontrado');
    return p;
  }
  create(dto: CreateProveedorDto) { return this.repo.save(this.repo.create(dto)); }
  async update(id: string, empresaId: string, dto: UpdateProveedorDto) {
    await this.findOne(id, empresaId); await this.repo.update(id, dto); return this.findOne(id, empresaId);
  }
  async remove(id: string, empresaId: string) { await this.findOne(id, empresaId); await this.repo.update(id, { activo: false }); return { deleted: true }; }
}
