import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentaBancaria, MovimientoBancario } from './tesoreria.entity';

@Injectable()
export class TesoreriaService {
  constructor(
    @InjectRepository(CuentaBancaria) private cuentasRepo: Repository<CuentaBancaria>,
    @InjectRepository(MovimientoBancario) private movimientosRepo: Repository<MovimientoBancario>,
  ) {}

  async findAllCuentas(empresaId: string) {
    return this.cuentasRepo.find({
      where: { empresa_id: empresaId },
      order: { banco: 'ASC' },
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

  async findMovimientos(cuentaId: string, empresaId: string) {
    return this.movimientosRepo.find({
      where: { cuenta_bancaria_id: cuentaId, empresa_id: empresaId },
      order: { fecha: 'DESC' },
    });
  }

  async createMovimiento(empresaId: string, data: Record<string, any>) {
    const mov = this.movimientosRepo.create({ ...data, empresa_id: empresaId });
    return this.movimientosRepo.save(mov);
  }

  async deleteCuenta(id: string, empresaId: string) {
    return this.cuentasRepo.delete({ id, empresa_id: empresaId });
  }

  async getResumenTesoreria(empresaId: string) {
    const cuentas = await this.cuentasRepo.find({
      where: { empresa_id: empresaId, activo: true },
    });

    const totalDisponible = cuentas.reduce((sum, c) => sum + Number(c.saldo), 0);

    return {
      cuentas_activas: cuentas.length,
      total_disponible: totalDisponible,
      cuentas: cuentas.map(c => ({
        id: c.id,
        banco: c.banco,
        tipo_cuenta: c.tipo_cuenta,
        numero_cuenta: c.numero_cuenta,
        saldo: Number(c.saldo),
      })),
    };
  }
}
