import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistroFalla } from './falla.entity';
import { Activo } from '../activos/activo.entity';
import { CreateFallaDto } from './dto/create-falla.dto';

@Injectable()
export class FallasService {
  constructor(
    @InjectRepository(RegistroFalla) private readonly repo: Repository<RegistroFalla>,
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
  ) {}

  async findAll(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['activo'], order: { fecha: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const f = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo'] });
    if (!f) throw new NotFoundException('Registro de falla no encontrado');
    return f;
  }

  async create(dto: CreateFallaDto) {
    if (dto.activo_id && !(dto as any).cliente_id) {
      const activo = await this.activoRepo.findOne({ where: { id: dto.activo_id } });
      if (activo?.cliente_id) (dto as any).cliente_id = activo.cliente_id;
    }
    return this.repo.save(this.repo.create(dto));
  }

  porActivo(activoId: string, empresaId: string) {
    return this.repo.find({ where: { activo_id: activoId, empresa_id: empresaId }, order: { fecha: 'DESC' } });
  }
}
