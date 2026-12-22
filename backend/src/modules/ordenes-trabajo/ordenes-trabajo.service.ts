import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenTrabajo, OtRepuesto } from './orden-trabajo.entity';
import { CreateOtDto, UpdateOtDto, CreateOtRepuestoDto } from './dto/create-ot.dto';

@Injectable()
export class OrdenesTrabajoService {
  constructor(
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(OtRepuesto) private readonly repRepo: Repository<OtRepuesto>,
  ) {}

  findAll(empresaId: string) {
    return this.otRepo.find({ where: { empresa_id: empresaId }, relations: ['activo', 'cliente'], order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const ot = await this.otRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo', 'cliente'] });
    if (!ot) throw new NotFoundException('OT no encontrada');
    return ot;
  }

  async create(dto: CreateOtDto) {
    const count = await this.otRepo.count({ where: { empresa_id: dto.empresa_id } });
    const consecutivo = `OT-${String(count + 1).padStart(5, '0')}`;
    return this.otRepo.save(this.otRepo.create({ ...dto, consecutivo }));
  }

  async update(id: string, empresaId: string, dto: UpdateOtDto) {
    await this.findOne(id, empresaId); await this.otRepo.update(id, dto); return this.findOne(id, empresaId);
  }

  repuestos(otId: string, empresaId: string) {
    return this.repRepo.find({ where: { ot_id: otId, empresa_id: empresaId } });
  }

  addRepuesto(otId: string, dto: CreateOtRepuestoDto) {
    return this.repRepo.save(this.repRepo.create({ ...dto, ot_id: otId }));
  }
}
