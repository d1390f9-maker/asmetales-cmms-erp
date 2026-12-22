import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistroFalla } from './falla.entity';
import { CreateFallaDto } from './dto/create-falla.dto';

@Injectable()
export class FallasService {
  constructor(@InjectRepository(RegistroFalla) private readonly repo: Repository<RegistroFalla>) {}

  findAll(empresaId: string) {
    return this.repo.find({ where: { empresa_id: empresaId }, relations: ['activo'], order: { fecha: 'DESC' } });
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
