import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BOM, BOMDetalle, OrdenProduccion } from './produccion.entity';

@Injectable()
export class ProduccionService {
  constructor(
    @InjectRepository(BOM) private bomRepo: Repository<BOM>,
    @InjectRepository(BOMDetalle) private detalleRepo: Repository<BOMDetalle>,
    @InjectRepository(OrdenProduccion) private ordenRepo: Repository<OrdenProduccion>,
  ) {}

  // --- BOM ---

  findAllBOM(empresaId: string) {
    return this.bomRepo.find({ where: { empresa_id: empresaId }, order: { codigo: 'ASC' }, relations: ['detalles'] });
  }

  async findOneBOM(id: string, empresaId: string) {
    const bom = await this.bomRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['detalles'] });
    if (!bom) throw new NotFoundException('BOM no encontrada');
    return bom;
  }

  async createBOM(empresaId: string, dto: any) {
    const { detalles, ...bomData } = dto;
    const bom = this.bomRepo.create({ ...bomData, empresa_id: empresaId });
    const saved = await this.bomRepo.save(bom) as any;

    if (detalles?.length) {
      const items = detalles.map((d: any) => this.detalleRepo.create({ ...d, empresa_id: empresaId, bom_id: saved.id }));
      await this.detalleRepo.save(items);
    }

    return this.findOneBOM(saved.id, empresaId);
  }

  async updateBOM(id: string, empresaId: string, dto: any) {
    await this.findOneBOM(id, empresaId);
    const { detalles, ...bomData } = dto;
    await this.bomRepo.update({ id, empresa_id: empresaId }, bomData);

    if (detalles) {
      await this.detalleRepo.delete({ bom_id: id, empresa_id: empresaId });
      const items = detalles.map((d: any) => this.detalleRepo.create({ ...d, empresa_id: empresaId, bom_id: id }));
      await this.detalleRepo.save(items);
    }

    return this.findOneBOM(id, empresaId);
  }

  async deleteBOM(id: string, empresaId: string) {
    await this.findOneBOM(id, empresaId);
    await this.detalleRepo.delete({ bom_id: id, empresa_id: empresaId });
    await this.bomRepo.delete({ id, empresa_id: empresaId });
    return { message: 'BOM eliminada' };
  }

  async costoBOM(id: string, empresaId: string) {
    const bom = await this.findOneBOM(id, empresaId);
    const costoTotal = bom.detalles.reduce((s, d) => s + Number(d.cantidad) * Number(d.costo_unitario), 0);
    return {
      bom_id: id,
      nombre: bom.nombre,
      cantidad_producida: bom.cantidad_producida,
      costo_materiales: costoTotal,
      costo_unitario: costoTotal / Number(bom.cantidad_producida || 1),
      detalles: bom.detalles.map(d => ({
        producto: d.producto_nombre,
        cantidad: d.cantidad,
        costo_unitario: d.costo_unitario,
        subtotal: Number(d.cantidad) * Number(d.costo_unitario),
      })),
    };
  }

  // --- Órdenes de Producción ---

  findAllOrdenes(empresaId: string) {
    return this.ordenRepo.find({ where: { empresa_id: empresaId }, order: { fecha: 'DESC' } });
  }

  async findOneOrden(id: string, empresaId: string) {
    const o = await this.ordenRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!o) throw new NotFoundException('Orden de producción no encontrada');
    return o;
  }

  async createOrden(empresaId: string, dto: any) {
    const bom = await this.findOneBOM(dto.bom_id, empresaId);
    const costoMateriales = bom.detalles.reduce((s, d) => s + Number(d.cantidad) * Number(d.costo_unitario), 0);
    const factor = dto.cantidad / Number(bom.cantidad_producida || 1);

    const count = await this.ordenRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `OP-${String(count + 1).padStart(4, '0')}`;

    const orden = this.ordenRepo.create({
      ...dto,
      empresa_id: empresaId,
      consecutivo,
      costo_estimado: Math.round(costoMateriales * factor),
    });
    return this.ordenRepo.save(orden);
  }

  async cambiarEstado(id: string, empresaId: string, estado: string) {
    const orden = await this.findOneOrden(id, empresaId);
    const transiciones: Record<string, string[]> = {
      pendiente: ['en_proceso', 'cancelada'],
      en_proceso: ['completada', 'cancelada'],
    };
    if (!transiciones[orden.estado]?.includes(estado)) {
      throw new BadRequestException(`No se puede pasar de ${orden.estado} a ${estado}`);
    }
    orden.estado = estado;
    return this.ordenRepo.save(orden);
  }

  async updateOrden(id: string, empresaId: string, dto: Partial<any>) {
    await this.findOneOrden(id, empresaId);
    await this.ordenRepo.update({ id, empresa_id: empresaId }, dto);
    return this.findOneOrden(id, empresaId);
  }
}
