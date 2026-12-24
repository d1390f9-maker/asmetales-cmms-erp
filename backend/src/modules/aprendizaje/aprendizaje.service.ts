import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, FindOptionsWhere } from 'typeorm';
import { DocumentoTecnico } from './aprendizaje.entity';

@Injectable()
export class AprendizajeService {
  constructor(
    @InjectRepository(DocumentoTecnico)
    private repo: Repository<DocumentoTecnico>,
  ) {}

  async findAll(empresaId: number, query?: { tipo?: string; modelo?: string; categoria?: string; buscar?: string }) {
    const where: FindOptionsWhere<DocumentoTecnico> = { empresa_id: empresaId, activo: true };
    if (query?.tipo) where.tipo = query.tipo;
    if (query?.modelo) where.modelo_equipo = query.modelo;
    if (query?.categoria) where.categoria = query.categoria;

    const docs = await this.repo.find({ where, order: { created_at: 'DESC' } });

    if (query?.buscar) {
      const term = query.buscar.toLowerCase();
      return docs.filter(d =>
        d.titulo.toLowerCase().includes(term) ||
        d.descripcion?.toLowerCase().includes(term) ||
        d.tags?.some(t => t.toLowerCase().includes(term)),
      );
    }
    return docs;
  }

  async findOne(id: number, empresaId: number) {
    return this.repo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async create(data: Partial<DocumentoTecnico>) {
    const doc = this.repo.create(data);
    return this.repo.save(doc);
  }

  async update(id: number, empresaId: number, data: Partial<DocumentoTecnico>) {
    await this.repo.update({ id, empresa_id: empresaId }, data);
    return this.findOne(id, empresaId);
  }

  async remove(id: number, empresaId: number) {
    await this.repo.update({ id, empresa_id: empresaId }, { activo: false });
    return { deleted: true };
  }

  async getStats(empresaId: number) {
    const total = await this.repo.count({ where: { empresa_id: empresaId, activo: true } });
    const byTipo = await this.repo.createQueryBuilder('d')
      .select('d.tipo', 'tipo')
      .addSelect('COUNT(*)', 'cantidad')
      .where('d.empresa_id = :empresaId AND d.activo = true', { empresaId })
      .groupBy('d.tipo')
      .getRawMany();
    const byCat = await this.repo.createQueryBuilder('d')
      .select('d.categoria', 'categoria')
      .addSelect('COUNT(*)', 'cantidad')
      .where('d.empresa_id = :empresaId AND d.activo = true', { empresaId })
      .groupBy('d.categoria')
      .getRawMany();
    return { total, por_tipo: byTipo, por_categoria: byCat };
  }
}
