import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { OrdenServicio } from '../ordenes-servicio/ordenes-servicio.entity';
import { RegistroFalla } from '../fallas/falla.entity';

const BACKHUS_SUBSISTEMAS = [
  'Rotor hidráulico',
  'Orugas/Cadenas',
  'Sistema de enfriamiento',
  'Sistema de irrigación',
  'Cabina operador',
  'Sistema eléctrico',
  'Motor principal',
  'Transmisión',
  'Barredoras de paso',
];

@Injectable()
export class ApmBachhusService {
  constructor(
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
    @InjectRepository(OrdenTrabajo) private otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(OrdenServicio) private osRepo: Repository<OrdenServicio>,
    @InjectRepository(RegistroFalla) private fallaRepo: Repository<RegistroFalla>,
  ) {}

  async getFlotaBachhus(empresaId: string) {
    const activos = await this.activoRepo
      .createQueryBuilder('a')
      .where('a.empresa_id = :eid', { eid: empresaId })
      .andWhere('a.activo = true')
      .andWhere("(LOWER(a.marca) LIKE '%backhus%' OR LOWER(a.nombre) LIKE '%backhus%' OR LOWER(a.modelo) LIKE '%backhus%' OR LOWER(a.categoria) LIKE '%backhus%' OR LOWER(a.tipo) LIKE '%volteador%')")
      .getMany();

    const detalle = await Promise.all(activos.map(async (a) => {
      const [ots, fallas, os] = await Promise.all([
        this.otRepo.count({ where: { empresa_id: empresaId, activo_id: a.id } }),
        this.fallaRepo.count({ where: { empresa_id: empresaId, activo_id: a.id } }),
        this.osRepo.count({ where: { empresa_id: empresaId } }),
      ]);

      return {
        id: a.id,
        codigo: a.codigo,
        nombre: a.nombre,
        modelo: a.modelo,
        serie: a.serie,
        estado: a.estado,
        horometro: a.horometro,
        vida_util_horas: a.vida_util_horas,
        porcentaje_vida: a.vida_util_horas ? Math.round((a.horometro / a.vida_util_horas) * 100) : null,
        ubicacion: a.ubicacion,
        total_ots: ots,
        total_fallas: fallas,
        total_os: os,
      };
    }));

    return {
      total_equipos: activos.length,
      por_estado: this.groupBy(detalle, 'estado'),
      equipos: detalle,
      subsistemas: BACKHUS_SUBSISTEMAS,
    };
  }

  async getPerfilEquipo(empresaId: string, activoId: string) {
    const activo = await this.activoRepo.findOne({ where: { id: activoId, empresa_id: empresaId } });
    if (!activo) throw new Error('Equipo no encontrado');

    const hace12m = new Date();
    hace12m.setMonth(hace12m.getMonth() - 12);

    const [fallas, otsRecientes, costoTotal] = await Promise.all([
      this.fallaRepo.find({
        where: { empresa_id: empresaId, activo_id: activoId },
        order: { fecha: 'DESC' },
        take: 50,
      }),
      this.otRepo.find({
        where: { empresa_id: empresaId, activo_id: activoId },
        order: { created_at: 'DESC' },
        take: 20,
      }),
      this.otRepo.createQueryBuilder('ot')
        .select('SUM(ot.costo_mano_obra + ot.costo_repuestos + ot.costo_externo)', 'total')
        .where('ot.empresa_id = :eid', { eid: empresaId })
        .andWhere('ot.activo_id = :aid', { aid: activoId })
        .getRawOne(),
    ]);

    const fallasPorSubsistema: Record<string, number> = {};
    fallas.forEach(f => {
      const comp = f.componente || 'Sin clasificar';
      fallasPorSubsistema[comp] = (fallasPorSubsistema[comp] || 0) + 1;
    });

    const fallasRecientes = fallas.filter(f => new Date(f.fecha) >= hace12m);
    const horasParada12m = fallasRecientes.reduce((s, f) => s + Number(f.tiempo_parada_horas || 0), 0);

    return {
      equipo: {
        id: activo.id,
        codigo: activo.codigo,
        nombre: activo.nombre,
        modelo: activo.modelo,
        serie: activo.serie,
        marca: activo.marca,
        estado: activo.estado,
        horometro: activo.horometro,
        vida_util_horas: activo.vida_util_horas,
        fecha_instalacion: activo.fecha_instalacion,
        valor_adquisicion: activo.valor_adquisicion,
        especificaciones: activo.especificaciones,
      },
      resumen_12m: {
        fallas: fallasRecientes.length,
        horas_parada: Math.round(horasParada12m * 100) / 100,
        ots: otsRecientes.filter(ot => new Date(ot.created_at) >= hace12m).length,
        costo_total: Math.round(Number(costoTotal?.total || 0)),
      },
      fallas_por_subsistema: Object.entries(fallasPorSubsistema)
        .map(([subsistema, count]) => ({ subsistema, count }))
        .sort((a, b) => b.count - a.count),
      ultimas_fallas: fallas.slice(0, 10).map(f => ({
        id: f.id,
        fecha: f.fecha,
        descripcion: f.descripcion,
        componente: f.componente,
        modo_falla: f.modo_falla,
        severidad: f.severidad,
        tiempo_parada_horas: f.tiempo_parada_horas,
      })),
      ultimas_ots: otsRecientes.slice(0, 10).map(ot => ({
        id: ot.id,
        consecutivo: ot.consecutivo,
        tipo: ot.tipo,
        estado: ot.estado,
        descripcion: ot.descripcion,
        horas_trabajo: ot.horas_trabajo,
        fecha_inicio: ot.fecha_inicio,
        fecha_fin: ot.fecha_fin,
      })),
    };
  }

  async getComparativaFlota(empresaId: string) {
    const flota = await this.getFlotaBachhus(empresaId);
    if (flota.equipos.length === 0) return { comparativa: [] };

    const comparativa = await Promise.all(flota.equipos.map(async (e) => {
      const costoResult = await this.otRepo
        .createQueryBuilder('ot')
        .select('SUM(ot.costo_mano_obra + ot.costo_repuestos + ot.costo_externo)', 'total')
        .where('ot.empresa_id = :eid', { eid: empresaId })
        .andWhere('ot.activo_id = :aid', { aid: e.id })
        .getRawOne();

      return {
        codigo: e.codigo,
        nombre: e.nombre,
        modelo: e.modelo,
        horometro: e.horometro,
        fallas: e.total_fallas,
        ots: e.total_ots,
        costo_total: Math.round(Number(costoResult?.total || 0)),
        costo_por_hora: e.horometro > 0 ? Math.round(Number(costoResult?.total || 0) / e.horometro) : 0,
      };
    }));

    comparativa.sort((a, b) => b.costo_por_hora - a.costo_por_hora);
    return { comparativa };
  }

  private groupBy(items: any[], key: string): Record<string, number> {
    const result: Record<string, number> = {};
    items.forEach(item => {
      const v = item[key] || 'desconocido';
      result[v] = (result[v] || 0) + 1;
    });
    return result;
  }
}
