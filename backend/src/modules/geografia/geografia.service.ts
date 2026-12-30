import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import {
  Pais,
  Subdivision,
  Ciudad,
  Moneda,
  TasaCambio,
  EntidadLegal,
  PaquetePais,
} from './geografia.entity';

@Injectable()
export class GeografiaService {
  constructor(
    @InjectRepository(Pais) private paisRepo: Repository<Pais>,
    @InjectRepository(Subdivision) private subdivisionRepo: Repository<Subdivision>,
    @InjectRepository(Ciudad) private ciudadRepo: Repository<Ciudad>,
    @InjectRepository(Moneda) private monedaRepo: Repository<Moneda>,
    @InjectRepository(TasaCambio) private tasaRepo: Repository<TasaCambio>,
    @InjectRepository(EntidadLegal) private entidadLegalRepo: Repository<EntidadLegal>,
    @InjectRepository(PaquetePais) private paqueteRepo: Repository<PaquetePais>,
  ) {}

  // ── Países ────────────────────────────────────────────
  findPaises() {
    return this.paisRepo.find({ where: { activo: true }, order: { orden: 'ASC', nombre: 'ASC' } });
  }

  async findPais(codigo: string) {
    const p = await this.paisRepo.findOne({ where: { codigo } });
    if (!p) throw new NotFoundException(`País ${codigo} no encontrado`);
    return p;
  }

  // ── Subdivisiones ─────────────────────────────────────
  findSubdivisiones(paisCodigo: string) {
    return this.subdivisionRepo.find({
      where: { pais_codigo: paisCodigo, activo: true },
      order: { nombre: 'ASC' },
    });
  }

  // ── Ciudades ──────────────────────────────────────────
  findCiudades(paisCodigo: string, subdivisionCodigo?: string) {
    const where: any = { pais_codigo: paisCodigo, activo: true };
    if (subdivisionCodigo) where.subdivision_codigo = subdivisionCodigo;
    return this.ciudadRepo.find({ where, order: { nombre: 'ASC' } });
  }

  // ── Monedas ───────────────────────────────────────────
  findMonedas() {
    return this.monedaRepo.find({ where: { activo: true }, order: { codigo: 'ASC' } });
  }

  async findMoneda(codigo: string) {
    const m = await this.monedaRepo.findOne({ where: { codigo } });
    if (!m) throw new NotFoundException(`Moneda ${codigo} no encontrada`);
    return m;
  }

  // ── Tasas de cambio ───────────────────────────────────
  async getTasa(origen: string, destino: string, fecha?: Date) {
    if (origen === destino) return { tasa: 1, fecha: new Date(), fuente: 'identidad' };

    const f = fecha || new Date();
    const tasa = await this.tasaRepo.findOne({
      where: {
        moneda_origen: origen,
        moneda_destino: destino,
        fecha: LessThanOrEqual(f),
      },
      order: { fecha: 'DESC' },
    });

    if (!tasa) throw new NotFoundException(`Tasa ${origen}→${destino} no encontrada`);
    return tasa;
  }

  async convertir(monto: number, origen: string, destino: string, fecha?: Date) {
    const { tasa } = await this.getTasa(origen, destino, fecha);
    return { monto_original: monto, moneda_origen: origen, monto_convertido: +(monto * Number(tasa)).toFixed(2), moneda_destino: destino, tasa };
  }

  async crearTasa(data: Partial<TasaCambio>) {
    return this.tasaRepo.save(this.tasaRepo.create(data));
  }

  findTasas(origen: string, destino: string, limit = 30) {
    return this.tasaRepo.find({
      where: { moneda_origen: origen, moneda_destino: destino },
      order: { fecha: 'DESC' },
      take: limit,
    });
  }

  // ── Entidades legales ─────────────────────────────────
  findEntidadesLegales(empresaId: string) {
    return this.entidadLegalRepo.find({
      where: { empresa_id: empresaId },
      order: { es_principal: 'DESC', pais_codigo: 'ASC' },
    });
  }

  async findEntidadLegal(empresaId: string, id: string) {
    const e = await this.entidadLegalRepo.findOne({ where: { empresa_id: empresaId, id } });
    if (!e) throw new NotFoundException('Entidad legal no encontrada');
    return e;
  }

  async findEntidadLegalPorPais(empresaId: string, paisCodigo: string) {
    return this.entidadLegalRepo.findOne({ where: { empresa_id: empresaId, pais_codigo: paisCodigo } });
  }

  async createEntidadLegal(empresaId: string, data: Partial<EntidadLegal>) {
    const existing = await this.entidadLegalRepo.count({ where: { empresa_id: empresaId } });
    return this.entidadLegalRepo.save(this.entidadLegalRepo.create({
      ...data,
      empresa_id: empresaId,
      es_principal: existing === 0,
    }));
  }

  async updateEntidadLegal(empresaId: string, id: string, data: Partial<EntidadLegal>) {
    const e = await this.findEntidadLegal(empresaId, id);
    Object.assign(e, data);
    return this.entidadLegalRepo.save(e);
  }

  // ── Paquetes país ─────────────────────────────────────
  findPaquetes() {
    return this.paqueteRepo.find({ where: { activo: true }, order: { pais_codigo: 'ASC' } });
  }

  async findPaquete(paisCodigo: string) {
    const p = await this.paqueteRepo.findOne({
      where: { pais_codigo: paisCodigo, activo: true },
      order: { version: 'DESC' },
    });
    if (!p) throw new NotFoundException(`Paquete país ${paisCodigo} no encontrado`);
    return p;
  }

  async getImpuestos(paisCodigo: string) {
    const p = await this.findPaquete(paisCodigo);
    return p.impuestos;
  }

  async getRetenciones(paisCodigo: string) {
    const p = await this.findPaquete(paisCodigo);
    return p.retenciones;
  }

  async getPlanCuentasTemplate(paisCodigo: string) {
    const p = await this.findPaquete(paisCodigo);
    return p.plan_cuentas_template;
  }

  async getFacturacionElectronica(paisCodigo: string) {
    const p = await this.findPaquete(paisCodigo);
    return { pais: paisCodigo, ...p.facturacion_electronica };
  }

  async getRegulaciones(paisCodigo: string) {
    const p = await this.findPaquete(paisCodigo);
    return { pais: paisCodigo, ...p.regulaciones };
  }
}
