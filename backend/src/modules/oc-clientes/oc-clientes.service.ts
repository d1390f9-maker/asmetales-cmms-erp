import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OcCliente, DetalleOcCliente } from './oc-cliente.entity';
import { CreateOcClienteDto, UpdateOcClienteDto } from './dto/create-oc-cliente.dto';

@Injectable()
export class OcClientesService {
  constructor(
    @InjectRepository(OcCliente) private readonly repo: Repository<OcCliente>,
    @InjectRepository(DetalleOcCliente) private readonly detRepo: Repository<DetalleOcCliente>,
  ) {}

  findAll(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({ where, relations: ['cliente'], order: { fecha: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const oc = await this.repo.findOne({ where: { id, empresa_id: empresaId }, relations: ['cliente'] });
    if (!oc) throw new NotFoundException('OC Cliente no encontrada');
    return oc;
  }

  async create(dto: CreateOcClienteDto) {
    const count = await this.repo.count({ where: { empresa_id: dto.empresa_id } });
    const consecutivo = `OCC-${String(count + 1).padStart(5, '0')}`;
    return this.repo.save(this.repo.create({ ...dto, consecutivo }));
  }

  async update(id: string, empresaId: string, dto: UpdateOcClienteDto) {
    await this.findOne(id, empresaId);
    await this.repo.update(id, dto);
    return this.findOne(id, empresaId);
  }

  detalle(ocId: string, empresaId: string) {
    return this.detRepo.find({ where: { oc_cliente_id: ocId, empresa_id: empresaId } });
  }
}
