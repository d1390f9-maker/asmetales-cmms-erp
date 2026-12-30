import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { OrdenCompra, DetalleOrdenCompra } from './compras.entity';
import { MovimientoInventario } from '../inventario/inventario.entity';

@Injectable()
export class ComprasService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(OrdenCompra) private ordenesRepo: Repository<OrdenCompra>,
    @InjectRepository(DetalleOrdenCompra) private detallesRepo: Repository<DetalleOrdenCompra>,
  ) {}

  async findAll(empresaId: string) {
    return this.ordenesRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC' },
    });
  }

  async findById(id: string, empresaId: string) {
    return this.ordenesRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async create(empresaId: string, data: Record<string, any>) {
    const orden = this.ordenesRepo.create({ ...data, empresa_id: empresaId });
    return this.ordenesRepo.save(orden);
  }

  async update(id: string, empresaId: string, data: Record<string, any>) {
    await this.ordenesRepo.update({ id, empresa_id: empresaId }, data);
    return this.findById(id, empresaId);
  }

  async delete(id: string, empresaId: string) {
    return this.ordenesRepo.delete({ id, empresa_id: empresaId });
  }

  async findDetalles(ordenId: string, empresaId: string) {
    return this.detallesRepo.find({
      where: { orden_compra_id: ordenId, empresa_id: empresaId },
    });
  }

  async createDetalle(empresaId: string, data: Record<string, any>) {
    const detalle = this.detallesRepo.create({ ...data, empresa_id: empresaId });
    return this.detallesRepo.save(detalle);
  }

  async recibirOrden(id: string, empresaId: string) {
    const orden = await this.ordenesRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!orden) throw new NotFoundException('Orden de compra no encontrada');
    if (orden.estado === 'recibida') throw new ConflictException('Esta orden ya fue recibida');

    const detalles = await this.detallesRepo.find({ where: { orden_compra_id: id, empresa_id: empresaId } });
    const movRepo = this.ds.getRepository(MovimientoInventario);

    let entradas = 0;
    for (const d of detalles) {
      if (!d.producto_id) continue;
      await movRepo.save(movRepo.create({
        empresa_id: empresaId,
        producto_id: d.producto_id,
        tipo: 'entrada',
        cantidad: d.cantidad,
        costo_unitario: d.precio_unitario,
        referencia: `OC ${orden.consecutivo || orden.id.slice(0, 8)}`,
        referencia_id: orden.id,
        observaciones: `Recepción de orden de compra`,
      }));
      entradas++;
    }

    orden.estado = 'recibida';
    await this.ordenesRepo.save(orden);
    return { orden_id: id, estado: 'recibida', entradas_kardex: entradas };
  }
}
