import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Producto } from './producto.entity';
import { CreateProductoDto, UpdateProductoDto } from './dto/create-producto.dto';

@Injectable()
export class ProductosService {
  constructor(@InjectRepository(Producto) private readonly repo: Repository<Producto>) {}
  findAll(empresaId: string) { return this.repo.find({ where: { empresa_id: empresaId, activo: true }, order: { nombre: 'ASC' } }); }
  async findOne(id: string, empresaId: string) {
    const p = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!p) throw new NotFoundException('Producto no encontrado');
    return p;
  }
  create(dto: CreateProductoDto) { return this.repo.save(this.repo.create(dto)); }
  async update(id: string, empresaId: string, dto: UpdateProductoDto) {
    await this.findOne(id, empresaId); await this.repo.update(id, dto); return this.findOne(id, empresaId);
  }
}
