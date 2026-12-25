import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenTrabajo, OtRepuesto } from './orden-trabajo.entity';
import { CreateOtDto, UpdateOtDto, CreateOtRepuestoDto } from './dto/create-ot.dto';
import { Inventario, MovimientoInventario } from '../inventario/inventario.entity';
import { Activo } from '../activos/activo.entity';

@Injectable()
export class OrdenesTrabajoService {
  constructor(
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(OtRepuesto) private readonly repRepo: Repository<OtRepuesto>,
    @InjectRepository(Inventario) private readonly invRepo: Repository<Inventario>,
    @InjectRepository(MovimientoInventario) private readonly movRepo: Repository<MovimientoInventario>,
    @InjectRepository(Activo) private readonly activoRepo: Repository<Activo>,
  ) {}

  findAll(empresaId: string, filters?: { activo_id?: string; cliente_id?: string }) {
    const where: any = { empresa_id: empresaId };
    if (filters?.activo_id) where.activo_id = filters.activo_id;
    if (filters?.cliente_id) where.cliente_id = filters.cliente_id;
    return this.otRepo.find({ where, relations: ['activo', 'cliente'], order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const ot = await this.otRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['activo', 'cliente'] });
    if (!ot) throw new NotFoundException('OT no encontrada');
    return ot;
  }

  async create(dto: CreateOtDto) {
    if (dto.activo_id && !dto.cliente_id) {
      const activo = await this.activoRepo.findOne({ where: { id: dto.activo_id } });
      if (activo?.cliente_id) dto.cliente_id = activo.cliente_id;
    }
    const count = await this.otRepo.count({ where: { empresa_id: dto.empresa_id } });
    const consecutivo = `OT-${String(count + 1).padStart(5, '0')}`;
    return this.otRepo.save(this.otRepo.create({ ...dto, consecutivo }));
  }

  async update(id: string, empresaId: string, dto: UpdateOtDto) {
    await this.findOne(id, empresaId); await this.otRepo.update(id, dto); return this.findOne(id, empresaId);
  }

  repuestos(otId: string, empresaId: string) {
    return this.repRepo.find({ where: { ot_id: otId, empresa_id: empresaId } });
  }

  async addRepuesto(otId: string, dto: CreateOtRepuestoDto) {
    const saved = await this.repRepo.save(this.repRepo.create({ ...dto, ot_id: otId }));

    if (dto.producto_id && dto.empresa_id) {
      const inv = await this.invRepo.findOne({ where: { empresa_id: dto.empresa_id, producto_id: dto.producto_id } });
      if (inv) {
        inv.cantidad = Number(inv.cantidad) - Number(dto.cantidad || 1);
        await this.invRepo.save(inv);
      }
      await this.movRepo.save(this.movRepo.create({
        empresa_id: dto.empresa_id,
        producto_id: dto.producto_id,
        tipo: 'salida',
        cantidad: Number(dto.cantidad || 1),
        costo_unitario: Number(dto.costo_unitario || 0),
        referencia: 'OT',
        referencia_id: otId,
        observaciones: `Consumo en OT ${otId.substring(0, 8)}`,
      }));
    }

    return saved;
  }

  async historicoRepuestosEquipo(activoId: string, empresaId: string) {
    const ots = await this.otRepo.find({ where: { activo_id: activoId, empresa_id: empresaId }, select: ['id', 'consecutivo', 'fecha_inicio'] });
    const otIds = ots.map(o => o.id);
    if (!otIds.length) return [];
    const repuestos = await this.repRepo.createQueryBuilder('r')
      .where('r.ot_id IN (:...ids)', { ids: otIds })
      .andWhere('r.empresa_id = :eid', { eid: empresaId })
      .orderBy('r.created_at', 'DESC')
      .getMany();
    return repuestos.map(r => {
      const ot = ots.find(o => o.id === r.ot_id);
      return { ...r, ot_consecutivo: ot?.consecutivo, ot_fecha: ot?.fecha_inicio };
    });
  }

  async historicoRepuestosCliente(clienteId: string, empresaId: string) {
    const ots = await this.otRepo.find({ where: { cliente_id: clienteId, empresa_id: empresaId }, select: ['id', 'consecutivo', 'fecha_inicio'] });
    const otIds = ots.map(o => o.id);
    if (!otIds.length) return [];
    const repuestos = await this.repRepo.createQueryBuilder('r')
      .where('r.ot_id IN (:...ids)', { ids: otIds })
      .andWhere('r.empresa_id = :eid', { eid: empresaId })
      .orderBy('r.created_at', 'DESC')
      .getMany();
    return repuestos.map(r => {
      const ot = ots.find(o => o.id === r.ot_id);
      return { ...r, ot_consecutivo: ot?.consecutivo, ot_fecha: ot?.fecha_inicio };
    });
  }
}
