import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inventario, MovimientoInventario } from './inventario.entity';
import { CreateInventarioDto, CreateMovimientoDto } from './dto/create-inventario.dto';

@Injectable()
export class InventarioService {
  constructor(
    @InjectRepository(Inventario) private readonly invRepo: Repository<Inventario>,
    @InjectRepository(MovimientoInventario) private readonly movRepo: Repository<MovimientoInventario>,
  ) {}

  findAll(empresaId: string) {
    return this.invRepo.find({ where: { empresa_id: empresaId }, relations: ['producto'], order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const inv = await this.invRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['producto'] });
    if (!inv) throw new NotFoundException('Inventario no encontrado');
    return inv;
  }

  create(dto: CreateInventarioDto) { return this.invRepo.save(this.invRepo.create(dto)); }

  async registrarMovimiento(dto: CreateMovimientoDto) {
    const mov = await this.movRepo.save(this.movRepo.create(dto));
    const inv = await this.invRepo.findOne({ where: { empresa_id: dto.empresa_id, producto_id: dto.producto_id } });
    if (inv) {
      const delta = dto.tipo === 'entrada' ? dto.cantidad : -dto.cantidad;
      inv.cantidad = Number(inv.cantidad) + delta;
      await this.invRepo.save(inv);
    }
    return mov;
  }

  movimientos(empresaId: string) {
    return this.movRepo.find({ where: { empresa_id: empresaId }, relations: ['producto'], order: { created_at: 'DESC' }, take: 100 });
  }

  async kardex(productoId: string, empresaId: string) {
    const movimientos = await this.movRepo.find({
      where: { empresa_id: empresaId, producto_id: productoId },
      order: { created_at: 'ASC' },
    });

    let saldo = 0;
    let costoTotal = 0;
    const lineas = movimientos.map(m => {
      const cant = Number(m.cantidad);
      const costo = Number(m.costo_unitario || 0);
      if (m.tipo === 'entrada') {
        saldo += cant;
        costoTotal += cant * costo;
      } else {
        const costoPromedio = saldo > 0 ? costoTotal / saldo : 0;
        saldo -= cant;
        costoTotal -= cant * costoPromedio;
      }
      return {
        id: m.id,
        fecha: m.created_at,
        tipo: m.tipo,
        cantidad: cant,
        costo_unitario: costo,
        referencia: m.referencia,
        observaciones: m.observaciones,
        saldo_cantidad: Math.max(0, saldo),
        costo_promedio: saldo > 0 ? costoTotal / saldo : 0,
        valor_total: Math.max(0, costoTotal),
      };
    });

    const inv = await this.invRepo.findOne({
      where: { empresa_id: empresaId, producto_id: productoId },
      relations: ['producto'],
    });

    return {
      producto: inv?.producto || null,
      stock_actual: inv ? Number(inv.cantidad) : 0,
      costo_promedio: saldo > 0 ? costoTotal / saldo : 0,
      valor_inventario: Math.max(0, costoTotal),
      movimientos: lineas,
    };
  }

  async resumenValorizacion(empresaId: string) {
    const items = await this.invRepo.find({
      where: { empresa_id: empresaId },
      relations: ['producto'],
    });

    let valorTotal = 0;
    const detalle = items.map(i => {
      const valor = Number(i.cantidad) * Number(i.producto?.precio_unitario || 0);
      valorTotal += valor;
      return {
        producto_id: i.producto_id,
        codigo: i.producto?.codigo,
        nombre: i.producto?.nombre,
        cantidad: Number(i.cantidad),
        precio_unitario: Number(i.producto?.precio_unitario || 0),
        valor: valor,
        bodega: i.bodega,
      };
    });

    return { total_items: items.length, valor_total: valorTotal, detalle };
  }
}
