import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activo, LecturaMedidor } from './activo.entity';
import { CreateActivoDto, UpdateActivoDto } from './dto/create-activo.dto';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';

@Injectable()
export class ActivosService {
  constructor(
    @InjectRepository(Activo) private readonly repo: Repository<Activo>,
    @InjectRepository(LecturaMedidor) private readonly medidorRepo: Repository<LecturaMedidor>,
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(RegistroFalla) private readonly fallaRepo: Repository<RegistroFalla>,
  ) {}

  findAll(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId, activo: true };
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['cliente'], order: { codigo: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const a = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['cliente'] });
    if (!a) throw new NotFoundException('Activo no encontrado');
    return a;
  }

  create(dto: CreateActivoDto) { return this.repo.save(this.repo.create(dto)); }

  async update(id: string, empresaId: string, dto: UpdateActivoDto) {
    await this.findOne(id, empresaId); await this.repo.update(id, dto); return this.findOne(id, empresaId);
  }

  async metricas(id: string, empresaId: string) {
    await this.findOne(id, empresaId);
    const ots = await this.otRepo.find({ where: { activo_id: id, empresa_id: empresaId } });
    const fallas = await this.fallaRepo.find({ where: { activo_id: id, empresa_id: empresaId } });

    const completadas = ots.filter(o => o.estado === 'cerrada' && o.fecha_inicio && o.fecha_fin);
    const totalHorasRepair = completadas.reduce((s, o) => s + Number(o.horas_trabajo || 0), 0);
    const mttr = completadas.length > 0 ? totalHorasRepair / completadas.length : 0;

    const totalParadaHoras = fallas.reduce((s, f) => s + Number(f.tiempo_parada_horas || 0), 0);
    const totalOperacion = 8760 - totalParadaHoras;
    const mtbf = fallas.length > 0 ? totalOperacion / fallas.length : 8760;

    const disponibilidad = mtbf / (mtbf + mttr);

    return {
      total_ot: ots.length,
      total_fallas: fallas.length,
      mtbf: Math.round(mtbf * 100) / 100,
      mttr: Math.round(mttr * 100) / 100,
      disponibilidad: Math.round(disponibilidad * 10000) / 100,
      costo_total: ots.reduce((s, o) => s + Number(o.costo_mano_obra || 0) + Number(o.costo_repuestos || 0) + Number(o.costo_externo || 0), 0),
    };
  }

  registrarLectura(dto: { activo_id: string; tipo: string; valor: number; empresa_id: string }) {
    return this.medidorRepo.save(this.medidorRepo.create(dto));
  }

  lecturas(activoId: string, empresaId: string) {
    return this.medidorRepo.find({ where: { activo_id: activoId, empresa_id: empresaId }, order: { fecha: 'DESC' }, take: 50 });
  }
}
