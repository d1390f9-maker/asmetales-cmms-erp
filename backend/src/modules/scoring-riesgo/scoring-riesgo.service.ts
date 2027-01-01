import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';

export interface ScoreResult {
  activo_id: string;
  codigo: string;
  nombre: string;
  categoria: string;
  score_salud: number;
  nivel_riesgo: 'critico' | 'alto' | 'medio' | 'bajo';
  factores: {
    edad: number;
    frecuencia_fallas: number;
    severidad_fallas: number;
    carga_operativa: number;
    cumplimiento_pm: number;
  };
  recomendacion: string;
}

@Injectable()
export class ScoringRiesgoService {
  constructor(
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
    @InjectRepository(OrdenTrabajo) private otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(RegistroFalla) private fallaRepo: Repository<RegistroFalla>,
  ) {}

  async calcularScoreActivo(empresaId: string, activoId: string): Promise<ScoreResult> {
    const activo = await this.activoRepo.findOne({ where: { id: activoId, empresa_id: empresaId } });
    if (!activo) throw new Error('Activo no encontrado');

    const hace12m = new Date();
    hace12m.setMonth(hace12m.getMonth() - 12);

    const [fallas, otsCorrectivas, otsPreventivas] = await Promise.all([
      this.fallaRepo.find({ where: { empresa_id: empresaId, activo_id: activoId } }),
      this.otRepo.createQueryBuilder('ot')
        .where('ot.empresa_id = :eid', { eid: empresaId })
        .andWhere('ot.activo_id = :aid', { aid: activoId })
        .andWhere('ot.tipo = :tipo', { tipo: 'correctivo' })
        .andWhere('ot.created_at >= :desde', { desde: hace12m })
        .getCount(),
      this.otRepo.createQueryBuilder('ot')
        .where('ot.empresa_id = :eid', { eid: empresaId })
        .andWhere('ot.activo_id = :aid', { aid: activoId })
        .andWhere('ot.tipo = :tipo', { tipo: 'preventivo' })
        .andWhere('ot.created_at >= :desde', { desde: hace12m })
        .getCount(),
    ]);

    const fallasRecientes = fallas.filter(f => new Date(f.fecha) >= hace12m);

    // Factor 1: Edad (0-100, mayor = peor)
    const edadMeses = activo.fecha_instalacion
      ? Math.floor((Date.now() - new Date(activo.fecha_instalacion).getTime()) / (30 * 24 * 60 * 60 * 1000))
      : 60;
    const vidaUtilMeses = activo.vida_util_horas ? activo.vida_util_horas / 720 : 120;
    const factorEdad = Math.min(100, Math.round((edadMeses / vidaUtilMeses) * 100));

    // Factor 2: Frecuencia de fallas (0-100)
    const factorFrecuencia = Math.min(100, fallasRecientes.length * 15);

    // Factor 3: Severidad promedio (0-100)
    const sevMap: Record<string, number> = { baja: 20, media: 50, alta: 80, critica: 100 };
    const severidades = fallasRecientes.map(f => sevMap[f.severidad] || 50);
    const factorSeveridad = severidades.length ? Math.round(severidades.reduce((a, b) => a + b, 0) / severidades.length) : 0;

    // Factor 4: Carga operativa (horómetro vs vida útil)
    const factorCarga = activo.vida_util_horas && activo.horometro
      ? Math.min(100, Math.round((activo.horometro / activo.vida_util_horas) * 100))
      : 30;

    // Factor 5: Cumplimiento PM (invertido: más PM = menor riesgo)
    const totalOts = otsCorrectivas + otsPreventivas;
    const ratioPM = totalOts > 0 ? otsPreventivas / totalOts : 0.5;
    const factorPM = Math.round((1 - ratioPM) * 100);

    // Score ponderado (0-100: 0=perfecto, 100=crítico)
    const weights = { edad: 0.15, frecuencia: 0.30, severidad: 0.25, carga: 0.15, pm: 0.15 };
    const scoreRiesgo = Math.round(
      factorEdad * weights.edad +
      factorFrecuencia * weights.frecuencia +
      factorSeveridad * weights.severidad +
      factorCarga * weights.carga +
      factorPM * weights.pm
    );
    const scoreSalud = 100 - scoreRiesgo;

    let nivel: ScoreResult['nivel_riesgo'];
    let recomendacion: string;
    if (scoreSalud >= 80) {
      nivel = 'bajo'; recomendacion = 'Mantener plan preventivo actual';
    } else if (scoreSalud >= 60) {
      nivel = 'medio'; recomendacion = 'Revisar frecuencia de mantenimiento preventivo';
    } else if (scoreSalud >= 40) {
      nivel = 'alto'; recomendacion = 'Programar inspección detallada e incrementar preventivos';
    } else {
      nivel = 'critico'; recomendacion = 'Evaluar reemplazo o overhaul mayor urgente';
    }

    return {
      activo_id: activoId,
      codigo: activo.codigo,
      nombre: activo.nombre,
      categoria: activo.categoria || 'Sin categoría',
      score_salud: scoreSalud,
      nivel_riesgo: nivel,
      factores: {
        edad: factorEdad,
        frecuencia_fallas: factorFrecuencia,
        severidad_fallas: factorSeveridad,
        carga_operativa: factorCarga,
        cumplimiento_pm: factorPM,
      },
      recomendacion,
    };
  }

  async calcularScoreFlota(empresaId: string) {
    const activos = await this.activoRepo.find({
      where: { empresa_id: empresaId, activo: true },
      select: ['id'],
    });

    const scores = await Promise.all(
      activos.map(a => this.calcularScoreActivo(empresaId, a.id).catch(() => null)),
    );

    const valid = scores.filter(Boolean) as ScoreResult[];
    valid.sort((a, b) => a.score_salud - b.score_salud);

    const dist = { critico: 0, alto: 0, medio: 0, bajo: 0 };
    valid.forEach(s => dist[s.nivel_riesgo]++);

    const avgHealth = valid.length
      ? Math.round(valid.reduce((s, v) => s + v.score_salud, 0) / valid.length)
      : 100;

    return {
      total_activos: valid.length,
      score_salud_promedio: avgHealth,
      distribucion: dist,
      activos: valid,
    };
  }

  async getMatrizRiesgo(empresaId: string) {
    const { activos } = await this.calcularScoreFlota(empresaId);
    const matriz: { probabilidad: string; impacto: string; activos: { id: string; codigo: string; nombre: string }[] }[] = [];

    const probRanges = [
      { label: 'Muy Alta', min: 0, max: 20 },
      { label: 'Alta', min: 20, max: 40 },
      { label: 'Media', min: 40, max: 60 },
      { label: 'Baja', min: 60, max: 80 },
      { label: 'Muy Baja', min: 80, max: 101 },
    ];

    for (const prob of probRanges) {
      const enRango = activos.filter(a => a.score_salud >= prob.min && a.score_salud < prob.max);
      if (enRango.length > 0) {
        const impactoPromedio = enRango.reduce((s, a) => s + a.factores.severidad_fallas, 0) / enRango.length;
        const impacto = impactoPromedio >= 70 ? 'Crítico' : impactoPromedio >= 40 ? 'Significativo' : 'Menor';
        matriz.push({
          probabilidad: prob.label,
          impacto,
          activos: enRango.map(a => ({ id: a.activo_id, codigo: a.codigo, nombre: a.nombre })),
        });
      }
    }

    return matriz;
  }
}
