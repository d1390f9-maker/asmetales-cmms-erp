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
}
