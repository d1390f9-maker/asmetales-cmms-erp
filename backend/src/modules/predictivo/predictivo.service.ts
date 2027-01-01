import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicionPredictiva, AlertaPredictiva } from './predictivo.entity';
import { Activo } from '../activos/activo.entity';

@Injectable()
export class PredictivoService {
  constructor(
    @InjectRepository(MedicionPredictiva) private medicionRepo: Repository<MedicionPredictiva>,
    @InjectRepository(AlertaPredictiva) private alertaRepo: Repository<AlertaPredictiva>,
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
  ) {}

  // ─── Mediciones CRUD ──────────────────────────────────────────────

  async findMediciones(empresaId: string, activoId?: string, tipo?: string) {
    const qb = this.medicionRepo.createQueryBuilder('m')
      .leftJoinAndSelect('m.activo', 'a')
      .where('m.empresa_id = :eid', { eid: empresaId });
    if (activoId) qb.andWhere('m.activo_id = :aid', { aid: activoId });
    if (tipo) qb.andWhere('m.tipo = :tipo', { tipo });
    return qb.orderBy('m.fecha', 'DESC').limit(500).getMany();
  }

  async createMedicion(data: Partial<MedicionPredictiva>) {
    const med = this.medicionRepo.create(data);
    const saved = await this.medicionRepo.save(med);
    await this.evaluarAlerta(data.empresa_id!, data.activo_id!, data.tipo!, Number(data.valor));
    return saved;
  }

  async deleteMedicion(empresaId: string, id: string) {
    await this.medicionRepo.delete({ id, empresa_id: empresaId });
    return { deleted: true };
  }

  // ─── Análisis de tendencia (regresión lineal) ─────────────────────

  async analizarTendencia(empresaId: string, activoId: string, tipo: string) {
    const mediciones = await this.medicionRepo.find({
      where: { empresa_id: empresaId, activo_id: activoId, tipo },
      order: { fecha: 'ASC' },
    });

    if (mediciones.length < 3) {
      return { tendencia: 'insuficiente', datos: mediciones.length, prediccion: null };
    }

    const puntos = mediciones.map((m, i) => ({
      x: i,
      y: Number(m.valor),
      fecha: m.fecha,
      limite: m.limite_superior ? Number(m.limite_superior) : null,
    }));

    const n = puntos.length;
    const sumX = puntos.reduce((s, p) => s + p.x, 0);
    const sumY = puntos.reduce((s, p) => s + p.y, 0);
    const sumXY = puntos.reduce((s, p) => s + p.x * p.y, 0);
    const sumX2 = puntos.reduce((s, p) => s + p.x * p.x, 0);

    const pendiente = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const intercepto = (sumY - pendiente * sumX) / n;

    const ultimoLimite = puntos.find(p => p.limite !== null)?.limite;
    let diasParaLimite: number | null = null;

    if (ultimoLimite && pendiente > 0) {
      const ultimoValor = puntos[n - 1].y;
      const puntosRestantes = (ultimoLimite - ultimoValor) / pendiente;
      const diasPromEntreM = n > 1
        ? (new Date(puntos[n - 1].fecha).getTime() - new Date(puntos[0].fecha).getTime()) / (n - 1) / 86400000
        : 30;
      diasParaLimite = Math.max(0, Math.round(puntosRestantes * diasPromEntreM));
    }

    const tendenciaDir = pendiente > 0.01 ? 'creciente' : pendiente < -0.01 ? 'decreciente' : 'estable';

    return {
      tendencia: tendenciaDir,
      pendiente: Math.round(pendiente * 10000) / 10000,
      intercepto: Math.round(intercepto * 100) / 100,
      datos: n,
      ultimo_valor: puntos[n - 1].y,
      limite: ultimoLimite,
      dias_estimados_limite: diasParaLimite,
      serie: puntos.map(p => ({
        fecha: p.fecha,
        valor: p.y,
        tendencia: Math.round((pendiente * p.x + intercepto) * 100) / 100,
      })),
    };
  }

  // ─── Dashboard predictivo ────────────────────────────────────────

  async getDashboard(empresaId: string) {
    const alertasActivas = await this.alertaRepo.find({
      where: { empresa_id: empresaId, estado: 'activa' },
      relations: ['activo'],
      order: { created_at: 'DESC' },
    });

    const tiposMedicion = await this.medicionRepo
      .createQueryBuilder('m')
      .select('m.tipo', 'tipo')
      .addSelect('COUNT(*)', 'total')
      .addSelect('COUNT(DISTINCT m.activo_id)', 'activos')
      .where('m.empresa_id = :eid', { eid: empresaId })
      .groupBy('m.tipo')
      .getRawMany();

    const ultimasMediciones = await this.medicionRepo
      .createQueryBuilder('m')
      .leftJoinAndSelect('m.activo', 'a')
      .where('m.empresa_id = :eid', { eid: empresaId })
      .orderBy('m.fecha', 'DESC')
      .limit(20)
      .getMany();

    return {
      alertas_activas: alertasActivas.length,
      alertas: alertasActivas,
      tipos_medicion: tiposMedicion.map(t => ({ tipo: t.tipo, total: parseInt(t.total), activos: parseInt(t.activos) })),
      ultimas_mediciones: ultimasMediciones,
    };
  }

  // ─── Alertas ──────────────────────────────────────────────────────

  async findAlertas(empresaId: string, estado?: string) {
    const where: any = { empresa_id: empresaId };
    if (estado) where.estado = estado;
    return this.alertaRepo.find({ where, relations: ['activo'], order: { created_at: 'DESC' } });
  }

  async resolverAlerta(empresaId: string, id: string) {
    await this.alertaRepo.update({ id, empresa_id: empresaId }, { estado: 'resuelta' });
    return this.alertaRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  private async evaluarAlerta(empresaId: string, activoId: string, tipo: string, valor: number) {
    const ultimaMedicion = await this.medicionRepo.findOne({
      where: { empresa_id: empresaId, activo_id: activoId, tipo },
      order: { fecha: 'DESC' },
    });

    if (!ultimaMedicion?.limite_superior) return;

    const limite = Number(ultimaMedicion.limite_superior);
    if (valor >= limite * 0.9) {
      const porcentaje = Math.round((valor / limite) * 100);
      const severidad = valor >= limite ? 'critica' : 'alta';
      const tendencia = await this.analizarTendencia(empresaId, activoId, tipo);

      const alerta = this.alertaRepo.create({
        empresa_id: empresaId,
        activo_id: activoId,
        tipo_alerta: tipo,
        severidad,
        valor_actual: valor,
        valor_limite: limite,
        dias_estimados_falla: tendencia.dias_estimados_limite ?? undefined,
        mensaje: `${tipo}: valor ${valor} alcanzó ${porcentaje}% del límite (${limite}). ${tendencia.dias_estimados_limite !== null ? `Estimado: ${tendencia.dias_estimados_limite} días para alcanzar límite.` : ''}`,
      });
      await this.alertaRepo.save(alerta);
    }
  }
}
