import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { OrdenServicio, HoraServicio, RepuestoServicio } from './ordenes-servicio.entity';
import { Inventario, MovimientoInventario } from '../inventario/inventario.entity';
import { Factura, DetalleFactura } from '../facturacion/facturacion.entity';

@Injectable()
export class OrdenesServicioService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(OrdenServicio) private ordenRepo: Repository<OrdenServicio>,
    @InjectRepository(HoraServicio) private horaRepo: Repository<HoraServicio>,
    @InjectRepository(RepuestoServicio) private repuestoRepo: Repository<RepuestoServicio>,
    @InjectRepository(Inventario) private invRepo: Repository<Inventario>,
    @InjectRepository(MovimientoInventario) private movRepo: Repository<MovimientoInventario>,
  ) {}

  findAll(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.ordenRepo.find({ where, order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const o = await this.ordenRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!o) throw new NotFoundException('Orden de servicio no encontrada');
    return o;
  }

  async getResumen(empresaId: string) {
    const todas = await this.ordenRepo.find({ where: { empresa_id: empresaId } });
    const porEstado: Record<string, number> = {};
    const porTipo: Record<string, number> = {};
    let ingresoFacturado = 0;
    let costoTotal = 0;

    for (const o of todas) {
      porEstado[o.estado] = (porEstado[o.estado] || 0) + 1;
      porTipo[o.tipo_servicio] = (porTipo[o.tipo_servicio] || 0) + 1;
      costoTotal += Number(o.costo_total) || 0;
      if (o.estado === 'facturada') ingresoFacturado += Number(o.costo_total) || 0;
    }

    return {
      total: todas.length,
      por_estado: Object.entries(porEstado).map(([estado, total]) => ({ estado, total })),
      por_tipo: Object.entries(porTipo).map(([tipo, total]) => ({ tipo, total })),
      activas: (porEstado['programada'] || 0) + (porEstado['en_ejecucion'] || 0),
      completadas: porEstado['completada'] || 0,
      facturadas: porEstado['facturada'] || 0,
      ingreso_facturado: ingresoFacturado,
      costo_total: costoTotal,
    };
  }

  async findOneDetalle(id: string, empresaId: string) {
    const orden = await this.findOne(id, empresaId);
    const horas = await this.horaRepo.find({ where: { orden_servicio_id: id, empresa_id: empresaId }, order: { fecha: 'ASC' } });
    const repuestos = await this.repuestoRepo.find({ where: { orden_servicio_id: id, empresa_id: empresaId } });
    return { ...orden, horas, repuestos };
  }

  async create(empresaId: string, dto: any) {
    const clienteNombre = dto.cliente_nombre || 'GEN';
    const prefix = clienteNombre.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, 'X');
    const count = await this.ordenRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `OS-${prefix}-${String(count + 1).padStart(4, '0')}`;

    const orden = this.ordenRepo.create({ ...dto, empresa_id: empresaId, consecutivo });
    return this.ordenRepo.save(orden);
  }

  async update(id: string, empresaId: string, dto: Partial<any>) {
    await this.findOne(id, empresaId);
    await this.ordenRepo.update({ id, empresa_id: empresaId }, dto);
    return this.findOne(id, empresaId);
  }

  async cambiarEstado(id: string, empresaId: string, estado: string) {
    const orden = await this.findOne(id, empresaId);
    const trans: Record<string, string[]> = {
      programada: ['en_ejecucion', 'cancelada'],
      en_ejecucion: ['completada', 'cancelada'],
      completada: ['facturada'],
    };
    if (!trans[orden.estado]?.includes(estado)) {
      throw new BadRequestException(`No se puede pasar de ${orden.estado} a ${estado}`);
    }

    if (estado === 'facturada') {
      const factura = await this.generarFacturaDesdeOS(orden, empresaId);
      orden.factura_id = factura.id;
    }

    orden.estado = estado;
    return this.ordenRepo.save(orden);
  }

  private async generarFacturaDesdeOS(orden: OrdenServicio, empresaId: string) {
    const facturaRepo = this.ds.getRepository(Factura);
    const detFactRepo = this.ds.getRepository(DetalleFactura);

    const count = await facturaRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `FV-${String(count + 1).padStart(5, '0')}`;
    const hoy = new Date();
    const venc = new Date(hoy); venc.setDate(venc.getDate() + 30);

    const costoManoObra = Number(orden.costo_mano_obra) || 0;
    const costoRepuestos = Number(orden.costo_repuestos) || 0;
    const costoHospedaje = Number(orden.costo_hospedaje) || 0;
    const costoTransporte = Number(orden.costo_transporte) || 0;
    const subtotal = costoManoObra + costoRepuestos + costoHospedaje + costoTransporte;
    const iva = subtotal * 0.19;
    const total = subtotal + iva;

    const factura = await facturaRepo.save(facturaRepo.create({
      empresa_id: empresaId,
      consecutivo,
      tipo: 'servicio',
      tipo_documento: 'venta',
      fecha: hoy,
      fecha_vencimiento: venc,
      cliente_id: orden.cliente_id,
      descripcion: `Orden de servicio ${orden.consecutivo} - ${orden.tipo_servicio}`,
      subtotal,
      iva_pct: 19,
      iva,
      total,
      saldo: total,
      estado: 'pendiente',
    }));

    if (costoManoObra > 0) {
      await detFactRepo.save(detFactRepo.create({
        empresa_id: empresaId,
        factura_id: factura.id,
        descripcion: `Mano de obra - ${orden.consecutivo}`,
        cantidad: 1,
        precio_unitario: costoManoObra,
        iva_pct: 19,
        subtotal: costoManoObra,
        iva: costoManoObra * 0.19,
        total: costoManoObra * 1.19,
      }));
    }
    if (costoRepuestos > 0) {
      await detFactRepo.save(detFactRepo.create({
        empresa_id: empresaId,
        factura_id: factura.id,
        descripcion: `Repuestos - ${orden.consecutivo}`,
        cantidad: 1,
        precio_unitario: costoRepuestos,
        iva_pct: 19,
        subtotal: costoRepuestos,
        iva: costoRepuestos * 0.19,
        total: costoRepuestos * 1.19,
      }));
    }
    if (costoHospedaje > 0) {
      await detFactRepo.save(detFactRepo.create({
        empresa_id: empresaId,
        factura_id: factura.id,
        descripcion: `Hospedaje ${orden.dias_hospedaje || 0} días - ${orden.consecutivo}${orden.hotel_nombre ? ` (${orden.hotel_nombre})` : ''}`,
        cantidad: 1,
        precio_unitario: costoHospedaje,
        iva_pct: 19,
        subtotal: costoHospedaje,
        iva: costoHospedaje * 0.19,
        total: costoHospedaje * 1.19,
      }));
    }
    if (costoTransporte > 0) {
      await detFactRepo.save(detFactRepo.create({
        empresa_id: empresaId,
        factura_id: factura.id,
        descripcion: `Transporte - ${orden.consecutivo}`,
        cantidad: 1,
        precio_unitario: costoTransporte,
        iva_pct: 19,
        subtotal: costoTransporte,
        iva: costoTransporte * 0.19,
        total: costoTransporte * 1.19,
      }));
    }
    return factura;
  }

  async registrarHoras(ordenId: string, empresaId: string, dto: any) {
    await this.findOne(ordenId, empresaId);
    const hora = this.horaRepo.create({ ...dto, empresa_id: empresaId, orden_servicio_id: ordenId });
    const saved = await this.horaRepo.save(hora);
    await this.recalcularCostos(ordenId, empresaId);
    return saved;
  }

  async registrarRepuesto(ordenId: string, empresaId: string, dto: any) {
    await this.findOne(ordenId, empresaId);
    const subtotal = Number(dto.cantidad) * Number(dto.costo_unitario);
    const rep = this.repuestoRepo.create({ ...dto, subtotal, empresa_id: empresaId, orden_servicio_id: ordenId });
    const saved = await this.repuestoRepo.save(rep);

    if (dto.producto_id) {
      await this.deducirInventario(empresaId, dto.producto_id, dto.cantidad, dto.costo_unitario, ordenId, 'OS');
    }

    await this.recalcularCostos(ordenId, empresaId);
    return saved;
  }

  private async deducirInventario(empresaId: string, productoId: string, cantidad: number, costoUnitario: number, refId: string, refTipo: string) {
    const inv = await this.invRepo.findOne({ where: { empresa_id: empresaId, producto_id: productoId } });
    if (inv) {
      inv.cantidad = Number(inv.cantidad) - Number(cantidad);
      await this.invRepo.save(inv);
    }
    await this.movRepo.save(this.movRepo.create({
      empresa_id: empresaId,
      producto_id: productoId,
      tipo: 'salida',
      cantidad: Number(cantidad),
      costo_unitario: Number(costoUnitario),
      referencia: refTipo,
      referencia_id: refId,
      observaciones: `Consumo en ${refTipo} ${refId.substring(0, 8)}`,
    }));
  }

  private async recalcularCostos(ordenId: string, empresaId: string) {
    const orden = await this.ordenRepo.findOne({ where: { id: ordenId, empresa_id: empresaId } });
    if (!orden) return;

    const horas = await this.horaRepo.find({ where: { orden_servicio_id: ordenId, empresa_id: empresaId } });
    const repuestos = await this.repuestoRepo.find({ where: { orden_servicio_id: ordenId, empresa_id: empresaId } });

    const horasReales = horas.reduce((s, h) => s + Number(h.horas), 0);
    const costoManoObra = horas.reduce((s, h) => s + Number(h.horas) * Number(h.valor_hora), 0);
    const costoRepuestos = repuestos.reduce((s, r) => s + Number(r.subtotal), 0);
    const costoHospedaje = Number(orden.costo_hospedaje || 0);
    const costoTransporte = Number(orden.costo_transporte || 0);
    const costoViaticos = Number(orden.costo_viaticos || 0);

    await this.ordenRepo.update({ id: ordenId }, {
      horas_reales: horasReales,
      costo_mano_obra: Math.round(costoManoObra),
      costo_repuestos: Math.round(costoRepuestos),
      costo_total: Math.round(costoManoObra + costoRepuestos + costoHospedaje + costoTransporte + costoViaticos),
    });
  }

  async historicoEquipo(activoId: string, empresaId: string) {
    return this.ordenRepo.find({
      where: { empresa_id: empresaId, activo_id: activoId },
      order: { fecha_inicio: 'DESC' },
    });
  }

  async historicoCliente(clienteId: string, empresaId: string) {
    return this.ordenRepo.find({
      where: { empresa_id: empresaId, cliente_id: clienteId },
      order: { fecha_inicio: 'DESC' },
    });
  }

  async consumoRepuestosEquipo(activoId: string, empresaId: string) {
    const ordenes = await this.ordenRepo.find({
      where: { empresa_id: empresaId, activo_id: activoId },
      select: ['id', 'consecutivo', 'fecha_inicio', 'tipo_servicio', 'servicio_todo_costo'],
    });
    if (!ordenes.length) return { activo_id: activoId, total_consumo: 0, repuestos: [] };

    const ordenIds = ordenes.map(o => o.id);
    const repuestos = await this.repuestoRepo.createQueryBuilder('r')
      .where('r.empresa_id = :empresaId', { empresaId })
      .andWhere('r.orden_servicio_id IN (:...ordenIds)', { ordenIds })
      .orderBy('r.created_at', 'DESC')
      .getMany();

    const ordenMap = new Map(ordenes.map(o => [o.id, o]));
    const items = repuestos.map(r => {
      const os = ordenMap.get(r.orden_servicio_id);
      return { ...r, os_consecutivo: os?.consecutivo, os_fecha: os?.fecha_inicio, os_tipo: os?.tipo_servicio, todo_costo: os?.servicio_todo_costo };
    });

    return { activo_id: activoId, total_consumo: items.reduce((s, r) => s + Number(r.subtotal), 0), repuestos: items };
  }

  async consumoRepuestosCliente(clienteId: string, empresaId: string) {
    const ordenes = await this.ordenRepo.find({
      where: { empresa_id: empresaId, cliente_id: clienteId },
      select: ['id', 'consecutivo', 'fecha_inicio', 'tipo_servicio', 'activo_nombre', 'servicio_todo_costo'],
    });
    if (!ordenes.length) return { cliente_id: clienteId, total_consumo: 0, repuestos: [] };

    const ordenIds = ordenes.map(o => o.id);
    const repuestos = await this.repuestoRepo.createQueryBuilder('r')
      .where('r.empresa_id = :empresaId', { empresaId })
      .andWhere('r.orden_servicio_id IN (:...ordenIds)', { ordenIds })
      .orderBy('r.created_at', 'DESC')
      .getMany();

    const ordenMap = new Map(ordenes.map(o => [o.id, o]));
    const items = repuestos.map(r => {
      const os = ordenMap.get(r.orden_servicio_id);
      return { ...r, os_consecutivo: os?.consecutivo, os_fecha: os?.fecha_inicio, equipo: os?.activo_nombre, todo_costo: os?.servicio_todo_costo };
    });

    return { cliente_id: clienteId, total_consumo: items.reduce((s, r) => s + Number(r.subtotal), 0), repuestos: items };
  }
}
