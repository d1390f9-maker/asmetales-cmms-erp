import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfiguracionEquipo } from '../registro-horas/registro-horas.entity';

@Injectable()
export class CaracterizacionService {
  constructor(
    @InjectRepository(ConfiguracionEquipo)
    private readonly repo: Repository<ConfiguracionEquipo>,
  ) {}

  async findAll(empresaId: string) {
    return this.repo.find({
      where: { empresa_id: empresaId },
      order: { tipo: 'ASC', cliente_nombre: 'ASC' },
    });
  }

  async findOne(id: string, empresaId: string) {
    return this.repo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async create(empresaId: string, data: Partial<ConfiguracionEquipo>) {
    const entity = this.repo.create({ ...data, empresa_id: empresaId });
    return this.repo.save(entity);
  }

  async update(id: string, empresaId: string, data: Partial<ConfiguracionEquipo>) {
    await this.repo.update({ id, empresa_id: empresaId }, data);
    return this.findOne(id, empresaId);
  }

  async remove(id: string, empresaId: string) {
    return this.repo.delete({ id, empresa_id: empresaId });
  }

  async getResumen(empresaId: string) {
    const total = await this.repo.count({ where: { empresa_id: empresaId } });
    const porTipo = await this.repo
      .createQueryBuilder('c')
      .select('c.tipo', 'tipo')
      .addSelect('COUNT(*)', 'cantidad')
      .where('c.empresa_id = :empresaId', { empresaId })
      .groupBy('c.tipo')
      .getRawMany();
    return { total, porTipo };
  }
}
