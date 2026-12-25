import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistroFalla } from './falla.entity';
import { CreateFallaDto } from './dto/create-falla.dto';

@Injectable()
export class FallasService {
  constructor(@InjectRepository(RegistroFalla) private readonly repo: Repository<RegistroFalla>) {}

  async findAll(empresaId: string, clienteId?: string) {
    if (!clienteId) {
      return this.repo.find({ where: { empresa_id: empresaId }, relations: ['activo'], order: { fecha: 'DESC' } });
    }
    return this.repo.createQueryBuilder('f')
      .leftJoinAndSelect('f.activo', 'a')
      .where('f.empresa_id = :eid', { eid: empresaId })
      .andWhere('a.cliente_id = :cid', { cid: clienteId })
      .orderBy('f.fecha', 'DESC')
      .getMany();
  }

  async findOne(id: string, empresaId: string) {
    const f = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo'] });
    if (!f) throw new NotFoundException('Registro de falla no encontrado');
    return f;
  }

  create(dto: CreateFallaDto) { return this.repo.save(this.repo.create(dto)); }

  porActivo(activoId: string, empresaId: string) {
    return this.repo.find({ where: { activo_id: activoId, empresa_id: empresaId }, order: { fecha: 'DESC' } });
  }
}
