import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as ExcelJS from 'exceljs';
import { Factura, DetalleFactura, ResolucionDian } from './facturacion.entity';
import { AutoContabilizacionService } from '../contabilidad/auto-contabilizacion.service';

@Injectable()
export class FacturacionService {
  constructor(
    @InjectRepository(Factura) private facturasRepo: Repository<Factura>,
    @InjectRepository(DetalleFactura) private detallesRepo: Repository<DetalleFactura>,
    @InjectRepository(ResolucionDian) private resolucionesRepo: Repository<ResolucionDian>,
    private readonly autoContabilizacion: AutoContabilizacionService,
  ) {}

  async findAllFacturas(empresaId: string, tipoDocumento?: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (tipoDocumento) where.tipo_documento = tipoDocumento;
    if (clienteId) where.cliente_id = clienteId;
    return this.facturasRepo.find({
      where,
      relations: ['proveedor'],
      order: { fecha: 'DESC', consecutivo: 'DESC' },
    });
  }

  async findFacturaById(id: string, empresaId: string) {
    return this.facturasRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async createFactura(empresaId: string, data: Record<string, any>) {
    const tasa = Number(data.tasa_cambio) || 1;
    if (tasa !== 1 && data.total != null) {
      data.total_moneda_reporte = +(Number(data.total) * tasa).toFixed(2);
    }
    const factura = this.facturasRepo.create({ ...data, empresa_id: empresaId });
    const saved = await this.facturasRepo.save(factura);

    try {
      await this.autoContabilizacion.contabilizarFacturaVenta(empresaId, saved);
    } catch (_) { /* no bloquear si falta alguna cuenta PUC */ }

    return saved;
  }

  async updateFactura(id: string, empresaId: string, data: Record<string, any>) {
    await this.facturasRepo.update({ id, empresa_id: empresaId }, data);
    return this.findFacturaById(id, empresaId);
  }

  async findDetallesByFactura(facturaId: string, empresaId: string) {
    return this.detallesRepo.find({
      where: { factura_id: facturaId, empresa_id: empresaId },
    });
  }

  async createDetalle(empresaId: string, data: Record<string, any>) {
    const detalle = this.detallesRepo.create({ ...data, empresa_id: empresaId });
    return this.detallesRepo.save(detalle);
  }

  async findAllResoluciones(empresaId: string) {
    return this.resolucionesRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha_resolucion: 'DESC' },
    });
  }

  async createResolucion(empresaId: string, data: Record<string, any>) {
    const res = this.resolucionesRepo.create({ ...data, empresa_id: empresaId });
    return this.resolucionesRepo.save(res);
  }

  async deleteFactura(id: string, empresaId: string) {
    return this.facturasRepo.delete({ id, empresa_id: empresaId });
  }

  async getResumenFacturacion(empresaId: string) {
    const result = await this.facturasRepo
      .createQueryBuilder('f')
      .select('f.estado', 'estado')
      .addSelect('COUNT(*)', 'cantidad')
      .addSelect('SUM(f.total)', 'total')
      .addSelect('SUM(f.saldo)', 'saldo_pendiente')
      .where('f.empresa_id = :empresaId', { empresaId })
      .groupBy('f.estado')
      .getRawMany();
    return result;
  }

  async exportFacturasExcel(empresaId: string): Promise<Buffer> {
    const facturas = await this.facturasRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC' },
    });
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Facturas');

    ws.columns = [
      { header: 'Consecutivo', key: 'consecutivo', width: 15 },
      { header: 'Fecha', key: 'fecha', width: 12 },
      { header: 'Vencimiento', key: 'fecha_vencimiento', width: 12 },
      { header: 'Tipo', key: 'tipo_documento', width: 10 },
      { header: 'Descripción', key: 'descripcion', width: 30 },
      { header: 'Subtotal', key: 'subtotal', width: 15 },
      { header: 'IVA', key: 'iva', width: 12 },
      { header: 'Total', key: 'total', width: 15 },
      { header: 'Saldo', key: 'saldo', width: 15 },
      { header: 'Estado', key: 'estado', width: 12 },
      { header: 'Moneda', key: 'moneda_codigo', width: 8 },
    ];

    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2563EB' } };

    for (const f of facturas) {
      ws.addRow({
        ...f,
        subtotal: Number(f.subtotal),
        iva: Number(f.iva),
        total: Number(f.total),
        saldo: Number(f.saldo),
      });
    }

    ['subtotal', 'iva', 'total', 'saldo'].forEach(k => {
      ws.getColumn(k).numFmt = '#,##0';
    });

    return Buffer.from(await wb.xlsx.writeBuffer());
  }
}
