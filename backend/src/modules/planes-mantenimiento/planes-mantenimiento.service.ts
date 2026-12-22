import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { PlanMantenimiento } from './plan-mantenimiento.entity';
import { CreatePmDto, UpdatePmDto } from './dto/create-pm.dto';

@Injectable()
export class PlanesMantenimientoService {
  constructor(@InjectRepository(PlanMantenimiento) private readonly repo: Repository<PlanMantenimiento>) {}

  findAll(empresaId: string) {
    return this.repo.find({ where: { empresa_id: empresaId }, relations: ['activo'], order: { proxima_ejecucion: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const pm = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo'] });
    if (!pm) throw new NotFoundException('Plan no encontrado');
    return pm;
  }

  create(dto: CreatePmDto) {
    const plan = this.repo.create(dto);
    const hoy = new Date();
    if (dto.frecuencia_unidad === 'dias') {
      plan.proxima_ejecucion = new Date(hoy.getTime() + dto.frecuencia_valor * 86400000);
    }
    return this.repo.save(plan);
  }

  async update(id: string, empresaId: string, dto: UpdatePmDto) {
    await this.findOne(id, empresaId); await this.repo.update(id, dto); return this.findOne(id, empresaId);
  }

  vencidos(empresaId: string) {
    return this.repo.find({
      where: { empresa_id: empresaId, estado: 'activo', proxima_ejecucion: LessThanOrEqual(new Date()) },
      relations: ['activo'],
    });
  }
}
