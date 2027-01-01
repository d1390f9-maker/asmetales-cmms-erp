import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AnalisisAMEF, ModoFallaAMEF } from './confiabilidad.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { Activo } from '../activos/activo.entity';

@Injectable()
export class ConfiabilidadService {
  constructor(
    @InjectRepository(AnalisisAMEF) private amefRepo: Repository<AnalisisAMEF>,
    @InjectRepository(ModoFallaAMEF) private modoRepo: Repository<ModoFallaAMEF>,
    @InjectRepository(OrdenTrabajo) private otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(RegistroFalla) private fallaRepo: Repository<RegistroFalla>,
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
  ) {}

  // ─── MTBF / MTTR / Disponibilidad ────────────────────────────────

  async getIndicadoresActivo(empresaId: string, activoId: string, meses: number = 12) {
    const desde = new Date();
    desde.setMonth(desde.getMonth() - meses);

    const fallas = await this.fallaRepo.find({
      where: { empresa_id: empresaId, activo_id: activoId },
      order: { fecha: 'ASC' },
    });

    const fallasEnRango = fallas.filter(f => new Date(f.fecha) >= desde);

    const otsCorrectivas = await this.otRepo
      .createQueryBuilder('ot')
      .where('ot.empresa_id = :eid', { eid: empresaId })
      .andWhere('ot.activo_id = :aid', { aid: activoId })
      .andWhere('ot.tipo = :tipo', { tipo: 'correctivo' })
      .andWhere('ot.fecha_inicio >= :desde', { desde })
      .andWhere('ot.estado IN (:...estados)', { estados: ['completada', 'cerrada'] })
      .getMany();

    const totalHorasReparacion = otsCorrectivas.reduce((s, ot) => s + Number(ot.horas_trabajo || 0), 0);
    const numFallas = fallasEnRango.length || 1;
    const numReparaciones = otsCorrectivas.length || 1;
    const totalHorasParada = fallasEnRango.reduce((s, f) => s + Number(f.tiempo_parada_horas || 0), 0);

    const horasPeriodo = meses * 30 * 24;
    const horasOperacion = horasPeriodo - totalHorasParada;

    const mtbf = horasOperacion / numFallas;
    const mttr = totalHorasReparacion / numReparaciones;
    const disponibilidad = mtbf / (mtbf + mttr) * 100;
    const tasaFallas = 1 / mtbf;

    return {
      activo_id: activoId,
      periodo_meses: meses,
      num_fallas: fallasEnRango.length,
      num_reparaciones: otsCorrectivas.length,
      horas_operacion: Math.round(horasOperacion),
      horas_reparacion: Math.round(totalHorasReparacion * 100) / 100,
      horas_parada: Math.round(totalHorasParada * 100) / 100,
      mtbf: Math.round(mtbf * 100) / 100,
      mttr: Math.round(mttr * 100) / 100,
      disponibilidad: Math.round(disponibilidad * 100) / 100,
      tasa_fallas: Math.round(tasaFallas * 10000) / 10000,
    };
  }

  async getIndicadoresFlota(empresaId: string, meses: number = 12) {
    const activos = await this.activoRepo.find({
      where: { empresa_id: empresaId, activo: true },
      select: ['id', 'codigo', 'nombre', 'categoria', 'ubicacion'],
    });

    const resultados = await Promise.all(
      activos.map(async (a) => {
        const ind = await this.getIndicadoresActivo(empresaId, a.id, meses);
        return { ...ind, codigo: a.codigo, nombre: a.nombre, categoria: a.categoria, ubicacion: a.ubicacion };
      }),
    );

    const conFallas = resultados.filter(r => r.num_fallas > 0);
    const totalMtbf = conFallas.reduce((s, r) => s + r.mtbf, 0);
    const totalMttr = conFallas.reduce((s, r) => s + r.mttr, 0);
    const totalDisp = conFallas.reduce((s, r) => s + r.disponibilidad, 0);

    return {
      total_activos: activos.length,
      activos_con_fallas: conFallas.length,
      mtbf_promedio: conFallas.length ? Math.round(totalMtbf / conFallas.length * 100) / 100 : 0,
      mttr_promedio: conFallas.length ? Math.round(totalMttr / conFallas.length * 100) / 100 : 0,
      disponibilidad_promedio: conFallas.length ? Math.round(totalDisp / conFallas.length * 100) / 100 : 100,
      detalle: resultados,
    };
  }

  async getTendenciaFallas(empresaId: string, activoId: string, meses: number = 12) {
    const desde = new Date();
    desde.setMonth(desde.getMonth() - meses);

    const result = await this.fallaRepo
      .createQueryBuilder('f')
      .select("TO_CHAR(f.fecha, 'YYYY-MM')", 'mes')
      .addSelect('COUNT(*)', 'total')
      .addSelect("SUM(f.tiempo_parada_horas)", 'horas_parada')
      .where('f.empresa_id = :eid', { eid: empresaId })
      .andWhere('f.activo_id = :aid', { aid: activoId })
      .andWhere('f.fecha >= :desde', { desde })
      .groupBy("TO_CHAR(f.fecha, 'YYYY-MM')")
      .orderBy('mes', 'ASC')
      .getRawMany();

    return result.map(r => ({
      mes: r.mes,
      fallas: parseInt(r.total),
      horas_parada: Math.round(Number(r.horas_parada || 0) * 100) / 100,
    }));
  }

