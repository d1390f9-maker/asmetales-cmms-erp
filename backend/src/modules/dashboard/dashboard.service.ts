import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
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
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(PlanMantenimiento) private readonly pmRepo: Repository<PlanMantenimiento>,
    @InjectRepository(RegistroFalla) private readonly fallaRepo: Repository<RegistroFalla>,
    @InjectRepository(Cliente) private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(Inventario) private readonly invRepo: Repository<Inventario>,
    @InjectRepository(Factura) private readonly facturaRepo: Repository<Factura>,
    @InjectRepository(CuentaBancaria) private readonly cuentaBancariaRepo: Repository<CuentaBancaria>,
  ) {}

  async getKpis(empresaId: string) {
    const [totalActivos, totalOt, otAbiertas, totalPm, pmVencidos, totalFallas, totalClientes, itemsBajoStock] = await Promise.all([
      this.activoRepo.count({ where: { empresa_id: empresaId, activo: true } }),
      this.otRepo.count({ where: { empresa_id: empresaId } }),
      this.otRepo.count({ where: { empresa_id: empresaId, estado: 'abierta' } }),
      this.pmRepo.count({ where: { empresa_id: empresaId, estado: 'activo' } }),
      this.pmRepo.count({ where: { empresa_id: empresaId, estado: 'activo', proxima_ejecucion: LessThanOrEqual(new Date()) } }),
      this.fallaRepo.count({ where: { empresa_id: empresaId } }),
      this.clienteRepo.count({ where: { empresa_id: empresaId, activo: true } }),
      this.invRepo.createQueryBuilder('i')
        .where('i.empresa_id = :eid', { eid: empresaId })
        .andWhere('i.cantidad <= i.stock_minimo')
        .getCount(),
    ]);

    const otPorTipo = await this.otRepo.createQueryBuilder('ot')
      .select('ot.tipo', 'tipo')
      .addSelect('COUNT(*)', 'total')
      .where('ot.empresa_id = :eid', { eid: empresaId })
      .groupBy('ot.tipo')
      .getRawMany();

    const otPorEstado = await this.otRepo.createQueryBuilder('ot')
      .select('ot.estado', 'estado')
      .addSelect('COUNT(*)', 'total')
      .where('ot.empresa_id = :eid', { eid: empresaId })
      .groupBy('ot.estado')
      .getRawMany();

    const [facturacion, cartera, tesoreriaData] = await Promise.all([
      this.facturaRepo.createQueryBuilder('f')
        .select([
          'COUNT(*) as total_facturas',
          'COALESCE(SUM(f.total), 0) as total_facturado',
          "COALESCE(SUM(CASE WHEN f.estado = 'emitida' THEN f.total ELSE 0 END), 0) as facturado_pendiente",
          "COALESCE(SUM(CASE WHEN f.estado = 'pagada' THEN f.total ELSE 0 END), 0) as facturado_pagado",
          'COUNT(CASE WHEN f.cufe IS NOT NULL THEN 1 END) as facturas_dian',
        ])
        .where('f.empresa_id = :eid', { eid: empresaId })
        .andWhere("f.estado != 'anulada'")
        .getRawOne(),

      this.facturaRepo.createQueryBuilder('f')
        .select([
          'COALESCE(SUM(f.saldo), 0) as saldo_cartera',
          'COUNT(CASE WHEN f.saldo > 0 AND f.fecha_vencimiento < CURRENT_DATE THEN 1 END) as facturas_vencidas',
          'COALESCE(SUM(CASE WHEN f.saldo > 0 AND f.fecha_vencimiento < CURRENT_DATE THEN f.saldo ELSE 0 END), 0) as cartera_vencida',
        ])
        .where('f.empresa_id = :eid', { eid: empresaId })
        .andWhere("f.estado != 'anulada'")
        .getRawOne(),

      this.cuentaBancariaRepo.find({
        where: { empresa_id: empresaId, activo: true },
      }),
    ]);

    const totalDisponible = tesoreriaData.reduce((s, c) => s + Number(c.saldo), 0);

    return {
      activos: { total: totalActivos },
      ordenes_trabajo: { total: totalOt, abiertas: otAbiertas, por_tipo: otPorTipo, por_estado: otPorEstado },
      planes_mantenimiento: { total: totalPm, vencidos: pmVencidos },
      fallas: { total: totalFallas },
      clientes: { total: totalClientes },
      inventario: { items_bajo_stock: itemsBajoStock },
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
}
