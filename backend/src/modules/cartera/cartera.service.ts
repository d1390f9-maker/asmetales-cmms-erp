import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Recaudo, NotaCredito } from './cartera.entity';
import { Factura } from '../facturacion/facturacion.entity';
import { AutoContabilizacionService } from '../contabilidad/auto-contabilizacion.service';

@Injectable()
export class CarteraService {
  constructor(
    @InjectRepository(Recaudo) private recaudosRepo: Repository<Recaudo>,
    @InjectRepository(NotaCredito) private notasRepo: Repository<NotaCredito>,
    @InjectRepository(Factura) private facturasRepo: Repository<Factura>,
    private readonly autoContabilizacion: AutoContabilizacionService,
  ) {}

  async findAllRecaudos(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.recaudosRepo.find({ where, order: { fecha: 'DESC' } });
  }

  async createRecaudo(empresaId: string, data: Record<string, any>) {
    const recaudo = this.recaudosRepo.create({ ...data, empresa_id: empresaId });
    const saved = await this.recaudosRepo.save(recaudo);

    if (saved.factura_id) {
      const factura = await this.facturasRepo.findOne({
        where: { id: saved.factura_id, empresa_id: empresaId },
      });
      if (factura) {
        const nuevoSaldo = Math.max(0, Number(factura.saldo) - Number(saved.valor));
        await this.facturasRepo.update(
          { id: factura.id, empresa_id: empresaId },
          { saldo: nuevoSaldo, estado: nuevoSaldo <= 0 ? 'pagada' : 'parcial' },
        );

        try {
          await this.autoContabilizacion.contabilizarRecaudo(empresaId, {
            factura_consecutivo: factura.consecutivo,
            fecha: saved.fecha,
            valor: Number(saved.valor),
            medio_pago: saved.medio_pago,
            cliente_id: saved.cliente_id,
          });
        } catch (_) { /* no bloquear si falta cuenta PUC */ }
      }
    }

    return saved;
  }

  async findAllNotas(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.notasRepo.find({ where, order: { fecha: 'DESC' } });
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

  async getEdadCartera(empresaId: string, clienteId?: string) {
    let query = `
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
      WHERE f.empresa_id = $1 AND f.saldo > 0 AND f.estado != 'anulada'`;
    const params: any[] = [empresaId];
    if (clienteId) {
      query += ` AND f.cliente_id = $2`;
      params.push(clienteId);
    }
    query += ` ORDER BY f.fecha_vencimiento ASC`;
    return this.recaudosRepo.manager.query(query, params);
  }
}
