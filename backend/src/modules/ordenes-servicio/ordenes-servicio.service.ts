import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrdenServicio, HoraServicio, RepuestoServicio } from './ordenes-servicio.entity';

@Injectable()
export class OrdenesServicioService {
  constructor(
    @InjectRepository(OrdenServicio) private ordenRepo: Repository<OrdenServicio>,
    @InjectRepository(HoraServicio) private horaRepo: Repository<HoraServicio>,
    @InjectRepository(RepuestoServicio) private repuestoRepo: Repository<RepuestoServicio>,
  ) {}

  findAll(empresaId: string) {
    return this.ordenRepo.find({ where: { empresa_id: empresaId }, order: { created_at: 'DESC' } });
  }

  async findOne(id: string, empresaId: string) {
    const o = await this.ordenRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!o) throw new NotFoundException('Orden de servicio no encontrada');
    return o;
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
    orden.estado = estado;
    return this.ordenRepo.save(orden);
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
    await this.recalcularCostos(ordenId, empresaId);
    return saved;
  }

  private async recalcularCostos(ordenId: string, empresaId: string) {
    const horas = await this.horaRepo.find({ where: { orden_servicio_id: ordenId, empresa_id: empresaId } });
    const repuestos = await this.repuestoRepo.find({ where: { orden_servicio_id: ordenId, empresa_id: empresaId } });

    const horasReales = horas.reduce((s, h) => s + Number(h.horas), 0);
    const costoManoObra = horas.reduce((s, h) => s + Number(h.horas) * Number(h.valor_hora), 0);
    const costoRepuestos = repuestos.reduce((s, r) => s + Number(r.subtotal), 0);

    await this.ordenRepo.update({ id: ordenId }, {
      horas_reales: horasReales,
      costo_mano_obra: Math.round(costoManoObra),
      costo_repuestos: Math.round(costoRepuestos),
      costo_total: Math.round(costoManoObra + costoRepuestos),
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
}
