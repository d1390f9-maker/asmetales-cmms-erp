import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from '../clientes/cliente.entity';
import { Cotizacion } from '../cotizaciones/cotizacion.entity';
import { Factura } from '../facturacion/facturacion.entity';
import { Remision } from '../remisiones/remision.entity';
import { OcCliente } from '../oc-clientes/oc-cliente.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { Inspeccion360 } from '../inspecciones/inspeccion.entity';

@Injectable()
export class PortalClienteService {
  constructor(
    @InjectRepository(Cliente) private readonly clienteRepo: Repository<Cliente>,
    @InjectRepository(Cotizacion) private readonly cotizacionRepo: Repository<Cotizacion>,
    @InjectRepository(Factura) private readonly facturaRepo: Repository<Factura>,
    @InjectRepository(Remision) private readonly remisionRepo: Repository<Remision>,
    @InjectRepository(OcCliente) private readonly ocRepo: Repository<OcCliente>,
    @InjectRepository(OrdenTrabajo) private readonly otRepo: Repository<OrdenTrabajo>,
    @InjectRepository(Inspeccion360) private readonly inspeccionRepo: Repository<Inspeccion360>,
  ) {}

  private async verificarYObtenerCliente(token: string): Promise<Cliente> {
    if (!token) throw new UnauthorizedException('Token requerido');
    const cliente = await this.clienteRepo.findOne({
      where: { token_acceso: token, activo: true },
    });
    if (!cliente) throw new UnauthorizedException('Token inválido o cliente inactivo');
    return cliente;
  }

  async verificar(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return {
      id: c.id,
      nombre: c.nombre,
      nit: c.nit,
      contacto: c.contacto,
      email: c.email,
      telefono: c.telefono,
      ciudad: c.ciudad,
      pais: c.pais,
    };
  }

  async getOrdenesTrabajo(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.otRepo.find({
      where: { cliente_id: c.id },
      order: { created_at: 'DESC' },
    });
  }

  async getCotizaciones(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.cotizacionRepo.find({
      where: { cliente_id: c.id },
      order: { fecha: 'DESC' },
    });
  }

  async getFacturas(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.facturaRepo.find({
      where: { cliente_id: c.id },
      order: { fecha: 'DESC' },
    });
  }

  async getRemisiones(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.remisionRepo.find({
      where: { cliente_id: c.id },
      order: { fecha: 'DESC' },
    });
  }

  async getOcClientes(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.ocRepo.find({
      where: { cliente_id: c.id },
      order: { fecha: 'DESC' },
    });
  }

  async getInspecciones(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    return this.inspeccionRepo.find({
      where: { cliente_id: c.id },
      order: { created_at: 'DESC' },
    });
  }

  async getResumen(token: string) {
    const c = await this.verificarYObtenerCliente(token);
    const [ots, cotizaciones, facturas, remisiones, oc, inspecciones] = await Promise.all([
      this.otRepo.count({ where: { cliente_id: c.id } }),
      this.cotizacionRepo.count({ where: { cliente_id: c.id } }),
      this.facturaRepo.count({ where: { cliente_id: c.id } }),
      this.remisionRepo.count({ where: { cliente_id: c.id } }),
      this.ocRepo.count({ where: { cliente_id: c.id } }),
      this.inspeccionRepo.count({ where: { cliente_id: c.id } }),
    ]);
    return { ordenes_trabajo: ots, cotizaciones, facturas, remisiones, ordenes_compra: oc, inspecciones };
  }
}
