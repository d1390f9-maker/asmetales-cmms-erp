import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { RegistroFalla } from '../fallas/falla.entity';

@Injectable()
export class ForecastingService {
  constructor(
    @InjectRepository(OrdenTrabajo) private otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(RegistroFalla) private fallaRepo: Repository<RegistroFalla>,
  ) {}

  async forecastCostos(empresaId: string, mesesHistorico: number = 12, mesesFuturo: number = 6) {
    const desde = new Date();
    desde.setMonth(desde.getMonth() - mesesHistorico);

    const historico = await this.otRepo
      .createQueryBuilder('ot')
      .select("TO_CHAR(ot.created_at, 'YYYY-MM')", 'mes')
      .addSelect('SUM(ot.costo_mano_obra + ot.costo_repuestos + ot.costo_externo)', 'costo_total')
      .addSelect('COUNT(*)', 'num_ots')
      .where('ot.empresa_id = :eid', { eid: empresaId })
      .andWhere('ot.created_at >= :desde', { desde })
      .groupBy("TO_CHAR(ot.created_at, 'YYYY-MM')")
      .orderBy('mes', 'ASC')
      .getRawMany();

    const costos = historico.map(h => Number(h.costo_total || 0));
    const ots = historico.map(h => parseInt(h.num_ots));

    const proyeccionCostos = this.exponentialSmoothing(costos, mesesFuturo, 0.3);
    const proyeccionOTs = this.exponentialSmoothing(ots, mesesFuturo, 0.3);

    const ultimoMes = historico.length > 0
      ? new Date(historico[historico.length - 1].mes + '-01')
      : new Date();

    const forecast = [];
    for (let i = 1; i <= mesesFuturo; i++) {
      const fecha = new Date(ultimoMes);
      fecha.setMonth(fecha.getMonth() + i);
      forecast.push({
        mes: fecha.toISOString().slice(0, 7),
        costo_estimado: Math.round(proyeccionCostos[i - 1]),
        ots_estimadas: Math.round(proyeccionOTs[i - 1]),
        tipo: 'proyección',
      });
    }

    return {
      historico: historico.map(h => ({
        mes: h.mes,
        costo_total: Math.round(Number(h.costo_total || 0)),
        num_ots: parseInt(h.num_ots),
        tipo: 'real',
      })),
      forecast,
      resumen: {
        costo_promedio_mensual: costos.length ? Math.round(costos.reduce((a, b) => a + b, 0) / costos.length) : 0,
        costo_proyectado_total: Math.round(proyeccionCostos.reduce((a, b) => a + b, 0)),
        tendencia: costos.length >= 2 ? (costos[costos.length - 1] > costos[0] ? 'creciente' : 'decreciente') : 'estable',
      },
    };
  }

  async forecastFallas(empresaId: string, mesesHistorico: number = 12, mesesFuturo: number = 6) {
    const desde = new Date();
    desde.setMonth(desde.getMonth() - mesesHistorico);

    const historico = await this.fallaRepo
      .createQueryBuilder('f')
      .select("TO_CHAR(f.fecha, 'YYYY-MM')", 'mes')
      .addSelect('COUNT(*)', 'total')
      .addSelect('SUM(f.tiempo_parada_horas)', 'horas_parada')
      .where('f.empresa_id = :eid', { eid: empresaId })
      .andWhere('f.fecha >= :desde', { desde })
      .groupBy("TO_CHAR(f.fecha, 'YYYY-MM')")
      .orderBy('mes', 'ASC')
      .getRawMany();

    const fallas = historico.map(h => parseInt(h.total));
    const horasP = historico.map(h => Number(h.horas_parada || 0));

    const proyeccionFallas = this.exponentialSmoothing(fallas, mesesFuturo, 0.3);
    const proyeccionHoras = this.exponentialSmoothing(horasP, mesesFuturo, 0.3);

    const ultimoMes = historico.length > 0
      ? new Date(historico[historico.length - 1].mes + '-01')
      : new Date();

    const forecast = [];
    for (let i = 1; i <= mesesFuturo; i++) {
      const fecha = new Date(ultimoMes);
      fecha.setMonth(fecha.getMonth() + i);
      forecast.push({
        mes: fecha.toISOString().slice(0, 7),
        fallas_estimadas: Math.round(proyeccionFallas[i - 1]),
        horas_parada_estimadas: Math.round(proyeccionHoras[i - 1] * 100) / 100,
        tipo: 'proyección',
      });
    }

    return {
      historico: historico.map(h => ({
        mes: h.mes,
        fallas: parseInt(h.total),
        horas_parada: Math.round(Number(h.horas_parada || 0) * 100) / 100,
        tipo: 'real',
      })),
      forecast,
    };
  }

  private exponentialSmoothing(data: number[], steps: number, alpha: number): number[] {
    if (data.length === 0) return Array(steps).fill(0);
    if (data.length === 1) return Array(steps).fill(data[0]);

    let smoothed = data[0];
    for (let i = 1; i < data.length; i++) {
      smoothed = alpha * data[i] + (1 - alpha) * smoothed;
    }

    const trend = data.length >= 2
      ? (data[data.length - 1] - data[0]) / (data.length - 1)
      : 0;

    return Array.from({ length: steps }, (_, i) => Math.max(0, smoothed + trend * (i + 1)));
  }
}
