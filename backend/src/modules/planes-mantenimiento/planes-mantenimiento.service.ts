import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual, DataSource } from 'typeorm';
import { PlanMantenimiento } from './plan-mantenimiento.entity';
import { Activo } from '../activos/activo.entity';
import { CreatePmDto, UpdatePmDto } from './dto/create-pm.dto';

@Injectable()
export class PlanesMantenimientoService {
  constructor(
    @InjectRepository(PlanMantenimiento) private readonly repo: Repository<PlanMantenimiento>,
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
    private readonly ds: DataSource,
  ) {}

  async findAll(empresaId: string, activoId?: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (activoId) where.activo_id = activoId;
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['activo'], order: { proxima_ejecucion: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const pm = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo'] });
    if (!pm) throw new NotFoundException('Plan no encontrado');
    return pm;
  }

  async create(dto: CreatePmDto) {
    if (dto.activo_id && !dto.cliente_id) {
      const activo = await this.activoRepo.findOne({ where: { id: dto.activo_id } });
      if (activo?.cliente_id) dto.cliente_id = activo.cliente_id;
    }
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
    const where: any = { empresa_id: empresaId, estado: 'activo', proxima_ejecucion: LessThanOrEqual(new Date()) };
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['activo'] });
  }

  async presupuesto(empresaId: string, meses: number = 12, clienteId?: string) {
    const where: any = { empresa_id: empresaId, estado: 'activo' };
    if (clienteId) where.cliente_id = clienteId;
    const planes = await this.repo.find({ where, relations: ['activo'] });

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

  async ejecutar(id: string, empresaId: string) {
    const plan = await this.findOne(id, empresaId);
    const otRepo = this.ds.getRepository('OrdenTrabajo');

    const count = await otRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `OT-${String(count + 1).padStart(5, '0')}`;

    const actividades = Array.isArray(plan.actividades)
      ? plan.actividades.map((a: any) => typeof a === 'string' ? a : a.descripcion || a.nombre || '').filter(Boolean).join('; ')
      : '';

    const ot = await otRepo.save(otRepo.create({
      empresa_id: empresaId,
      consecutivo,
      activo_id: plan.activo_id,
      tipo: 'preventivo',
      subtipo: plan.tipo || 'preventivo',
      prioridad: 'normal',
      descripcion: `PM: ${plan.nombre}${actividades ? ' — ' + actividades : ''}`,
      procedimiento: plan.procedimiento || null,
      estado: 'abierta',
      costo_estimado: plan.costo_estimado || 0,
    }));

    plan.ultima_ejecucion = new Date();
    let freqDays: number;
    switch (plan.frecuencia_unidad) {
      case 'semanas': freqDays = plan.frecuencia_valor * 7; break;
      case 'meses': freqDays = plan.frecuencia_valor * 30; break;
      default: freqDays = plan.frecuencia_valor;
    }
    plan.proxima_ejecucion = new Date(Date.now() + freqDays * 86400000);
    await this.repo.save(plan);

    return { ot_id: ot.id, consecutivo: ot.consecutivo, proxima_ejecucion: plan.proxima_ejecucion };
  }
}
