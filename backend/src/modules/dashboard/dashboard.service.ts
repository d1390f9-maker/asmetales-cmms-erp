import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { Activo } from '../activos/activo.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { PlanMantenimiento } from '../planes-mantenimiento/plan-mantenimiento.entity';
import { RegistroFalla } from '../fallas/falla.entity';
import { Cliente } from '../clientes/cliente.entity';
import { Inventario } from '../inventario/inventario.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(PlanMantenimiento) private readonly pmRepo: Repository<PlanMantenimiento>,
    @InjectRepository(RegistroFalla) private readonly fallaRepo: Repository<RegistroFalla>,
    @InjectRepository(Cliente) private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(Inventario) private readonly invRepo: Repository<Inventario>,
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

    return {
      activos: { total: totalActivos },
      ordenes_trabajo: { total: totalOt, abiertas: otAbiertas, por_tipo: otPorTipo, por_estado: otPorEstado },
      planes_mantenimiento: { total: totalPm, vencidos: pmVencidos },
      fallas: { total: totalFallas },
      clientes: { total: totalClientes },
      inventario: { items_bajo_stock: itemsBajoStock },
    };
  }
}
