import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentaContable, AsientoContable, MovimientoContable } from './contabilidad.entity';

@Injectable()
export class ContabilidadService {
  constructor(
    @InjectRepository(CuentaContable) private cuentasRepo: Repository<CuentaContable>,
    @InjectRepository(AsientoContable) private asientosRepo: Repository<AsientoContable>,
    @InjectRepository(MovimientoContable) private movimientosRepo: Repository<MovimientoContable>,
  ) {}

  async findAllCuentas(empresaId: string) {
    return this.cuentasRepo.find({
      where: { empresa_id: empresaId },
      order: { codigo: 'ASC' },
    });
  }

  async findCuentaById(id: string, empresaId: string) {
    return this.cuentasRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async createCuenta(empresaId: string, data: Record<string, any>) {
    const cuenta = this.cuentasRepo.create({ ...data, empresa_id: empresaId });
    return this.cuentasRepo.save(cuenta);
  }

  async updateCuenta(id: string, empresaId: string, data: Record<string, any>) {
    await this.cuentasRepo.update({ id, empresa_id: empresaId }, data);
    return this.findCuentaById(id, empresaId);
  }

  async findAllAsientos(empresaId: string) {
    return this.asientosRepo.find({
      where: { empresa_id: empresaId },
      order: { fecha: 'DESC', numero: 'DESC' },
    });
  }

  async findAsientoById(id: string, empresaId: string) {
    return this.asientosRepo.findOne({ where: { id, empresa_id: empresaId } });
  }

  async createAsiento(empresaId: string, data: Record<string, any>) {
    const asiento = this.asientosRepo.create({ ...data, empresa_id: empresaId });
    return this.asientosRepo.save(asiento);
  }

  async findMovimientosByAsiento(asientoId: string, empresaId: string) {
    return this.movimientosRepo.find({
      where: { asiento_id: asientoId, empresa_id: empresaId },
      relations: ['cuenta'],
    });
  }

  async createMovimiento(empresaId: string, data: Record<string, any>) {
    const mov = this.movimientosRepo.create({ ...data, empresa_id: empresaId });
    return this.movimientosRepo.save(mov);
  }

  async deleteCuenta(id: string, empresaId: string) {
    return this.cuentasRepo.delete({ id, empresa_id: empresaId });
  }

  async deleteAsiento(id: string, empresaId: string) {
    return this.asientosRepo.delete({ id, empresa_id: empresaId });
  }

  async getBalanceGeneral(empresaId: string) {
    const result = await this.movimientosRepo
      .createQueryBuilder('m')
      .select('m.cuenta_id', 'cuenta_id')
      .addSelect('c.codigo', 'codigo')
      .addSelect('c.nombre', 'nombre')
      .addSelect('c.tipo', 'tipo')
      .addSelect('c.naturaleza', 'naturaleza')
      .addSelect('SUM(m.debito)', 'total_debito')
      .addSelect('SUM(m.credito)', 'total_credito')
      .innerJoin('plan_cuentas', 'c', 'c.id = m.cuenta_id')
      .innerJoin('asientos_contables', 'a', 'a.id = m.asiento_id AND a.estado = :estado', { estado: 'aprobado' })
      .where('m.empresa_id = :empresaId', { empresaId })
      .groupBy('m.cuenta_id')
      .addGroupBy('c.codigo')
      .addGroupBy('c.nombre')
      .addGroupBy('c.tipo')
      .addGroupBy('c.naturaleza')
      .orderBy('c.codigo', 'ASC')
      .getRawMany();

    return result.map((r: any) => ({
      ...r,
      saldo: r.naturaleza === 'debito'
        ? Number(r.total_debito) - Number(r.total_credito)
        : Number(r.total_credito) - Number(r.total_debito),
    }));
  }
}
