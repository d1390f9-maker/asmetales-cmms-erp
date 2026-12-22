import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CodigoServicio } from './codigo-servicio.entity';
import { CreateCodigoServicioDto, UpdateCodigoServicioDto } from './dto/create-codigo-servicio.dto';

@Injectable()
export class CodigosServicioService {
  constructor(
    @InjectRepository(CodigoServicio) private readonly repo: Repository<CodigoServicio>,
  ) {}

  findAll(empresaId: string) {
    return this.repo.find({ where: { empresa_id: empresaId }, order: { codigo: 'ASC' } });
  }

  findByCategoria(empresaId: string, categoria: string) {
    return this.repo.find({ where: { empresa_id: empresaId, categoria, activo: true }, order: { codigo: 'ASC' } });
  }

  async findOne(id: string, empresaId: string) {
    const cs = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!cs) throw new NotFoundException('Código de servicio no encontrado');
    return cs;
  }

  create(dto: CreateCodigoServicioDto) {
    return this.repo.save(this.repo.create(dto));
  }

  async update(id: string, empresaId: string, dto: UpdateCodigoServicioDto) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    const cs = await this.findOne(id, empresaId);
    await this.repo.remove(cs);
    return { deleted: true };
  }
}
