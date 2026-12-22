import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenCompra, DetalleOrdenCompra } from './compras.entity';

@Injectable()
export class ComprasService {
  constructor(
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
}
