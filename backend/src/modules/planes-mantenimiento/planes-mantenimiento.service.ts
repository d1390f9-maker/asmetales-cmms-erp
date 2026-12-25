import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { PlanMantenimiento } from './plan-mantenimiento.entity';
import { CreatePmDto, UpdatePmDto } from './dto/create-pm.dto';

@Injectable()
export class PlanesMantenimientoService {
  constructor(@InjectRepository(PlanMantenimiento) private readonly repo: Repository<PlanMantenimiento>) {}

  async findAll(empresaId: string, activoId?: string, clienteId?: string) {
    const qb = this.repo.createQueryBuilder('pm')
      .leftJoinAndSelect('pm.activo', 'activo')
      .where('pm.empresa_id = :eid', { eid: empresaId });
    if (activoId) qb.andWhere('pm.activo_id = :aid', { aid: activoId });
    if (clienteId) qb.andWhere('activo.cliente_id = :cid', { cid: clienteId });
    qb.orderBy('pm.proxima_ejecucion', 'ASC');
    return qb.getMany();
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

  async vencidos(empresaId: string, clienteId?: string) {
    const qb = this.repo.createQueryBuilder('pm')
      .leftJoinAndSelect('pm.activo', 'activo')
      .where('pm.empresa_id = :eid', { eid: empresaId })
      .andWhere('pm.estado = :estado', { estado: 'activo' })
      .andWhere('pm.proxima_ejecucion <= :now', { now: new Date() });
    if (clienteId) qb.andWhere('activo.cliente_id = :cid', { cid: clienteId });
    return qb.getMany();
  }

  async presupuesto(empresaId: string, meses: number = 12, clienteId?: string) {
    const qb = this.repo.createQueryBuilder('pm')
      .leftJoinAndSelect('pm.activo', 'activo')
      .where('pm.empresa_id = :eid', { eid: empresaId })
      .andWhere('pm.estado = :estado', { estado: 'activo' });
    if (clienteId) qb.andWhere('activo.cliente_id = :cid', { cid: clienteId });
    const planes = await qb.getMany();

    const hoy = new Date();
    const fin = new Date(hoy);
    fin.setMonth(fin.getMonth() + meses);

    const proyeccion: { mes: string; total: number; detalle: { plan_id: string; plan_nombre: string; activo_nombre: string; costo: number }[] }[] = [];
    for (let m = 0; m < meses; m++) {
      const mesDate = new Date(hoy.getFullYear(), hoy.getMonth() + m, 1);
      const mesStr = `${mesDate.getFullYear()}-${String(mesDate.getMonth() + 1).padStart(2, '0')}`;
      proyeccion.push({ mes: mesStr, total: 0, detalle: [] });
    }

    for (const plan of planes) {
      if (!plan.costo_estimado || !plan.frecuencia_valor) continue;
      let freq_days: number;
      switch (plan.frecuencia_unidad) {
        case 'semanas': freq_days = plan.frecuencia_valor * 7; break;
        case 'meses': freq_days = plan.frecuencia_valor * 30; break;
        default: freq_days = plan.frecuencia_valor;
      }

      let next = plan.proxima_ejecucion ? new Date(plan.proxima_ejecucion) : new Date();
      while (next <= fin) {
        if (next >= hoy) {
          const idx = (next.getFullYear() - hoy.getFullYear()) * 12 + next.getMonth() - hoy.getMonth();
          if (idx >= 0 && idx < meses) {
            const costo = Number(plan.costo_estimado);
            proyeccion[idx].total += costo;
            proyeccion[idx].detalle.push({
              plan_id: plan.id,
              plan_nombre: plan.nombre,
              activo_nombre: plan.activo?.nombre || '-',
              costo,
            });
          }
        }
        next = new Date(next.getTime() + freq_days * 86400000);
      }
    }

    const totalAnual = proyeccion.reduce((s, m) => s + m.total, 0);
    return { periodo_meses: meses, total_proyectado: Math.round(totalAnual), proyeccion_mensual: proyeccion };
  }
}
