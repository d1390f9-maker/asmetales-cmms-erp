import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from './cliente.entity';
import { CreateClienteDto, UpdateClienteDto } from './dto/create-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(@InjectRepository(Cliente) private readonly repo: Repository<Cliente>) {}

  findAll(empresaId: string) {
    return this.repo.find({ where: { empresa_id: empresaId, activo: true }, order: { nombre: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const c = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!c) throw new NotFoundException('Cliente no encontrado');
    return c;
  }

  create(dto: CreateClienteDto) { return this.repo.save(this.repo.create(dto)); }

  async update(id: string, empresaId: string, dto: UpdateClienteDto) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, { activo: false });
    return { deleted: true };
  }
}
