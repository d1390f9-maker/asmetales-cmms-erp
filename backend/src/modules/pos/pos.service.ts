import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VentaPOS, DetallePOS } from './pos.entity';

@Injectable()
export class POSService {
  constructor(
    @InjectRepository(VentaPOS) private ventaRepo: Repository<VentaPOS>,
    @InjectRepository(DetallePOS) private detalleRepo: Repository<DetallePOS>,
  ) {}

  async findAll(empresaId: string) {
    return this.ventaRepo.find({ where: { empresa_id: empresaId }, order: { fecha: 'DESC' }, take: 100 });
  }

  async findOne(id: string, empresaId: string) {
    const v = await this.ventaRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!v) throw new NotFoundException('Venta no encontrada');
    const detalles = await this.detalleRepo.find({ where: { venta_pos_id: id, empresa_id: empresaId } });
    return { ...v, detalles };
  }

  async create(empresaId: string, cajero: string, dto: any) {
    const { detalles, ...ventaData } = dto;

    const items = detalles.map((d: any) => {
      const ivaPct = d.iva_pct ?? 19;
      const subtotal = Number(d.cantidad) * Number(d.precio_unitario) - (Number(d.descuento) || 0);
      return { ...d, iva_pct: ivaPct, subtotal, empresa_id: empresaId };
    });

    const subtotal = items.reduce((s: number, i: any) => s + i.subtotal, 0);
    const iva = items.reduce((s: number, i: any) => s + i.subtotal * (i.iva_pct / 100), 0);
    const total = subtotal + iva;
    const recibido = ventaData.recibido || total;

    const count = await this.ventaRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `POS-${String(count + 1).padStart(5, '0')}`;

    const venta = this.ventaRepo.create({
      ...ventaData,
      empresa_id: empresaId,
      consecutivo,
      fecha: new Date(),
      cajero,
      subtotal: Math.round(subtotal),
      iva: Math.round(iva),
      total: Math.round(total),
      recibido: Math.round(recibido),
      cambio: Math.max(0, Math.round(recibido - total)),
    });
    const saved = await this.ventaRepo.save(venta) as any;

    const detalleEntities = items.map((d: any) => this.detalleRepo.create({ ...d, venta_pos_id: saved.id }));
    await this.detalleRepo.save(detalleEntities);

    return this.findOne(saved.id, empresaId);
  }

  async anular(id: string, empresaId: string) {
    const v = await this.findOne(id, empresaId);
    await this.ventaRepo.update({ id, empresa_id: empresaId }, { estado: 'anulada' });
    return { ...v, estado: 'anulada' };
  }

  async resumenDiario(empresaId: string, fecha?: string) {
    const hoy = fecha || new Date().toISOString().slice(0, 10);
    const ventas = await this.ventaRepo
      .createQueryBuilder('v')
      .where('v.empresa_id = :eid', { eid: empresaId })
      .andWhere('DATE(v.fecha) = :fecha', { fecha: hoy })
      .andWhere('v.estado = :estado', { estado: 'completada' })
      .getMany();

    const totalVentas = ventas.length;
    const totalMonto = ventas.reduce((s, v) => s + Number(v.total), 0);
    const porFormaPago = ventas.reduce((acc, v) => {
      acc[v.forma_pago] = (acc[v.forma_pago] || 0) + Number(v.total);
      return acc;
    }, {} as Record<string, number>);

    return { fecha: hoy, totalVentas, totalMonto, porFormaPago };
  }
}
