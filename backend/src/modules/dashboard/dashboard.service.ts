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

  async buscarGlobal(empresaId: string, q: string) {
    if (!q || q.length < 2) return [];
    const term = `%${q}%`;
    const limit = 5;

    const [clientes, activos, facturas, ordenes, productos, os] = await Promise.all([
      this.ds.query(`SELECT id, nombre, documento, 'cliente' as _tipo, '/clientes' as _enlace FROM clientes WHERE empresa_id = $1 AND (nombre ILIKE $2 OR documento ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, nombre, codigo, 'activo' as _tipo, '/activos' as _enlace FROM activos_cmms WHERE empresa_id = $1 AND (nombre ILIKE $2 OR codigo ILIKE $2 OR serie ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, consecutivo as nombre, descripcion as codigo, 'factura' as _tipo, '/facturacion' as _enlace FROM facturas WHERE empresa_id = $1 AND (consecutivo ILIKE $2 OR descripcion ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, numero_ot as nombre, descripcion as codigo, 'orden_trabajo' as _tipo, '/ordenes-trabajo' as _enlace FROM ordenes_trabajo WHERE empresa_id = $1 AND (numero_ot ILIKE $2 OR descripcion ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, nombre, codigo, 'producto' as _tipo, '/inventario' as _enlace FROM productos WHERE empresa_id = $1 AND (nombre ILIKE $2 OR codigo ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
      this.ds.query(`SELECT id, consecutivo as nombre, descripcion as codigo, 'orden_servicio' as _tipo, '/ordenes-servicio' as _enlace FROM ordenes_servicio WHERE empresa_id = $1 AND (consecutivo ILIKE $2 OR descripcion ILIKE $2 OR cliente_nombre ILIKE $2) LIMIT $3`, [empresaId, term, limit]),
    ]);

    return [...clientes, ...activos, ...facturas, ...ordenes, ...productos, ...os];
  }
}
