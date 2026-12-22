import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proyecto, TareaProyecto } from './proyectos.entity';

@Injectable()
export class ProyectosService {
  constructor(
    @InjectRepository(Proyecto) private proyectoRepo: Repository<Proyecto>,
    @InjectRepository(TareaProyecto) private tareaRepo: Repository<TareaProyecto>,
  ) {}

  findAll(empresaId: string) {
    return this.proyectoRepo.find({ where: { empresa_id: empresaId }, order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const p = await this.proyectoRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!p) throw new NotFoundException('Proyecto no encontrado');
    return p;
  }

  async findOneDetalle(id: string, empresaId: string) {
    const proyecto = await this.findOne(id, empresaId);
    const tareas = await this.tareaRepo.find({ where: { proyecto_id: id, empresa_id: empresaId }, order: { orden: 'ASC' } });
    return { ...proyecto, tareas };
  }

  create(empresaId: string, dto: any) {
    const p = this.proyectoRepo.create({ ...dto, empresa_id: empresaId });
    return this.proyectoRepo.save(p);
  }

  async update(id: string, empresaId: string, dto: Partial<any>) {
    await this.findOne(id, empresaId);
    await this.proyectoRepo.update({ id, empresa_id: empresaId }, dto);
    return this.findOne(id, empresaId);
  }

  async updateAvance(id: string, empresaId: string, avance: number) {
    await this.findOne(id, empresaId);
    await this.proyectoRepo.update({ id }, { avance });
    if (avance >= 100) {
      await this.proyectoRepo.update({ id }, { estado: 'completado', fecha_fin_real: new Date().toISOString().slice(0, 10) });
    }
    return this.findOne(id, empresaId);
  }

  async createTarea(proyectoId: string, empresaId: string, dto: any) {
    await this.findOne(proyectoId, empresaId);
    const t = this.tareaRepo.create({ ...dto, empresa_id: empresaId, proyecto_id: proyectoId });
    const saved = await this.tareaRepo.save(t);
    await this.recalcularAvance(proyectoId, empresaId);
    return saved;
  }

  async updateTarea(tareaId: string, empresaId: string, dto: Partial<any>) {
    const t = await this.tareaRepo.findOne({ where: { id: tareaId, empresa_id: empresaId } });
    if (!t) throw new NotFoundException('Tarea no encontrada');
    await this.tareaRepo.update({ id: tareaId }, dto);
    await this.recalcularAvance(t.proyecto_id, empresaId);
    return this.tareaRepo.findOne({ where: { id: tareaId } });
  }

  async deleteTarea(tareaId: string, empresaId: string) {
    const t = await this.tareaRepo.findOne({ where: { id: tareaId, empresa_id: empresaId } });
    if (!t) throw new NotFoundException('Tarea no encontrada');
    await this.tareaRepo.delete({ id: tareaId });
    await this.recalcularAvance(t.proyecto_id, empresaId);
    return { message: 'Tarea eliminada' };
  }

  private async recalcularAvance(proyectoId: string, empresaId: string) {
    const tareas = await this.tareaRepo.find({ where: { proyecto_id: proyectoId, empresa_id: empresaId } });
    if (!tareas.length) return;
    const promedio = tareas.reduce((s, t) => s + Number(t.avance), 0) / tareas.length;
    await this.proyectoRepo.update({ id: proyectoId }, { avance: Math.round(promedio * 100) / 100 });
  }

  async resumen(empresaId: string) {
    const proyectos = await this.proyectoRepo.find({ where: { empresa_id: empresaId } });
    const totalPresupuesto = proyectos.reduce((s, p) => s + Number(p.presupuesto), 0);
    const totalCostoReal = proyectos.reduce((s, p) => s + Number(p.costo_real), 0);
    const porEstado = proyectos.reduce((acc, p) => { acc[p.estado] = (acc[p.estado] || 0) + 1; return acc; }, {} as Record<string, number>);
    return { total: proyectos.length, totalPresupuesto, totalCostoReal, porEstado };
  }
}
