import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Cotizacion, DetalleCotizacion } from './cotizacion.entity';
import { Factura, DetalleFactura } from '../facturacion/facturacion.entity';
import { CreateCotizacionDto, UpdateCotizacionDto } from './dto/create-cotizacion.dto';

@Injectable()
export class CotizacionesService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(Cotizacion) private readonly cotRepo: Repository<Cotizacion>,
    @InjectRepository(DetalleCotizacion) private readonly detRepo: Repository<DetalleCotizacion>,
  ) {}

  findAll(empresaId: string, tipoDocumento?: string, proveedorId?: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (tipoDocumento) where.tipo_documento = tipoDocumento;
    if (proveedorId) where.proveedor_id = proveedorId;
    if (clienteId) where.cliente_id = clienteId;
    return this.cotRepo.find({ where, relations: ['cliente', 'proveedor'], order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const c = await this.cotRepo.findOne({ where: { id, empresa_id: empresaId }, relations: ['cliente', 'proveedor'] });
    if (!c) throw new NotFoundException('Cotización no encontrada');
    return c;
  }

  async create(dto: CreateCotizacionDto) {
    const count = await this.cotRepo.count({ where: { empresa_id: dto.empresa_id } });
    const consecutivo = `COT-${String(count + 1).padStart(5, '0')}`;
    const { detalle, ...cotData } = dto;
    const cot = await this.cotRepo.save(this.cotRepo.create({ ...cotData, consecutivo, estado: 'borrador' }));

    if (detalle?.length) {
      let subtotal = 0;
      let iva = 0;
      for (const linea of detalle) {
        const lineaSubtotal = linea.cantidad * linea.precio_unitario;
        const lineaIva = lineaSubtotal * (linea.iva_pct || 19) / 100;
        subtotal += lineaSubtotal;
        iva += lineaIva;
        await this.detRepo.save(this.detRepo.create({
          empresa_id: dto.empresa_id,
          cotizacion_id: cot.id,
          producto_id: linea.producto_id,
          descripcion: linea.descripcion,
          cantidad: linea.cantidad,
          precio_unitario: linea.precio_unitario,
          iva_pct: linea.iva_pct || 19,
          subtotal: lineaSubtotal,
        }));
      }
      cot.subtotal = subtotal;
      cot.iva = iva;
      cot.total = subtotal + iva;
      await this.cotRepo.save(cot);
    }
    return cot;
  }

  async update(id: string, empresaId: string, dto: UpdateCotizacionDto) {
    await this.findOne(id, empresaId); await this.cotRepo.update(id, dto); return this.findOne(id, empresaId);
  }

  detalle(cotId: string, empresaId: string) {
    return this.detRepo.find({ where: { cotizacion_id: cotId, empresa_id: empresaId } });
  }

  async recalcularTotales(empresaId: string) {
    const cots = await this.cotRepo.find({ where: { empresa_id: empresaId } });
    let updated = 0;
    for (const cot of cots) {
      const detalles = await this.detRepo.find({ where: { cotizacion_id: cot.id, empresa_id: empresaId } });
      if (!detalles.length) continue;
      let subtotal = 0;
      let iva = 0;
      for (const d of detalles) {
        const ls = Number(d.cantidad) * Number(d.precio_unitario);
        subtotal += ls;
        iva += ls * Number(d.iva_pct || 19) / 100;
      }
      if (Number(cot.total) !== subtotal + iva) {
        await this.cotRepo.update(cot.id, { subtotal, iva, total: subtotal + iva });
        updated++;
      }
    }
    return { recalculadas: updated, total: cots.length };
  }

  async convertirAFactura(cotId: string, empresaId: string) {
    const cot = await this.cotRepo.findOne({ where: { id: cotId, empresa_id: empresaId } });
    if (!cot) throw new NotFoundException('Cotización no encontrada');
    if (cot.estado !== 'aprobada' && cot.estado !== 'borrador') throw new ConflictException('Solo cotizaciones en estado borrador o aprobada pueden convertirse en factura');

    const facturaRepo = this.ds.getRepository(Factura);
    const detFactRepo = this.ds.getRepository(DetalleFactura);

    const existing = await facturaRepo.findOne({ where: { cotizacion_origen_id: cotId, empresa_id: empresaId } });
    if (existing) throw new ConflictException(`Ya existe la factura ${existing.consecutivo} generada desde esta cotización`);

    const count = await facturaRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `FV-${String(count + 1).padStart(5, '0')}`;
    const hoy = new Date();
    const venc = new Date(hoy); venc.setDate(venc.getDate() + 30);

    const factura = await facturaRepo.save(facturaRepo.create({
      empresa_id: empresaId,
      consecutivo,
      tipo: 'venta',
      tipo_documento: 'venta',
      fecha: hoy,
      fecha_vencimiento: venc,
      cliente_id: cot.cliente_id,
      descripcion: `Generada desde cotización ${cot.consecutivo}`,
      subtotal: cot.subtotal,
      iva: cot.iva,
      total: cot.total,
      saldo: cot.total,
      estado: 'pendiente',
      moneda_codigo: cot.moneda_codigo || 'COP',
      tasa_cambio: cot.tasa_cambio || 1,
      cotizacion_origen_id: cotId,
    }));

    const detalles = await this.detRepo.find({ where: { cotizacion_id: cotId, empresa_id: empresaId } });
    for (const d of detalles) {
      const lineaSubtotal = Number(d.cantidad) * Number(d.precio_unitario);
      const lineaIva = lineaSubtotal * Number(d.iva_pct || 19) / 100;
      await detFactRepo.save(detFactRepo.create({
        empresa_id: empresaId,
        factura_id: factura.id,
        producto_id: d.producto_id,
        descripcion: d.descripcion,
        cantidad: d.cantidad,
        precio_unitario: d.precio_unitario,
        iva_pct: d.iva_pct || 19,
        subtotal: lineaSubtotal,
        iva: lineaIva,
        total: lineaSubtotal + lineaIva,
      }));
    }

    cot.estado = 'facturada';
    await this.cotRepo.save(cot);

    return { factura_id: factura.id, consecutivo: factura.consecutivo, total: factura.total };
  }

  async convertirAOS(cotId: string, empresaId: string) {
    const cot = await this.cotRepo.findOne({ where: { id: cotId, empresa_id: empresaId }, relations: ['cliente'] });
    if (!cot) throw new NotFoundException('Cotización no encontrada');
    if (!['aprobada', 'borrador'].includes(cot.estado)) throw new ConflictException('Solo cotizaciones aprobadas o borrador pueden generar OS');

    const osRepo = this.ds.getRepository('OrdenServicio');
    const clienteNombre = cot.cliente?.nombre || '';
    const count = await osRepo.count({ where: { empresa_id: empresaId } });
    const prefix = clienteNombre.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
    const consecutivo = `OS-${prefix}-${String(count + 1).padStart(4, '0')}`;

    const detalles = await this.detRepo.find({ where: { cotizacion_id: cotId, empresa_id: empresaId } });
    const descItems = detalles.map(d => d.descripcion).filter(Boolean).join(', ');

    const os = await osRepo.save(osRepo.create({
      empresa_id: empresaId,
      consecutivo,
      cliente_id: cot.cliente_id,
      cliente_nombre: clienteNombre,
      tipo_servicio: 'mantenimiento',
      descripcion: `Generada desde cotización ${cot.consecutivo}${descItems ? ': ' + descItems : ''}`,
      fecha_inicio: new Date().toISOString().slice(0, 10),
      estado: 'programada',
      prioridad: 'normal',
      costo_repuestos: Number(cot.subtotal) || 0,
      costo_total: Number(cot.total) || 0,
    }));

    return { os_id: os.id, consecutivo: os.consecutivo };
  }
}
