import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, LessThanOrEqual } from 'typeorm';
import * as ExcelJS from 'exceljs';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { PlanMantenimiento } from '../planes-mantenimiento/plan-mantenimiento.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Inventario } from '../inventario/inventario.entity';
import { Factura } from '../facturacion/facturacion.entity';
import { CuentaBancaria } from '../tesoreria/tesoreria.entity';

@Injectable()
export class DashboardService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(PlanMantenimiento) private readonly pmRepo: Repository<PlanMantenimiento>,
    @InjectRepository(RegistroFalla) private readonly fallaRepo: Repository<RegistroFalla>,
    @InjectRepository(Cliente) private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(Inventario) private readonly invRepo: Repository<Inventario>,
    @InjectRepository(Factura) private readonly facturaRepo: Repository<Factura>,
    @InjectRepository(CuentaBancaria) private readonly cuentaBancariaRepo: Repository<CuentaBancaria>,
  ) {}

  async getKpis(empresaId: string, clienteId?: string) {
    const activoWhere: any = { empresa_id: empresaId, activo: true };
    if (clienteId) activoWhere.cliente_id = clienteId;

    const otWhere: any = { empresa_id: empresaId };
    if (clienteId) otWhere.cliente_id = clienteId;

    const otAbiertaWhere: any = { empresa_id: empresaId, estado: 'abierta' };
    if (clienteId) otAbiertaWhere.cliente_id = clienteId;

    const [totalActivos, totalOt, otAbiertas] = await Promise.all([
      this.activoRepo.count({ where: activoWhere }),
      this.otRepo.count({ where: otWhere }),
      this.otRepo.count({ where: otAbiertaWhere }),
    ]);

    let totalPm: number;
    let pmVencidos: number;
    if (clienteId) {
      totalPm = await this.pmRepo.createQueryBuilder('pm')
        .innerJoin('pm.activo', 'a')
        .where('pm.empresa_id = :eid', { eid: empresaId })
        .andWhere('pm.estado = :estado', { estado: 'activo' })
        .andWhere('a.cliente_id = :cid', { cid: clienteId })
        .getCount();
      pmVencidos = await this.pmRepo.createQueryBuilder('pm')
        .innerJoin('pm.activo', 'a')
        .where('pm.empresa_id = :eid', { eid: empresaId })
        .andWhere('pm.estado = :estado', { estado: 'activo' })
        .andWhere('pm.proxima_ejecucion <= :now', { now: new Date() })
        .andWhere('a.cliente_id = :cid', { cid: clienteId })
        .getCount();
    } else {
      totalPm = await this.pmRepo.count({ where: { empresa_id: empresaId, estado: 'activo' } });
      pmVencidos = await this.pmRepo.count({ where: { empresa_id: empresaId, estado: 'activo', proxima_ejecucion: LessThanOrEqual(new Date()) } });
    }

    const totalFallas = clienteId ? 0 : await this.fallaRepo.count({ where: { empresa_id: empresaId } });
    const totalClientes = clienteId ? 1 : await this.clienteRepo.count({ where: { empresa_id: empresaId, activo: true } });

    const itemsBajoStock = clienteId ? 0 : await this.invRepo.createQueryBuilder('i')
      .where('i.empresa_id = :eid', { eid: empresaId })
      .andWhere('i.cantidad <= i.stock_minimo')
      .getCount();

    const otTipoQb = this.otRepo.createQueryBuilder('ot')
      .select('ot.tipo', 'tipo')
      .addSelect('COUNT(*)', 'total')
      .where('ot.empresa_id = :eid', { eid: empresaId });
    if (clienteId) otTipoQb.andWhere('ot.cliente_id = :cid', { cid: clienteId });
    const otPorTipo = await otTipoQb.groupBy('ot.tipo').getRawMany();

    const otEstadoQb = this.otRepo.createQueryBuilder('ot')
      .select('ot.estado', 'estado')
      .addSelect('COUNT(*)', 'total')
      .where('ot.empresa_id = :eid', { eid: empresaId });
    if (clienteId) otEstadoQb.andWhere('ot.cliente_id = :cid', { cid: clienteId });
    const otPorEstado = await otEstadoQb.groupBy('ot.estado').getRawMany();

    const factQb = this.facturaRepo.createQueryBuilder('f')
      .select([
        'COUNT(*) as total_facturas',
        'COALESCE(SUM(f.total), 0) as total_facturado',
        "COALESCE(SUM(CASE WHEN f.estado = 'emitida' THEN f.total ELSE 0 END), 0) as facturado_pendiente",
        "COALESCE(SUM(CASE WHEN f.estado = 'pagada' THEN f.total ELSE 0 END), 0) as facturado_pagado",
        'COUNT(CASE WHEN f.cufe IS NOT NULL THEN 1 END) as facturas_dian',
      ])
      .where('f.empresa_id = :eid', { eid: empresaId })
      .andWhere("f.estado != 'anulada'");
    if (clienteId) factQb.andWhere('f.cliente_id = :cid', { cid: clienteId });
    const facturacion = await factQb.getRawOne();

    const cartQb = this.facturaRepo.createQueryBuilder('f')
      .select([
        'COALESCE(SUM(f.saldo), 0) as saldo_cartera',
        'COUNT(CASE WHEN f.saldo > 0 AND f.fecha_vencimiento < CURRENT_DATE THEN 1 END) as facturas_vencidas',
        'COALESCE(SUM(CASE WHEN f.saldo > 0 AND f.fecha_vencimiento < CURRENT_DATE THEN f.saldo ELSE 0 END), 0) as cartera_vencida',
      ])
      .where('f.empresa_id = :eid', { eid: empresaId })
      .andWhere("f.estado != 'anulada'");
    if (clienteId) cartQb.andWhere('f.cliente_id = :cid', { cid: clienteId });
    const cartera = await cartQb.getRawOne();

    const tesoreriaData = clienteId ? [] : await this.cuentaBancariaRepo.find({
      where: { empresa_id: empresaId, activo: true },
    });
    const totalDisponible = tesoreriaData.reduce((s, c) => s + Number(c.saldo), 0);

    const otMesQb = this.otRepo.createQueryBuilder('ot')
      .select("TO_CHAR(ot.created_at, 'YYYY-MM')", 'mes')
      .addSelect('COUNT(*)', 'cantidad')
      .where('ot.empresa_id = :eid', { eid: empresaId })
      .andWhere('ot.created_at >= NOW() - INTERVAL \'12 months\'');
    if (clienteId) otMesQb.andWhere('ot.cliente_id = :cid', { cid: clienteId });
    const otPorMes = await otMesQb.groupBy('mes').orderBy('mes', 'ASC').getRawMany();

    const otEnProceso = clienteId
      ? await this.otRepo.count({ where: { empresa_id: empresaId, estado: 'en_proceso', cliente_id: clienteId } })
      : await this.otRepo.count({ where: { empresa_id: empresaId, estado: 'en_proceso' } });

    return {
      activos: { total: totalActivos },
      ordenes_trabajo: { total: totalOt, abiertas: otAbiertas, en_proceso: otEnProceso, por_tipo: otPorTipo, por_estado: otPorEstado },
      planes_mantenimiento: { total: totalPm, vencidos: pmVencidos },
      fallas: { total: totalFallas },
      clientes: { total: totalClientes },
      inventario: { items_bajo_stock: itemsBajoStock },
      ot_por_mes: otPorMes.map(r => ({ mes: r.mes, cantidad: Number(r.cantidad) })),
      erp: {
        facturacion: {
          total_facturas: Number(facturacion.total_facturas),
          total_facturado: Number(facturacion.total_facturado),
          facturado_pendiente: Number(facturacion.facturado_pendiente),
          facturado_pagado: Number(facturacion.facturado_pagado),
          facturas_dian: Number(facturacion.facturas_dian),
        },
        cartera: {
          saldo_cartera: Number(cartera.saldo_cartera),
          facturas_vencidas: Number(cartera.facturas_vencidas),
          cartera_vencida: Number(cartera.cartera_vencida),
        },
        tesoreria: {
          cuentas_activas: tesoreriaData.length,
          total_disponible: totalDisponible,
        },
      },
    };
  }

  async getRentabilidadClientes(empresaId: string) {
    const rows = await this.ds.query(`
      SELECT
        c.id,
        c.nombre,
        COALESCE(os.total_os, 0) as total_os,
        COALESCE(os.costo_total, 0) as costo_servicios,
        COALESCE(f.total_facturado, 0) as total_facturado,
        COALESCE(f.total_pagado, 0) as total_pagado,
        COALESCE(f.saldo_pendiente, 0) as saldo_pendiente
      FROM clientes c
      LEFT JOIN (
        SELECT cliente_id,
          COUNT(*) as total_os,
          SUM(costo_total) as costo_total
        FROM ordenes_servicio WHERE empresa_id = $1 GROUP BY cliente_id
      ) os ON os.cliente_id = c.id
      LEFT JOIN (
        SELECT cliente_id,
          SUM(total) as total_facturado,
          SUM(total - saldo) as total_pagado,
          SUM(saldo) as saldo_pendiente
        FROM facturas WHERE empresa_id = $1 AND tipo_documento = 'venta' GROUP BY cliente_id
      ) f ON f.cliente_id = c.id
      WHERE c.empresa_id = $1
      ORDER BY COALESCE(f.total_facturado, 0) DESC
    `, [empresaId]);

    return rows.map((r: any) => ({
      ...r,
      costo_servicios: Number(r.costo_servicios),
      total_facturado: Number(r.total_facturado),
      total_pagado: Number(r.total_pagado),
      saldo_pendiente: Number(r.saldo_pendiente),
      margen: Number(r.total_facturado) - Number(r.costo_servicios),
      margen_pct: Number(r.total_facturado) > 0
        ? Math.round(((Number(r.total_facturado) - Number(r.costo_servicios)) / Number(r.total_facturado)) * 100)
        : 0,
    }));
  }

  async exportRentabilidadExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getRentabilidadClientes(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Rentabilidad Clientes');

    ws.columns = [
      { header: 'Cliente', key: 'nombre', width: 30 },
      { header: 'OS', key: 'total_os', width: 8 },
      { header: 'Facturado', key: 'total_facturado', width: 18 },
      { header: 'Costo', key: 'costo_servicios', width: 18 },
      { header: 'Margen', key: 'margen', width: 18 },
      { header: 'Margen %', key: 'margen_pct', width: 10 },
      { header: 'Pagado', key: 'total_pagado', width: 18 },
      { header: 'Pendiente', key: 'saldo_pendiente', width: 18 },
    ];

    ws.getRow(1).font = { bold: true };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };
    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };

    for (const c of data) {
      ws.addRow(c);
    }

    ['total_facturado', 'costo_servicios', 'margen', 'total_pagado', 'saldo_pendiente'].forEach(k => {
      ws.getColumn(k).numFmt = '#,##0';
    });

    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async getIndicadoresSalud(empresaId: string) {
    const [dso, rotacion, utilizacion, cobranza, compras] = await Promise.all([
      this.ds.query(`
        SELECT
          COALESCE(AVG(
            CASE WHEN f.estado = 'pagada' THEN
              EXTRACT(DAY FROM (COALESCE(f.updated_at, f.fecha_vencimiento) - f.fecha))
            ELSE
              EXTRACT(DAY FROM (CURRENT_DATE - f.fecha))
            END
          ), 0) as dso,
          COUNT(*) FILTER (WHERE f.saldo > 0 AND f.fecha_vencimiento < CURRENT_DATE) as facturas_vencidas,
          COUNT(*) FILTER (WHERE f.saldo > 0) as facturas_pendientes
        FROM facturas f
        WHERE f.empresa_id = $1 AND f.tipo_documento = 'venta' AND f.estado != 'anulada'
          AND f.fecha >= CURRENT_DATE - INTERVAL '90 days'
      `, [empresaId]),

      this.ds.query(`
        SELECT
          COALESCE(SUM(CASE WHEN m.tipo = 'salida' THEN m.cantidad * m.costo_unitario ELSE 0 END), 0) as costo_ventas_90d,
          COALESCE((SELECT SUM(p.cantidad * p.costo_promedio) FROM productos p WHERE p.empresa_id = $1), 0) as inventario_actual
        FROM movimientos_inventario m
        WHERE m.empresa_id = $1 AND m.created_at >= CURRENT_DATE - INTERVAL '90 days'
      `, [empresaId]),

      this.ds.query(`
        SELECT
          COALESCE(SUM(os.horas_reales), 0) as horas_trabajadas,
          COUNT(DISTINCT os.responsable) FILTER (WHERE os.estado IN ('en_ejecucion', 'completada', 'facturada')) as tecnicos_activos,
          COUNT(*) FILTER (WHERE os.estado = 'completada' OR os.estado = 'facturada') as os_completadas,
          COUNT(*) as total_os
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.created_at >= CURRENT_DATE - INTERVAL '30 days'
      `, [empresaId]),

      this.ds.query(`
        SELECT
          COALESCE(SUM(CASE WHEN f.fecha >= CURRENT_DATE - INTERVAL '30 days' THEN f.total - f.saldo ELSE 0 END), 0) as recaudo_30d,
          COALESCE(SUM(CASE WHEN f.fecha >= CURRENT_DATE - INTERVAL '30 days' THEN f.total ELSE 0 END), 0) as facturado_30d
        FROM facturas f
        WHERE f.empresa_id = $1 AND f.tipo_documento = 'venta' AND f.estado != 'anulada'
      `, [empresaId]),

      this.ds.query(`
        SELECT
          COUNT(*) as ordenes_periodo,
          COALESCE(SUM(oc.total), 0) as total_compras_30d
        FROM ordenes_compra oc
        WHERE oc.empresa_id = $1 AND oc.created_at >= CURRENT_DATE - INTERVAL '30 days'
      `, [empresaId]),
    ]);

    const d = dso[0];
    const r = rotacion[0];
    const u = utilizacion[0];
    const c = cobranza[0];
    const p = compras[0];

    const inventarioActual = Number(r.inventario_actual);
    const costoVentas90d = Number(r.costo_ventas_90d);
    const rotacionInv = inventarioActual > 0 ? Math.round((costoVentas90d / inventarioActual) * 4 * 10) / 10 : 0;

    const facturado30d = Number(c.facturado_30d);
    const recaudo30d = Number(c.recaudo_30d);
    const efectividadCobranza = facturado30d > 0 ? Math.round((recaudo30d / facturado30d) * 100) : 0;

    const totalOs = Number(u.total_os);
    const osCompletadas = Number(u.os_completadas);
    const tasaCumplimiento = totalOs > 0 ? Math.round((osCompletadas / totalOs) * 100) : 0;

    return {
      dso: Math.round(Number(d.dso)),
      facturas_vencidas: Number(d.facturas_vencidas),
      facturas_pendientes: Number(d.facturas_pendientes),
      rotacion_inventario: rotacionInv,
      inventario_valorizado: inventarioActual,
      tecnicos_activos: Number(u.tecnicos_activos),
      horas_trabajadas_30d: Number(u.horas_trabajadas),
      tasa_cumplimiento_os: tasaCumplimiento,
      efectividad_cobranza: efectividadCobranza,
      recaudo_30d: recaudo30d,
      facturado_30d: facturado30d,
      total_compras_30d: Number(p.total_compras_30d),
      ordenes_compra_30d: Number(p.ordenes_periodo),
    };
  }

  async getFlujoCaja(empresaId: string) {
    const semanas = 12;
    const hoy = new Date();

    const [cxc, cxp, disponible, ingresoMensual] = await Promise.all([
      this.ds.query(`
        SELECT fecha_vencimiento, saldo FROM facturas
        WHERE empresa_id = $1 AND tipo_documento = 'venta' AND saldo > 0 AND estado != 'anulada'
        ORDER BY fecha_vencimiento
      `, [empresaId]),

      this.ds.query(`
        SELECT fecha_vencimiento, saldo FROM facturas
        WHERE empresa_id = $1 AND tipo_documento = 'compra' AND saldo > 0 AND estado != 'anulada'
        ORDER BY fecha_vencimiento
      `, [empresaId]),

      this.ds.query(`
        SELECT COALESCE(SUM(saldo), 0) as total
        FROM cuentas_bancarias WHERE empresa_id = $1 AND activo = true
      `, [empresaId]),

      this.ds.query(`
        SELECT
          COALESCE(AVG(ingreso_mensual), 0) as promedio
        FROM (
          SELECT DATE_TRUNC('month', fecha) as mes, SUM(total - saldo) as ingreso_mensual
          FROM facturas
          WHERE empresa_id = $1 AND tipo_documento = 'venta' AND estado != 'anulada'
            AND fecha >= CURRENT_DATE - INTERVAL '6 months'
          GROUP BY DATE_TRUNC('month', fecha)
        ) sub
      `, [empresaId]),
    ]);

    let saldoActual = Number(disponible[0]?.total || 0);
    const promedioSemanal = Number(ingresoMensual[0]?.promedio || 0) / 4.33;

    const proyeccion = [];
    for (let i = 0; i < semanas; i++) {
      const inicioSemana = new Date(hoy);
      inicioSemana.setDate(hoy.getDate() + i * 7);
      const finSemana = new Date(inicioSemana);
      finSemana.setDate(inicioSemana.getDate() + 6);

      const label = `S${i + 1}`;

      const entradas = cxc.reduce((s: number, f: any) => {
        const v = new Date(f.fecha_vencimiento);
        return v >= inicioSemana && v <= finSemana ? s + Number(f.saldo) : s;
      }, 0);

      const salidas = cxp.reduce((s: number, f: any) => {
        const v = new Date(f.fecha_vencimiento);
        return v >= inicioSemana && v <= finSemana ? s + Number(f.saldo) : s;
      }, 0);

      const entradasEst = entradas > 0 ? entradas : promedioSemanal * 0.8;
      saldoActual = saldoActual + entradasEst - salidas;

      proyeccion.push({
        semana: label,
        inicio: inicioSemana.toISOString().slice(0, 10),
        fin: finSemana.toISOString().slice(0, 10),
        entradas: Math.round(entradas),
        entradas_estimadas: Math.round(entradasEst),
        salidas: Math.round(salidas),
        saldo_proyectado: Math.round(saldoActual),
      });
    }

    return {
      saldo_actual: Math.round(Number(disponible[0]?.total || 0)),
      promedio_ingreso_mensual: Math.round(Number(ingresoMensual[0]?.promedio || 0)),
      proyeccion,
    };
  }

  async getActividadReciente(empresaId: string) {
    const [facturas, ots, os, compras, movimientos] = await Promise.all([
      this.ds.query(`
        SELECT id, consecutivo as titulo, 'factura' as tipo, estado, total as valor, created_at
        FROM facturas WHERE empresa_id = $1 ORDER BY created_at DESC LIMIT 5
      `, [empresaId]),
      this.ds.query(`
        SELECT id, consecutivo as titulo, 'orden_trabajo' as tipo, estado, NULL as valor, created_at
        FROM ordenes_trabajo WHERE empresa_id = $1 ORDER BY created_at DESC LIMIT 5
      `, [empresaId]),
      this.ds.query(`
        SELECT id, consecutivo as titulo, 'orden_servicio' as tipo, estado, costo_total as valor, created_at
        FROM ordenes_servicio WHERE empresa_id = $1 ORDER BY created_at DESC LIMIT 5
      `, [empresaId]),
      this.ds.query(`
        SELECT id, consecutivo as titulo, 'compra' as tipo, estado, total as valor, created_at
        FROM ordenes_compra WHERE empresa_id = $1 ORDER BY created_at DESC LIMIT 5
      `, [empresaId]),
      this.ds.query(`
        SELECT m.id, p.nombre as titulo, 'inventario' as tipo, m.tipo as estado, (m.cantidad * m.costo_unitario) as valor, m.created_at
        FROM movimientos_inventario m LEFT JOIN productos p ON p.id = m.producto_id
        WHERE m.empresa_id = $1 ORDER BY m.created_at DESC LIMIT 5
      `, [empresaId]),
    ]);

    const all = [...facturas, ...ots, ...os, ...compras, ...movimientos]
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
      .slice(0, 20);

    return all;
  }

  async buscarGlobal(empresaId: string, q: string) {
    if (!q || q.length < 2) return [];
    const term = `%${q}%`;
    const limit = 5;

    const [clientes, activos, facturas, ordenes, productos, os] = await Promise.all([
      this.ds.query(`SELECT id, nombre, documento, 'cliente' as _tipo, '/clientes' as _enlace FROM clientes WHERE empresa_id = $1 AND (nombre ILIKE $2 OR documento ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, nombre, codigo, 'activo' as _tipo, '/activos' as _enlace FROM activos_cmms WHERE empresa_id = $1 AND (nombre ILIKE $2 OR codigo ILIKE $2 OR serie ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, consecutivo as nombre, descripcion as codigo, 'factura' as _tipo, '/facturacion' as _enlace FROM facturas WHERE empresa_id = $1 AND (consecutivo ILIKE $2 OR descripcion ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, consecutivo as nombre, descripcion as codigo, 'orden_trabajo' as _tipo, '/ordenes-trabajo' as _enlace FROM ordenes_trabajo WHERE empresa_id = $1 AND (consecutivo ILIKE $2 OR descripcion ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, nombre, codigo, 'producto' as _tipo, '/inventario' as _enlace FROM productos WHERE empresa_id = $1 AND (nombre ILIKE $2 OR codigo ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, consecutivo as nombre, descripcion as codigo, 'orden_servicio' as _tipo, '/ordenes-servicio' as _enlace FROM ordenes_servicio WHERE empresa_id = $1 AND (consecutivo ILIKE $2 OR descripcion ILIKE $2 OR cliente_nombre ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
    ]);

    return [...clientes, ...activos, ...facturas, ...ordenes, ...productos, ...os];
  }

  async getCumplimientoPM(empresaId: string) {
    const hoy = new Date().toISOString().slice(0, 10);

    const [planes, otCompletadas] = await Promise.all([
      this.ds.query(`
        SELECT pm.id, pm.activo_id, pm.nombre, pm.tipo, pm.frecuencia_valor, pm.frecuencia_unidad,
          pm.ultima_ejecucion, pm.proxima_ejecucion, pm.estado, pm.costo_estimado,
          a.nombre as activo_nombre, a.codigo as activo_codigo,
          c.nombre as cliente_nombre
        FROM planes_mantenimiento pm
        LEFT JOIN activos_cmms a ON a.id = pm.activo_id
        LEFT JOIN clientes c ON c.id = pm.cliente_id
        WHERE pm.empresa_id = $1 AND pm.estado = 'activo'
        ORDER BY pm.proxima_ejecucion ASC NULLS LAST
      `, [empresaId]),

      this.ds.query(`
        SELECT ot.activo_id, COUNT(*) as total,
          MAX(ot.updated_at) as ultima_completada
        FROM ordenes_trabajo ot
        WHERE ot.empresa_id = $1 AND ot.estado = 'completada'
          AND ot.tipo IN ('preventivo', 'predictivo')
        GROUP BY ot.activo_id
      `, [empresaId]),
    ]);

    const otMap = new Map(otCompletadas.map((r: any) => [r.activo_id, r]));

    const detalle = planes.map((p: any) => {
      const ots: any = otMap.get(p.activo_id) || { total: 0, ultima_completada: null };
      const prox = p.proxima_ejecucion ? new Date(p.proxima_ejecucion) : null;
      const hoyDate = new Date(hoy);
      let status = 'sin_programar';
      let dias_restantes = null as number | null;
      if (prox) {
        dias_restantes = Math.round((prox.getTime() - hoyDate.getTime()) / 86400000);
        if (dias_restantes < 0) status = 'vencido';
        else if (dias_restantes <= 7) status = 'proximo';
        else status = 'al_dia';
      }
      return {
        id: p.id,
        nombre: p.nombre,
        tipo: p.tipo,
        activo: p.activo_nombre,
        activo_codigo: p.activo_codigo,
        cliente: p.cliente_nombre,
        frecuencia: `${p.frecuencia_valor} ${p.frecuencia_unidad}`,
        ultima_ejecucion: p.ultima_ejecucion,
        proxima_ejecucion: p.proxima_ejecucion,
        dias_restantes,
        status,
        ot_completadas: Number(ots.total),
        costo_estimado: Number(p.costo_estimado || 0),
      };
    });

    const vencidos = detalle.filter((d: any) => d.status === 'vencido').length;
    const proximos = detalle.filter((d: any) => d.status === 'proximo').length;
    const alDia = detalle.filter((d: any) => d.status === 'al_dia').length;
    const sinProgramar = detalle.filter((d: any) => d.status === 'sin_programar').length;
    const total = detalle.length;
    const cumplimiento = total > 0 ? Math.round(((alDia + proximos) / total) * 100) : 0;

    return {
      resumen: { total, vencidos, proximos, al_dia: alDia, sin_programar: sinProgramar, cumplimiento },
      detalle,
    };
  }

  async getCostoEquipos(empresaId: string) {
    const [equipos, costoOT, costoOS, costoRepuestos] = await Promise.all([
      this.ds.query(`
        SELECT id, nombre, codigo, serie, modelo, ubicacion
        FROM activos_cmms WHERE empresa_id = $1 ORDER BY nombre
      `, [empresaId]),

      this.ds.query(`
        SELECT ot.activo_id,
          COUNT(*) as cantidad_ot,
          COALESCE(SUM(ot.costo_mano_obra + ot.costo_repuestos + ot.costo_externo), 0) as costo_ot
        FROM ordenes_trabajo ot
        WHERE ot.empresa_id = $1 AND ot.activo_id IS NOT NULL
        GROUP BY ot.activo_id
      `, [empresaId]),

      this.ds.query(`
        SELECT os.activo_id,
          COUNT(*) as cantidad_os,
          COALESCE(SUM(os.costo_total), 0) as costo_os,
          COALESCE(SUM(os.horas_reales), 0) as horas_servicio
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.activo_id IS NOT NULL
        GROUP BY os.activo_id
      `, [empresaId]),

      this.ds.query(`
        SELECT ot.activo_id,
          COALESCE(SUM(ot.costo_repuestos), 0) as costo_repuestos
        FROM ordenes_trabajo ot
        WHERE ot.empresa_id = $1 AND ot.activo_id IS NOT NULL AND ot.costo_repuestos > 0
        GROUP BY ot.activo_id
      `, [empresaId]),
    ]);

    const otMap = new Map(costoOT.map((r: any) => [r.activo_id, r]));
    const osMap = new Map(costoOS.map((r: any) => [r.activo_id, r]));
    const repMap = new Map(costoRepuestos.map((r: any) => [r.activo_id, r]));

    const result = equipos.map((e: any) => {
      const ot: any = otMap.get(e.id) || { cantidad_ot: 0, costo_ot: 0 };
      const os: any = osMap.get(e.id) || { cantidad_os: 0, costo_os: 0, horas_servicio: 0 };
      const rep: any = repMap.get(e.id) || { costo_repuestos: 0 };
      const total = Number(ot.costo_ot) + Number(os.costo_os);
      return {
        id: e.id,
        nombre: e.nombre,
        codigo: e.codigo,
        serie: e.serie,
        modelo: e.modelo,
        ubicacion: e.ubicacion,
        cantidad_ot: Number(ot.cantidad_ot),
        costo_ot: Math.round(Number(ot.costo_ot)),
        cantidad_os: Number(os.cantidad_os),
        costo_os: Math.round(Number(os.costo_os)),
        horas_servicio: Number(os.horas_servicio),
        costo_repuestos: Math.round(Number(rep.costo_repuestos)),
        costo_total: Math.round(total),
      };
    });

    return {
      equipos: result.sort((a: any, b: any) => b.costo_total - a.costo_total),
      resumen: {
        total_equipos: equipos.length,
        costo_total_flota: result.reduce((s: number, e: any) => s + e.costo_total, 0),
        total_ot: result.reduce((s: number, e: any) => s + e.cantidad_ot, 0),
        total_os: result.reduce((s: number, e: any) => s + e.cantidad_os, 0),
        total_horas: result.reduce((s: number, e: any) => s + e.horas_servicio, 0),
      },
    };
  }

  async getProductividadTecnicos(empresaId: string) {
    const [horasPorTecnico, osPorTecnico, osPorMes] = await Promise.all([
      this.ds.query(`
        SELECT hs.tecnico_nombre,
          hs.tecnico_id,
          SUM(hs.horas) as total_horas,
          SUM(CASE WHEN hs.tipo_hora = 'normal' THEN hs.horas ELSE 0 END) as horas_normales,
          SUM(CASE WHEN hs.tipo_hora != 'normal' OR hs.tipo_hora IS NULL THEN hs.horas ELSE 0 END) as horas_extra,
          SUM(hs.horas * hs.valor_hora) as ingreso_generado,
          COUNT(DISTINCT hs.orden_servicio_id) as os_atendidas,
          COUNT(DISTINCT hs.fecha) as dias_trabajados
        FROM horas_servicio hs
        WHERE hs.empresa_id = $1
        GROUP BY hs.tecnico_nombre, hs.tecnico_id
        ORDER BY total_horas DESC
      `, [empresaId]),

      this.ds.query(`
        SELECT os.responsable as tecnico,
          COUNT(*) as total_os,
          SUM(CASE WHEN os.estado IN ('completada', 'facturada') THEN 1 ELSE 0 END) as os_completadas,
          AVG(os.horas_reales) as promedio_horas_os
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.responsable IS NOT NULL
        GROUP BY os.responsable
        ORDER BY total_os DESC
      `, [empresaId]),

      this.ds.query(`
        SELECT DATE_TRUNC('month', hs.fecha::date) as mes,
          SUM(hs.horas) as horas,
          COUNT(DISTINCT hs.tecnico_nombre) as tecnicos_activos
        FROM horas_servicio hs
        WHERE hs.empresa_id = $1 AND hs.fecha >= CURRENT_DATE - INTERVAL '6 months'
        GROUP BY DATE_TRUNC('month', hs.fecha::date)
        ORDER BY mes
      `, [empresaId]),
    ]);

    const osMap = new Map(osPorTecnico.map((r: any) => [r.tecnico, r]));

    const tecnicos = horasPorTecnico.map((t: any) => {
      const os: any = osMap.get(t.tecnico_nombre) || { total_os: 0, os_completadas: 0, promedio_horas_os: 0 };
      return {
        nombre: t.tecnico_nombre,
        tecnico_id: t.tecnico_id,
        total_horas: Number(t.total_horas),
        horas_normales: Number(t.horas_normales),
        horas_extra: Number(t.horas_extra),
        ingreso_generado: Math.round(Number(t.ingreso_generado)),
        os_atendidas: Number(t.os_atendidas),
        dias_trabajados: Number(t.dias_trabajados),
        total_os: Number(os.total_os),
        os_completadas: Number(os.os_completadas),
        promedio_horas_os: Math.round(Number(os.promedio_horas_os) * 10) / 10,
        productividad: Number(t.dias_trabajados) > 0
          ? Math.round((Number(t.total_horas) / Number(t.dias_trabajados)) * 10) / 10
          : 0,
      };
    });

    const tendencia = osPorMes.map((m: any) => ({
      mes: new Date(m.mes).toLocaleDateString('es-CO', { month: 'short', year: '2-digit' }),
      horas: Number(m.horas),
      tecnicos: Number(m.tecnicos_activos),
    }));

    return {
      tecnicos,
      tendencia,
      resumen: {
        total_tecnicos: tecnicos.length,
        total_horas: tecnicos.reduce((s: number, t: any) => s + t.total_horas, 0),
        total_ingreso: tecnicos.reduce((s: number, t: any) => s + t.ingreso_generado, 0),
        total_os: tecnicos.reduce((s: number, t: any) => s + t.os_atendidas, 0),
        promedio_horas_dia: tecnicos.length > 0
          ? Math.round((tecnicos.reduce((s: number, t: any) => s + t.productividad, 0) / tecnicos.length) * 10) / 10
          : 0,
      },
    };
  }

  async getHistorialRepuestos(empresaId: string) {
    const [porEquipo, porRepuesto, timeline] = await Promise.all([
      this.ds.query(`
        SELECT a.id as activo_id, a.nombre as activo_nombre, a.codigo as activo_codigo,
          COUNT(rs.id) as total_items,
          SUM(rs.cantidad * rs.costo_unitario) as costo_total,
          SUM(rs.cantidad) as cantidad_total
        FROM repuestos_servicio rs
        INNER JOIN ordenes_servicio os ON os.id = rs.orden_servicio_id
        INNER JOIN activos_cmms a ON a.id = os.activo_id
        WHERE rs.empresa_id = $1 AND os.activo_id IS NOT NULL
        GROUP BY a.id, a.nombre, a.codigo
        ORDER BY costo_total DESC
      `, [empresaId]),

      this.ds.query(`
        SELECT rs.descripcion,
          COALESCE(rs.producto_id, 'N/A') as producto_id,
          SUM(rs.cantidad) as cantidad_total,
          AVG(rs.costo_unitario) as costo_promedio,
          SUM(rs.cantidad * rs.costo_unitario) as costo_total,
          COUNT(DISTINCT rs.orden_servicio_id) as os_usada
        FROM repuestos_servicio rs
        WHERE rs.empresa_id = $1
        GROUP BY rs.descripcion, rs.producto_id
        ORDER BY costo_total DESC
        LIMIT 20
      `, [empresaId]),

      this.ds.query(`
        SELECT DATE_TRUNC('month', os.created_at) as mes,
          SUM(rs.cantidad * rs.costo_unitario) as costo,
          SUM(rs.cantidad) as cantidad
        FROM repuestos_servicio rs
        INNER JOIN ordenes_servicio os ON os.id = rs.orden_servicio_id
        WHERE rs.empresa_id = $1 AND os.created_at >= CURRENT_DATE - INTERVAL '12 months'
        GROUP BY DATE_TRUNC('month', os.created_at)
        ORDER BY mes
      `, [empresaId]),
    ]);

    return {
      por_equipo: porEquipo.map((e: any) => ({
        ...e,
        total_items: Number(e.total_items),
        costo_total: Math.round(Number(e.costo_total)),
        cantidad_total: Number(e.cantidad_total),
      })),
      top_repuestos: porRepuesto.map((r: any) => ({
        descripcion: r.descripcion,
        cantidad_total: Number(r.cantidad_total),
        costo_promedio: Math.round(Number(r.costo_promedio)),
        costo_total: Math.round(Number(r.costo_total)),
        os_usada: Number(r.os_usada),
      })),
      tendencia: timeline.map((t: any) => ({
        mes: new Date(t.mes).toLocaleDateString('es-CO', { month: 'short', year: '2-digit' }),
        costo: Math.round(Number(t.costo)),
        cantidad: Number(t.cantidad),
      })),
      resumen: {
        total_equipos: porEquipo.length,
        costo_total: porEquipo.reduce((s: number, e: any) => s + Math.round(Number(e.costo_total)), 0),
        total_items: porEquipo.reduce((s: number, e: any) => s + Number(e.total_items), 0),
        repuestos_distintos: porRepuesto.length,
      },
    };
  }

  async getPresupuestoMantenimiento(empresaId: string) {
    const [planes, costoHistorico] = await Promise.all([
      this.ds.query(`
        SELECT pm.id, pm.nombre, pm.tipo, pm.frecuencia_valor, pm.frecuencia_unidad,
          pm.proxima_ejecucion, pm.costo_estimado,
          a.nombre as activo_nombre, a.codigo as activo_codigo,
          c.nombre as cliente_nombre
        FROM planes_mantenimiento pm
        LEFT JOIN activos_cmms a ON a.id = pm.activo_id
        LEFT JOIN clientes c ON c.id = pm.cliente_id
        WHERE pm.empresa_id = $1 AND pm.estado = 'activo'
      `, [empresaId]),

      this.ds.query(`
        SELECT a.id as activo_id, a.nombre as activo_nombre,
          'correctivo' as tipo,
          AVG(ot.costo_mano_obra + ot.costo_repuestos + ot.costo_externo) as costo_promedio,
          COUNT(*) as cantidad_12m
        FROM ordenes_trabajo ot
        INNER JOIN activos_cmms a ON a.id = ot.activo_id
        WHERE ot.empresa_id = $1 AND ot.tipo = 'correctivo'
          AND ot.created_at >= CURRENT_DATE - INTERVAL '12 months'
        GROUP BY a.id, a.nombre
      `, [empresaId]),
    ]);

    const hoy = new Date();
    const meses: string[] = [];
    for (let i = 0; i < 12; i++) {
      const d = new Date(hoy.getFullYear(), hoy.getMonth() + i, 1);
      meses.push(d.toISOString().slice(0, 7));
    }

    const proyeccion = meses.map(mes => {
      let preventivo = 0;
      let correctivo = 0;
      const mesFin = new Date(mes + '-01');
      mesFin.setMonth(mesFin.getMonth() + 1);

      planes.forEach((p: any) => {
        if (!p.costo_estimado || !p.proxima_ejecucion) return;
        const freqDias = p.frecuencia_unidad === 'dias' ? p.frecuencia_valor
          : p.frecuencia_unidad === 'semanas' ? p.frecuencia_valor * 7
          : p.frecuencia_unidad === 'meses' ? p.frecuencia_valor * 30
          : p.frecuencia_valor * 365;

        let fecha = new Date(p.proxima_ejecucion);
        const mesInicio = new Date(mes + '-01');
        while (fecha < mesInicio) fecha.setDate(fecha.getDate() + freqDias);
        while (fecha < mesFin) {
          if (fecha >= mesInicio) preventivo += Number(p.costo_estimado);
          fecha.setDate(fecha.getDate() + freqDias);
        }
      });

      costoHistorico.forEach((c: any) => {
        const promMensual = (Number(c.costo_promedio) * Number(c.cantidad_12m)) / 12;
        correctivo += promMensual;
      });

      return {
        mes: new Date(mes + '-01').toLocaleDateString('es-CO', { month: 'short', year: '2-digit' }),
        mes_iso: mes,
        preventivo: Math.round(preventivo),
        correctivo: Math.round(correctivo),
        total: Math.round(preventivo + correctivo),
      };
    });

    const totalPrev = proyeccion.reduce((s, m) => s + m.preventivo, 0);
    const totalCorr = proyeccion.reduce((s, m) => s + m.correctivo, 0);

    return {
      proyeccion,
      resumen: {
        total_12_meses: totalPrev + totalCorr,
        preventivo_12_meses: totalPrev,
        correctivo_12_meses: totalCorr,
        ratio_prev_corr: totalCorr > 0 ? Math.round((totalPrev / totalCorr) * 100) / 100 : 0,
        planes_activos: planes.length,
        equipos_correctivo: costoHistorico.length,
      },
    };
  }

  async exportProductividadExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getProductividadTecnicos(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Productividad Técnicos');
    ws.columns = [
      { header: 'Técnico', key: 'nombre', width: 30 },
      { header: 'Total Horas', key: 'total_horas', width: 14 },
      { header: 'Horas Normales', key: 'horas_normales', width: 15 },
      { header: 'Horas Extra', key: 'horas_extra', width: 14 },
      { header: 'Días Trabajados', key: 'dias_trabajados', width: 16 },
      { header: 'h/día', key: 'productividad', width: 10 },
      { header: 'OS Atendidas', key: 'os_atendidas', width: 14 },
      { header: 'OS Completadas', key: 'os_completadas', width: 15 },
      { header: 'h/OS', key: 'promedio_horas_os', width: 10 },
      { header: 'Ingreso Generado', key: 'ingreso_generado', width: 20 },
    ];
    ws.getRow(1).font = { bold: true };
    data.tecnicos.forEach((t: any) => ws.addRow(t));
    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async exportCostoEquiposExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getCostoEquipos(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Costo por Equipo');
    ws.columns = [
      { header: 'Equipo', key: 'nombre', width: 30 },
      { header: 'Código', key: 'codigo', width: 15 },
      { header: 'Ubicación', key: 'ubicacion', width: 20 },
      { header: 'OT', key: 'cantidad_ot', width: 8 },
      { header: 'Costo OT', key: 'costo_ot', width: 18 },
      { header: 'OS', key: 'cantidad_os', width: 8 },
      { header: 'Costo OS', key: 'costo_os', width: 18 },
      { header: 'Horas', key: 'horas_servicio', width: 10 },
      { header: 'Total', key: 'total', width: 20 },
    ];
    ws.getRow(1).font = { bold: true };
    data.equipos.forEach((e: any) => ws.addRow(e));
    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async exportPresupuestoExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getPresupuestoMantenimiento(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Presupuesto Mantenimiento');
    ws.columns = [
      { header: 'Mes', key: 'mes', width: 15 },
      { header: 'Preventivo', key: 'preventivo', width: 20 },
      { header: 'Correctivo', key: 'correctivo', width: 20 },
      { header: 'Total', key: 'total', width: 20 },
    ];
    ws.getRow(1).font = { bold: true };
    data.proyeccion.forEach((m: any) => ws.addRow(m));
    const totRow = ws.addRow({ mes: 'TOTAL', preventivo: data.resumen.preventivo_12_meses, correctivo: data.resumen.correctivo_12_meses, total: data.resumen.total_12_meses });
    totRow.font = { bold: true };
    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async getViaticos(empresaId: string) {
    const [porCliente, porMes, detalle] = await Promise.all([
      this.ds.query(`
        SELECT os.cliente_nombre,
          COUNT(*) as total_os,
          SUM(os.costo_hospedaje) as hospedaje,
          SUM(os.costo_transporte) as transporte,
          SUM(os.costo_viaticos) as viaticos,
          SUM(os.dias_hospedaje) as dias_total
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.requiere_hospedaje = true
        GROUP BY os.cliente_nombre
        ORDER BY hospedaje DESC
      `, [empresaId]),

      this.ds.query(`
        SELECT DATE_TRUNC('month', os.fecha_inicio::date) as mes,
          SUM(os.costo_hospedaje) as hospedaje,
          SUM(os.costo_transporte) as transporte,
          SUM(os.costo_viaticos) as viaticos,
          COUNT(*) as os_count
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.requiere_hospedaje = true
          AND os.fecha_inicio >= CURRENT_DATE - INTERVAL '12 months'
        GROUP BY DATE_TRUNC('month', os.fecha_inicio::date)
        ORDER BY mes
      `, [empresaId]),

      this.ds.query(`
        SELECT os.consecutivo, os.cliente_nombre, os.activo_nombre,
          os.fecha_inicio, os.dias_hospedaje, os.hotel_nombre,
          os.costo_hospedaje, os.costo_transporte, os.costo_viaticos,
          os.responsable, os.estado, os.servicio_todo_costo
        FROM ordenes_servicio os
        WHERE os.empresa_id = $1 AND os.requiere_hospedaje = true
        ORDER BY os.fecha_inicio DESC
        LIMIT 50
      `, [empresaId]),
    ]);

    const totalHosp = porCliente.reduce((s: number, c: any) => s + Number(c.hospedaje), 0);
    const totalTrans = porCliente.reduce((s: number, c: any) => s + Number(c.transporte), 0);
    const totalViat = porCliente.reduce((s: number, c: any) => s + Number(c.viaticos), 0);
    const totalDias = porCliente.reduce((s: number, c: any) => s + Number(c.dias_total), 0);

    return {
      por_cliente: porCliente.map((c: any) => ({
        ...c,
        total_os: Number(c.total_os),
        hospedaje: Math.round(Number(c.hospedaje)),
        transporte: Math.round(Number(c.transporte)),
        viaticos: Math.round(Number(c.viaticos)),
        dias_total: Number(c.dias_total),
      })),
      tendencia: porMes.map((m: any) => ({
        mes: new Date(m.mes).toLocaleDateString('es-CO', { month: 'short', year: '2-digit' }),
        hospedaje: Math.round(Number(m.hospedaje)),
        transporte: Math.round(Number(m.transporte)),
        viaticos: Math.round(Number(m.viaticos)),
        os_count: Number(m.os_count),
      })),
      detalle: detalle.map((d: any) => ({
        ...d,
        costo_hospedaje: Math.round(Number(d.costo_hospedaje)),
        costo_transporte: Math.round(Number(d.costo_transporte)),
        costo_viaticos: Math.round(Number(d.costo_viaticos)),
        dias_hospedaje: Number(d.dias_hospedaje),
      })),
      resumen: {
        total_hospedaje: Math.round(totalHosp),
        total_transporte: Math.round(totalTrans),
        total_viaticos: Math.round(totalViat),
        total_dias: totalDias,
        total_os: porCliente.reduce((s: number, c: any) => s + Number(c.total_os), 0),
        clientes: porCliente.length,
      },
    };
  }

  async getResumenEjecutivo(empresaId: string) {
    const [osStats, otStats, facStats, carteraStats, inventarioStats, activosStats] = await Promise.all([
      this.ds.query(`
        SELECT COUNT(*) as total,
          COUNT(*) FILTER (WHERE estado='en_ejecucion') as activas,
          COUNT(*) FILTER (WHERE estado='completada' OR estado='facturada') as completadas,
          SUM(costo_total) as ingreso_total,
          SUM(horas_reales) as horas_total,
          SUM(costo_hospedaje) + SUM(costo_transporte) as viaticos_total
        FROM ordenes_servicio WHERE empresa_id = $1
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as total,
          COUNT(*) FILTER (WHERE estado='abierta' OR estado='en_progreso') as abiertas,
          COUNT(*) FILTER (WHERE tipo='preventivo') as preventivas,
          COUNT(*) FILTER (WHERE tipo='correctivo') as correctivas,
          AVG(CASE WHEN estado='completada' AND fecha_fin IS NOT NULL
            THEN EXTRACT(EPOCH FROM (fecha_fin::timestamp - created_at::timestamp))/3600 END) as mttr_horas
        FROM ordenes_trabajo WHERE empresa_id = $1
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as total,
          SUM(total) as monto_total,
          SUM(CASE WHEN estado='pagada' THEN total ELSE 0 END) as cobrado,
          SUM(CASE WHEN estado!='pagada' AND estado!='anulada' THEN saldo ELSE 0 END) as pendiente,
          COUNT(*) FILTER (WHERE fecha_vencimiento < CURRENT_DATE AND estado!='pagada' AND estado!='anulada') as vencidas
        FROM facturas WHERE empresa_id = $1
      `, [empresaId]),

      this.ds.query(`
        SELECT SUM(CASE WHEN estado!='pagada' AND estado!='anulada' THEN saldo ELSE 0 END) as cartera_total,
          SUM(CASE WHEN estado!='pagada' AND estado!='anulada' AND fecha_vencimiento < CURRENT_DATE THEN saldo ELSE 0 END) as cartera_vencida
        FROM facturas WHERE empresa_id = $1
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as total_items,
          SUM(cantidad * costo_unitario) as valor_inventario,
          COUNT(*) FILTER (WHERE cantidad <= stock_minimo) as bajo_minimo
        FROM inventario WHERE empresa_id = $1
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as total,
          COUNT(*) FILTER (WHERE estado='operativo') as operativos
        FROM activos_cmms WHERE empresa_id = $1
      `, [empresaId]),
    ]);

    const os = osStats[0] || {};
    const ot = otStats[0] || {};
    const fac = facStats[0] || {};
    const cart = carteraStats[0] || {};
    const inv = inventarioStats[0] || {};
    const act = activosStats[0] || {};

    const totalIngresos = Math.round(Number(fac.monto_total) || 0);
    const totalCobrado = Math.round(Number(fac.cobrado) || 0);
    const carteraTotal = Math.round(Number(cart.cartera_total) || 0);
    const carteraVencida = Math.round(Number(cart.cartera_vencida) || 0);

    return {
      financiero: {
        ingresos_facturados: totalIngresos,
        cobrado: totalCobrado,
        por_cobrar: carteraTotal,
        cartera_vencida: carteraVencida,
        pct_recaudo: totalIngresos > 0 ? Math.round(totalCobrado / totalIngresos * 100) : 0,
        facturas_vencidas: Number(fac.vencidas) || 0,
      },
      operaciones: {
        os_total: Number(os.total) || 0,
        os_activas: Number(os.activas) || 0,
        os_completadas: Number(os.completadas) || 0,
        ingreso_servicios: Math.round(Number(os.ingreso_total) || 0),
        horas_totales: Math.round(Number(os.horas_total) || 0),
        viaticos_total: Math.round(Number(os.viaticos_total) || 0),
      },
      mantenimiento: {
        ot_total: Number(ot.total) || 0,
        ot_abiertas: Number(ot.abiertas) || 0,
        preventivas: Number(ot.preventivas) || 0,
        correctivas: Number(ot.correctivas) || 0,
        mttr_horas: Number(Number(ot.mttr_horas || 0).toFixed(1)),
        ratio_prev_corr: (Number(ot.correctivas) || 0) > 0
          ? Number((Number(ot.preventivas) / Number(ot.correctivas)).toFixed(2)) : 0,
      },
      activos: {
        total: Number(act.total) || 0,
        operativos: Number(act.operativos) || 0,
        disponibilidad: Number(act.total) > 0
          ? Math.round(Number(act.operativos) / Number(act.total) * 100) : 0,
      },
      inventario: {
        total_items: Number(inv.total_items) || 0,
        valor: Math.round(Number(inv.valor_inventario) || 0),
        bajo_minimo: Number(inv.bajo_minimo) || 0,
      },
    };
  }

  async exportViaticosExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getViaticos(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Viáticos por Cliente');
    ws.columns = [
      { header: 'Cliente', key: 'cliente', width: 30 },
      { header: 'OS', key: 'total_os', width: 8 },
      { header: 'Días', key: 'dias', width: 8 },
      { header: 'Hospedaje', key: 'hospedaje', width: 18 },
      { header: 'Transporte', key: 'transporte', width: 18 },
      { header: 'Viáticos', key: 'viaticos', width: 18 },
      { header: 'Total', key: 'total', width: 18 },
    ];
    ws.getRow(1).font = { bold: true };
    for (const c of data.por_cliente) {
      ws.addRow({ cliente: c.cliente_nombre, total_os: c.total_os, dias: c.dias_total, hospedaje: c.hospedaje, transporte: c.transporte, viaticos: c.viaticos, total: c.hospedaje + c.transporte + c.viaticos });
    }
    const ws2 = wb.addWorksheet('Detalle OS');
    ws2.columns = [
      { header: 'OS', key: 'os', width: 14 },
      { header: 'Cliente', key: 'cliente', width: 25 },
      { header: 'Hotel', key: 'hotel', width: 20 },
      { header: 'Días', key: 'dias', width: 8 },
      { header: 'Hospedaje', key: 'hospedaje', width: 18 },
      { header: 'Transporte', key: 'transporte', width: 18 },
      { header: 'Estado', key: 'estado', width: 14 },
    ];
    ws2.getRow(1).font = { bold: true };
    for (const d of data.detalle) {
      ws2.addRow({ os: d.consecutivo, cliente: d.cliente_nombre, hotel: d.hotel_nombre || '', dias: d.dias_hospedaje, hospedaje: d.costo_hospedaje, transporte: d.costo_transporte, estado: d.estado });
    }
    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async exportHistorialRepuestosExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getHistorialRepuestos(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Repuestos por Equipo');
    ws.columns = [
      { header: 'Equipo', key: 'equipo', width: 30 },
      { header: 'Cliente', key: 'cliente', width: 25 },
      { header: 'Costo Total', key: 'costo', width: 18 },
      { header: 'Items', key: 'items', width: 10 },
    ];
    ws.getRow(1).font = { bold: true };
    for (const e of data.por_equipo) {
      ws.addRow({ equipo: e.activo_nombre, cliente: e.cliente_nombre, costo: e.costo_total, items: e.total_items });
    }
    const ws2 = wb.addWorksheet('Top Repuestos');
    ws2.columns = [
      { header: 'Repuesto', key: 'repuesto', width: 30 },
      { header: 'Veces Usado', key: 'usos', width: 14 },
      { header: 'Cantidad', key: 'cantidad', width: 12 },
      { header: 'Costo Total', key: 'costo', width: 18 },
    ];
    ws2.getRow(1).font = { bold: true };
    for (const r of data.top_repuestos) {
      ws2.addRow({ repuesto: r.descripcion, usos: r.veces_usado, cantidad: r.cantidad_total, costo: r.costo_total });
    }
    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async getAlertas(empresaId: string) {
    const alertas: { tipo: string; severidad: string; titulo: string; detalle: string; count?: number }[] = [];

    const [facVencidas, otAbiertas, invBajo, pmVencidos, osRetrasadas] = await Promise.all([
      this.ds.query(`
        SELECT COUNT(*) as n, SUM(saldo) as monto
        FROM facturas
        WHERE empresa_id = $1 AND estado NOT IN ('pagada','anulada')
          AND fecha_vencimiento < CURRENT_DATE
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as n FROM ordenes_trabajo
        WHERE empresa_id = $1 AND estado IN ('abierta','en_progreso')
          AND fecha_programada < CURRENT_DATE
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as n FROM inventario
        WHERE empresa_id = $1 AND cantidad <= stock_minimo
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as n FROM planes_mantenimiento
        WHERE empresa_id = $1 AND estado = 'activo'
          AND proxima_ejecucion < CURRENT_DATE
      `, [empresaId]),

      this.ds.query(`
        SELECT COUNT(*) as n FROM ordenes_servicio
        WHERE empresa_id = $1 AND estado IN ('programada','en_ejecucion')
          AND fecha_fin IS NOT NULL AND fecha_fin::date < CURRENT_DATE
      `, [empresaId]),
    ]);

    const nFac = Number(facVencidas[0]?.n) || 0;
    if (nFac > 0) alertas.push({
      tipo: 'cartera', severidad: 'alta', count: nFac,
      titulo: `${nFac} factura${nFac > 1 ? 's' : ''} vencida${nFac > 1 ? 's' : ''}`,
      detalle: `Monto pendiente: $${Math.round(Number(facVencidas[0]?.monto) || 0).toLocaleString('es-CO')}`,
    });

    const nOt = Number(otAbiertas[0]?.n) || 0;
    if (nOt > 0) alertas.push({
      tipo: 'mantenimiento', severidad: nOt > 5 ? 'alta' : 'media', count: nOt,
      titulo: `${nOt} OT${nOt > 1 ? 's' : ''} abiertas vencidas`,
      detalle: 'Órdenes de trabajo pasadas de fecha programada',
    });

    const nInv = Number(invBajo[0]?.n) || 0;
    if (nInv > 0) alertas.push({
      tipo: 'inventario', severidad: nInv > 10 ? 'alta' : 'media', count: nInv,
      titulo: `${nInv} item${nInv > 1 ? 's' : ''} bajo stock mínimo`,
      detalle: 'Productos con cantidad igual o menor al stock mínimo configurado',
    });

    const nPm = Number(pmVencidos[0]?.n) || 0;
    if (nPm > 0) alertas.push({
      tipo: 'pm', severidad: 'alta', count: nPm,
      titulo: `${nPm} plan${nPm > 1 ? 'es' : ''} PM vencido${nPm > 1 ? 's' : ''}`,
      detalle: 'Planes de mantenimiento con fecha de próxima ejecución vencida',
    });

    const nOs = Number(osRetrasadas[0]?.n) || 0;
    if (nOs > 0) alertas.push({
      tipo: 'operaciones', severidad: 'media', count: nOs,
      titulo: `${nOs} OS retrasada${nOs > 1 ? 's' : ''}`,
      detalle: 'Órdenes de servicio que superaron su fecha fin estimada',
    });

    return { alertas, total: alertas.length };
  }

  async exportResumenEjecutivoExcel(empresaId: string): Promise<Buffer> {
    const data = await this.getResumenEjecutivo(empresaId);
    const wb = new ExcelJS.Workbook();

    const ws1 = wb.addWorksheet('Financiero');
    ws1.addRow(['Indicador', 'Valor']);
    ws1.getRow(1).font = { bold: true };
    for (const [k, v] of Object.entries(data.financiero)) ws1.addRow([k, v]);

    const ws2 = wb.addWorksheet('Operaciones');
    ws2.addRow(['Indicador', 'Valor']);
    ws2.getRow(1).font = { bold: true };
    for (const [k, v] of Object.entries(data.operaciones)) ws2.addRow([k, v]);

    const ws3 = wb.addWorksheet('Mantenimiento');
    ws3.addRow(['Indicador', 'Valor']);
    ws3.getRow(1).font = { bold: true };
    for (const [k, v] of Object.entries(data.mantenimiento)) ws3.addRow([k, v]);

    const ws4 = wb.addWorksheet('Activos');
    ws4.addRow(['Indicador', 'Valor']);
    ws4.getRow(1).font = { bold: true };
    for (const [k, v] of Object.entries(data.activos)) ws4.addRow([k, v]);

    const ws5 = wb.addWorksheet('Inventario');
    ws5.addRow(['Indicador', 'Valor']);
    ws5.getRow(1).font = { bold: true };
    for (const [k, v] of Object.entries(data.inventario)) ws5.addRow([k, v]);

    return Buffer.from(await wb.xlsx.writeBuffer());
  }

  async exportAlertasExcel(empresaId: string): Promise<Buffer> {
    const { alertas } = await this.getAlertas(empresaId);
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Alertas');
    ws.addRow(['Tipo', 'Severidad', 'Título', 'Detalle', 'Cantidad']);
    ws.getRow(1).font = { bold: true };
    for (const a of alertas) ws.addRow([a.tipo, a.severidad, a.titulo, a.detalle, a.count]);
    return Buffer.from(await wb.xlsx.writeBuffer());
  }
}
