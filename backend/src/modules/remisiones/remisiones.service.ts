import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Remision } from './remision.entity';
import { CreateRemisionDto, UpdateRemisionDto } from './dto/create-remision.dto';

@Injectable()
export class RemisionesService {
  constructor(@InjectRepository(Remision) private readonly repo: Repository<Remision>) {}

  findAll(empresaId: string, tipoDocumento?: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (tipoDocumento) where.tipo_documento = tipoDocumento;
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['cliente', 'proveedor'], order: { fecha: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const r = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['cliente', 'proveedor'] });
    if (!r) throw new NotFoundException('Remisión no encontrada');
    return r;
  }

  async create(dto: CreateRemisionDto) {
    const count = await this.repo.count({ where: { empresa_id: dto.empresa_id } });
    const consecutivo = `REM-${String(count + 1).padStart(5, '0')}`;
    return this.repo.save(this.repo.create({ ...dto, consecutivo }));
  }

  async update(id: string, empresaId: string, dto: UpdateRemisionDto) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }
}
