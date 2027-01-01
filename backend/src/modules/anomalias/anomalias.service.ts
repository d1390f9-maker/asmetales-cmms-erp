import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MedicionPredictiva } from '../predictivo/predictivo.entity';
import { Activo, LecturaMedidor } from '../activos/activo.entity';

export interface Anomalia {
  activo_id: string;
  codigo: string;
  nombre: string;
  tipo: string;
  parametro: string;
  valor: number;
  media: number;
  desviacion: number;
  z_score: number;
  fecha: Date;
  severidad: 'baja' | 'media' | 'alta' | 'critica';
}

@Injectable()
export class AnomaliasService {
  constructor(
    @InjectRepository(MedicionPredictiva) private medicionRepo: Repository<MedicionPredictiva>,
    @InjectRepository(LecturaMedidor) private lecturaRepo: Repository<LecturaMedidor>,
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
  ) {}

  async detectarAnomalias(empresaId: string, umbralZ: number = 2.0): Promise<Anomalia[]> {
    const mediciones = await this.medicionRepo.find({
      where: { empresa_id: empresaId },
      relations: ['activo'],
      order: { fecha: 'DESC' },
      take: 2000,
    });

    const groups: Record<string, typeof mediciones> = {};
    for (const m of mediciones) {
      const key = `${m.activo_id}:${m.tipo}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(m);
    }

    const anomalias: Anomalia[] = [];

    for (const [key, datos] of Object.entries(groups)) {
      if (datos.length < 5) continue;

      const valores = datos.map(d => Number(d.valor));
      const media = valores.reduce((a, b) => a + b, 0) / valores.length;
      const varianza = valores.reduce((s, v) => s + (v - media) ** 2, 0) / valores.length;
      const desviacion = Math.sqrt(varianza);

      if (desviacion === 0) continue;

      for (const m of datos) {
        const z = Math.abs((Number(m.valor) - media) / desviacion);
        if (z >= umbralZ) {
          let severidad: Anomalia['severidad'];
          if (z >= 4) severidad = 'critica';
          else if (z >= 3) severidad = 'alta';
          else if (z >= 2.5) severidad = 'media';
          else severidad = 'baja';

          anomalias.push({
            activo_id: m.activo_id,
            codigo: m.activo?.codigo || '',
            nombre: m.activo?.nombre || '',
            tipo: m.tipo,
            parametro: m.parametro || m.tipo,
            valor: Number(m.valor),
            media: Math.round(media * 100) / 100,
            desviacion: Math.round(desviacion * 100) / 100,
            z_score: Math.round(z * 100) / 100,
            fecha: m.fecha,
            severidad,
          });
        }
      }
    }

    anomalias.sort((a, b) => b.z_score - a.z_score);
    return anomalias;
  }

  async detectarAnomaliasLecturas(empresaId: string, umbralZ: number = 2.0) {
    const lecturas = await this.lecturaRepo.find({
      where: { empresa_id: empresaId },
      relations: ['activo'],
      order: { fecha: 'DESC' },
      take: 2000,
    });

    const groups: Record<string, typeof lecturas> = {};
    for (const l of lecturas) {
      const key = `${l.activo_id}:${l.tipo}`;
      if (!groups[key]) groups[key] = [];
      groups[key].push(l);
    }

    const anomalias: Anomalia[] = [];

    for (const [, datos] of Object.entries(groups)) {
      if (datos.length < 5) continue;

      const valores = datos.map(d => Number(d.valor));
      const diffs = [];
      for (let i = 1; i < valores.length; i++) {
        diffs.push(Math.abs(valores[i] - valores[i - 1]));
      }
      if (diffs.length < 3) continue;

      const media = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      const varianza = diffs.reduce((s, v) => s + (v - media) ** 2, 0) / diffs.length;
      const desviacion = Math.sqrt(varianza);

      if (desviacion === 0) continue;

      for (let i = 0; i < diffs.length; i++) {
        const z = Math.abs((diffs[i] - media) / desviacion);
        if (z >= umbralZ) {
          const m = datos[i + 1];
          let severidad: Anomalia['severidad'];
          if (z >= 4) severidad = 'critica';
          else if (z >= 3) severidad = 'alta';
          else severidad = 'media';

          anomalias.push({
            activo_id: m.activo_id,
            codigo: m.activo?.codigo || '',
            nombre: m.activo?.nombre || '',
            tipo: m.tipo,
            parametro: `Δ${m.tipo}`,
            valor: diffs[i],
            media: Math.round(media * 100) / 100,
            desviacion: Math.round(desviacion * 100) / 100,
            z_score: Math.round(z * 100) / 100,
            fecha: m.fecha,
            severidad,
          });
        }
      }
    }

    anomalias.sort((a, b) => b.z_score - a.z_score);
    return anomalias;
  }

  async getResumen(empresaId: string) {
    const [anomMediciones, anomLecturas] = await Promise.all([
      this.detectarAnomalias(empresaId),
      this.detectarAnomaliasLecturas(empresaId),
    ]);

    const todas = [...anomMediciones, ...anomLecturas];
    const dist = { critica: 0, alta: 0, media: 0, baja: 0 };
    todas.forEach(a => dist[a.severidad]++);

    return {
      total_anomalias: todas.length,
      por_mediciones: anomMediciones.length,
      por_lecturas: anomLecturas.length,
      distribucion: dist,
      top_10: todas.slice(0, 10),
    };
  }
}