  async getDistribucionModosFalla(empresaId: string, activoId?: string) {
    const qb = this.fallaRepo
      .createQueryBuilder('f')
      .select('COALESCE(f.modo_falla, \'Sin clasificar\')', 'modo')
      .addSelect('COUNT(*)', 'total')
      .where('f.empresa_id = :eid', { eid: empresaId });

    if (activoId) {
      qb.andWhere('f.activo_id = :aid', { aid: activoId });
    }

    const result = await qb
      .groupBy('modo')
      .orderBy('total', 'DESC')
      .getRawMany();

    return result.map(r => ({ modo: r.modo, total: parseInt(r.total) }));
  }

  async getTopActivosCriticos(empresaId: string, limit: number = 10) {
    const result = await this.fallaRepo
      .createQueryBuilder('f')
      .innerJoin('f.activo', 'a')
      .select('a.id', 'activo_id')
      .addSelect('a.codigo', 'codigo')
      .addSelect('a.nombre', 'nombre')
      .addSelect('COUNT(*)', 'total_fallas')
      .addSelect('SUM(f.tiempo_parada_horas)', 'horas_parada')
      .where('f.empresa_id = :eid', { eid: empresaId })
      .groupBy('a.id')
      .addGroupBy('a.codigo')
      .addGroupBy('a.nombre')
      .orderBy('total_fallas', 'DESC')
      .limit(limit)
      .getRawMany();

    return result.map(r => ({
      activo_id: r.activo_id,
      codigo: r.codigo,
      nombre: r.nombre,
      total_fallas: parseInt(r.total_fallas),
      horas_parada: Math.round(Number(r.horas_parada || 0) * 100) / 100,
    }));
  }

  // ─── AMEF CRUD ────────────────────────────────────────────────────

  async findAllAmef(empresaId: string) {
    return this.amefRepo.find({
      where: { empresa_id: empresaId },
      relations: ['activo'],
      order: { created_at: 'DESC' },
    });
  }

  async findOneAmef(empresaId: string, id: string) {
    return this.amefRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo'] });
  }

  async createAmef(data: Partial<AnalisisAMEF>) {
    const amef = this.amefRepo.create(data);
    return this.amefRepo.save(amef);
  }

  async updateAmef(empresaId: string, id: string, data: Partial<AnalisisAMEF>) {
    await this.amefRepo.update({ id, empresa_id: empresaId }, data);
    return this.findOneAmef(empresaId, id);
  }

  async deleteAmef(empresaId: string, id: string) {
    await this.amefRepo.delete({ id, empresa_id: empresaId });
    return { deleted: true };
  }

  // ─── Modos de Falla AMEF ─────────────────────────────────────────

  async findModosByAmef(empresaId: string, analisisId: string) {
    return this.modoRepo.find({
      where: { empresa_id: empresaId, analisis_id: analisisId },
      order: { rpn: 'DESC' },
    });
  }

  async createModo(data: Partial<ModoFallaAMEF>) {
    data.rpn = (data.severidad || 5) * (data.ocurrencia || 5) * (data.deteccion || 5);
    if (data.severidad_post && data.ocurrencia_post && data.deteccion_post) {
      data.rpn_post = data.severidad_post * data.ocurrencia_post * data.deteccion_post;
    }
    const modo = this.modoRepo.create(data);
    return this.modoRepo.save(modo);
  }

  async updateModo(empresaId: string, id: string, data: Partial<ModoFallaAMEF>) {
    if (data.severidad !== undefined || data.ocurrencia !== undefined || data.deteccion !== undefined) {
      const existing = await this.modoRepo.findOne({ where: { id, empresa_id: empresaId } });
      if (existing) {
        const s = data.severidad ?? existing.severidad;
        const o = data.ocurrencia ?? existing.ocurrencia;
        const d = data.deteccion ?? existing.deteccion;
        data.rpn = s * o * d;
      }
    }
    if (data.severidad_post !== undefined || data.ocurrencia_post !== undefined || data.deteccion_post !== undefined) {
      const existing = await this.modoRepo.findOne({ where: { id, empresa_id: empresaId } });
      if (existing) {
        const sp = data.severidad_post ?? existing.severidad_post;
        const op = data.ocurrencia_post ?? existing.ocurrencia_post;
        const dp = data.deteccion_post ?? existing.deteccion_post;
        if (sp && op && dp) data.rpn_post = sp * op * dp;
      }
    }
    await this.modoRepo.update({ id, empresa_id: empresaId }, data);
    return this.modoRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async deleteModo(empresaId: string, id: string) {
    await this.modoRepo.delete({ id, empresa_id: empresaId });
    return { deleted: true };
  }

  async getResumenAmef(empresaId: string, analisisId: string) {
    const modos = await this.findModosByAmef(empresaId, analisisId);
    const total = modos.length;
    const rpnPromedio = total ? Math.round(modos.reduce((s, m) => s + m.rpn, 0) / total) : 0;
    const criticos = modos.filter(m => m.rpn >= 200).length;
    const altos = modos.filter(m => m.rpn >= 100 && m.rpn < 200).length;
    const medios = modos.filter(m => m.rpn >= 40 && m.rpn < 100).length;
    const bajos = modos.filter(m => m.rpn < 40).length;

    const accionesRequeridas = modos.filter(m => m.rpn >= 100);
    const accionesCompletadas = accionesRequeridas.filter(m => m.estado_accion === 'completada').length;

    return {
      total_modos: total,
      rpn_promedio: rpnPromedio,
      rpn_max: total ? Math.max(...modos.map(m => m.rpn)) : 0,
      distribucion: { criticos, altos, medios, bajos },
      acciones_requeridas: accionesRequeridas.length,
      acciones_completadas: accionesCompletadas,
      top_5_criticos: modos.slice(0, 5).map(m => ({
        id: m.id,
        componente: m.componente,
        modo_falla: m.modo_falla,
        rpn: m.rpn,
        rpn_post: m.rpn_post,
      })),
    };
  }
}
