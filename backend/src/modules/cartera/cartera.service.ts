import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recaudo, NotaCredito } from './cartera.entity';

@Injectable()
export class CarteraService {
  constructor(
    @InjectRepository(Recaudo) private recaudosRepo: Repository<Recaudo>,
    @InjectRepository(NotaCredito) private notasRepo: Repository<NotaCredito>,
  ) {}

  async findAllRecaudos(empresaId: string) {
    return this.recaudosRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC' },
    });
  }

  async createRecaudo(empresaId: string, data: Record<string, any>) {
    const recaudo = this.recaudosRepo.create({ ...data, empresa_id: empresaId });
    return this.recaudosRepo.save(recaudo);
  }

  async findAllNotas(empresaId: string) {
    return this.notasRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC' },
    });
  }

  async createNotaCredito(empresaId: string, data: Record<string, any>) {
    const nota = this.notasRepo.create({ ...data, empresa_id: empresaId });
    return this.notasRepo.save(nota);
  }

  async deleteRecaudo(id: string, empresaId: string) {
    return this.recaudosRepo.delete({ id, empresa_id: empresaId });
  }

  async deleteNotaCredito(id: string, empresaId: string) {
    return this.notasRepo.delete({ id, empresa_id: empresaId });
  }

  async getEdadCartera(empresaId: string) {
    const result = await this.recaudosRepo.manager.query(`
      SELECT
        c.nombre AS cliente,
        f.consecutivo,
        f.fecha,
        f.fecha_vencimiento,
        f.total,
        f.saldo,
        CASE
          WHEN f.fecha_vencimiento >= CURRENT_DATE THEN 'vigente'
          WHEN CURRENT_DATE - f.fecha_vencimiento BETWEEN 1 AND 30 THEN '1-30 días'
          WHEN CURRENT_DATE - f.fecha_vencimiento BETWEEN 31 AND 60 THEN '31-60 días'
          WHEN CURRENT_DATE - f.fecha_vencimiento BETWEEN 61 AND 90 THEN '61-90 días'
          ELSE 'más de 90 días'
        END AS rango_vencimiento
      FROM facturas f
      INNER JOIN clientes c ON c.id = f.cliente_id
      WHERE f.empresa_id = $1 AND f.saldo > 0 AND f.estado != 'anulada'
      ORDER BY f.fecha_vencimiento ASC
    `, [empresaId]);
    return result;
  }
}
