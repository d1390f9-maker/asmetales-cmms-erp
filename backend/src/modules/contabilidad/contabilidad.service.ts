import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { CuentaContable, AsientoContable, MovimientoContable } from './contabilidad.entity';
import { Empresa } from '../empresas/empresa.entity';
import { PaquetePais } from '../geografia/geografia.entity';

@Injectable()
export class ContabilidadService {
  constructor(
    private readonly ds: DataSource,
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

  async getBalancePrueba(empresaId: string) {
    const result = await this.movimientosRepo
      .createQueryBuilder('m')
      .select('m.cuenta_id', 'cuenta_id')
      .addSelect('c.codigo', 'codigo')
      .addSelect('c.nombre', 'nombre')
      .addSelect('c.tipo', 'tipo')
      .addSelect('c.naturaleza', 'naturaleza')
      .addSelect('c.nivel', 'nivel')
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
      .addGroupBy('c.nivel')
      .orderBy('c.codigo', 'ASC')
      .getRawMany();

    const filas = result.map((r: any) => {
      const debito = Number(r.total_debito) || 0;
      const credito = Number(r.total_credito) || 0;
      const saldo = r.naturaleza === 'debito' ? debito - credito : credito - debito;
      return { ...r, total_debito: debito, total_credito: credito, saldo };
    });

    const totales = filas.reduce((acc, f) => ({
      debito: acc.debito + f.total_debito,
      credito: acc.credito + f.total_credito,
    }), { debito: 0, credito: 0 });

    return { filas, totales, cuadre: Math.abs(totales.debito - totales.credito) < 0.01 };
  }

  async getLibroMayor(empresaId: string, cuentaId: string) {
    const cuenta = await this.cuentasRepo.findOne({ where: { id: cuentaId, empresa_id: empresaId } });
    if (!cuenta) return null;

    const movimientos = await this.movimientosRepo
      .createQueryBuilder('m')
      .select(['m.id', 'm.debito', 'm.credito', 'm.descripcion', 'm.tercero_id', 'm.created_at'])
      .addSelect('a.numero', 'asiento_numero')
      .addSelect('a.fecha', 'asiento_fecha')
      .addSelect('a.descripcion', 'asiento_descripcion')
      .addSelect('a.referencia', 'referencia')
      .innerJoin('asientos_contables', 'a', 'a.id = m.asiento_id AND a.estado = :estado', { estado: 'aprobado' })
      .where('m.cuenta_id = :cuentaId', { cuentaId })
      .andWhere('m.empresa_id = :empresaId', { empresaId })
      .orderBy('a.fecha', 'ASC')
      .addOrderBy('a.numero', 'ASC')
      .getRawMany();

    let saldoAcumulado = 0;
    const lineas = movimientos.map((m: any) => {
      const debito = Number(m.m_debito) || 0;
      const credito = Number(m.m_credito) || 0;
      saldoAcumulado += cuenta.naturaleza === 'debito' ? debito - credito : credito - debito;
      return {
        id: m.m_id,
        fecha: m.asiento_fecha,
        asiento: m.asiento_numero,
        referencia: m.referencia,
        descripcion: m.m_descripcion || m.asiento_descripcion,
        debito,
        credito,
        saldo: saldoAcumulado,
      };
    });

    return { cuenta: { id: cuenta.id, codigo: cuenta.codigo, nombre: cuenta.nombre, naturaleza: cuenta.naturaleza }, lineas };
  }

  async getBalanceGeneral(empresaId: string) {
    const balance = await this.getBalancePrueba(empresaId);

    const activos = balance.filas.filter((f: any) => f.tipo === 'activo');
    const pasivos = balance.filas.filter((f: any) => f.tipo === 'pasivo');
    const patrimonio = balance.filas.filter((f: any) => f.tipo === 'patrimonio');
    const ingresos = balance.filas.filter((f: any) => f.tipo === 'ingreso');
    const gastos = balance.filas.filter((f: any) => f.tipo === 'gasto');
    const costos = balance.filas.filter((f: any) => f.tipo === 'costo');

    const sumSaldo = (arr: any[]) => arr.reduce((s, f) => s + f.saldo, 0);

    return {
      activos: { cuentas: activos, total: sumSaldo(activos) },
      pasivos: { cuentas: pasivos, total: sumSaldo(pasivos) },
      patrimonio: { cuentas: patrimonio, total: sumSaldo(patrimonio) },
      resultado: {
        ingresos: sumSaldo(ingresos),
        gastos: sumSaldo(gastos),
        costos: sumSaldo(costos),
        utilidad: sumSaldo(ingresos) - sumSaldo(gastos) - sumSaldo(costos),
      },
      ecuacion_patrimonial: {
        activos: sumSaldo(activos),
        pasivos_mas_patrimonio: sumSaldo(pasivos) + sumSaldo(patrimonio),
        cuadra: Math.abs(sumSaldo(activos) - sumSaldo(pasivos) - sumSaldo(patrimonio)) < 0.01,
      },
    };
  }

  async inicializarPlanCuentasPais(empresaId: string) {
    const existing = await this.cuentasRepo.count({ where: { empresa_id: empresaId } });
    if (existing > 0) throw new ConflictException('El plan de cuentas ya tiene registros. Elimine las cuentas existentes primero.');

    const empresa = await this.ds.getRepository(Empresa).findOne({ where: { id: empresaId } });
    if (!empresa) throw new NotFoundException('Empresa no encontrada');
    const paisCodigo = empresa.pais_principal || 'CO';

    const paquete = await this.ds.getRepository(PaquetePais).findOne({
      where: { pais_codigo: paisCodigo, activo: true },
      order: { version: 'DESC' },
    });
    if (!paquete?.plan_cuentas_template?.length) throw new NotFoundException(`No hay template de plan de cuentas para ${paisCodigo}`);

    const cuentas: CuentaContable[] = [];
    for (const t of paquete.plan_cuentas_template) {
      cuentas.push(this.cuentasRepo.create({
        empresa_id: empresaId,
        codigo: t.codigo,
        nombre: t.nombre,
        tipo: t.tipo || 'subcuenta',
        naturaleza: t.naturaleza || 'debito',
        nivel: t.nivel || 1,
        activo: true,
      }));
    }
    await this.cuentasRepo.save(cuentas);
    return { pais: paisCodigo, cuentas_creadas: cuentas.length };
  }

  async getEstadoResultados(empresaId: string, desde?: string, hasta?: string) {
    const qb = this.movimientosRepo
      .createQueryBuilder('m')
      .select('c.tipo', 'tipo')
      .addSelect('c.codigo', 'codigo')
      .addSelect('c.nombre', 'nombre')
      .addSelect('SUM(m.debito)', 'total_debito')
      .addSelect('SUM(m.credito)', 'total_credito')
      .innerJoin('plan_cuentas', 'c', 'c.id = m.cuenta_id')
      .innerJoin('asientos_contables', 'a', 'a.id = m.asiento_id AND a.estado = :estado', { estado: 'aprobado' })
      .where('m.empresa_id = :empresaId', { empresaId })
      .andWhere('c.tipo IN (:...tipos)', { tipos: ['ingreso', 'costo', 'gasto'] });

    if (desde) qb.andWhere('a.fecha >= :desde', { desde });
    if (hasta) qb.andWhere('a.fecha <= :hasta', { hasta });

    const rows = await qb
      .groupBy('c.tipo').addGroupBy('c.codigo').addGroupBy('c.nombre')
      .orderBy('c.tipo', 'ASC').addOrderBy('c.codigo', 'ASC')
      .getRawMany();

    const sumByTipo = (tipo: string) => rows
      .filter((r: any) => r.tipo === tipo)
      .reduce((s, r: any) => {
        const nat = tipo === 'ingreso' ? Number(r.total_credito) - Number(r.total_debito) : Number(r.total_debito) - Number(r.total_credito);
        return s + nat;
      }, 0);

    const ingresos = sumByTipo('ingreso');
    const costos = sumByTipo('costo');
    const gastos = sumByTipo('gasto');
    const utilidad_bruta = ingresos - costos;
    const utilidad_operacional = utilidad_bruta - gastos;

    return {
      periodo: { desde: desde || 'inicio', hasta: hasta || 'actual' },
      detalle: rows.map((r: any) => ({
        tipo: r.tipo, codigo: r.codigo, nombre: r.nombre,
        debito: Number(r.total_debito), credito: Number(r.total_credito),
        saldo: r.tipo === 'ingreso' ? Number(r.total_credito) - Number(r.total_debito) : Number(r.total_debito) - Number(r.total_credito),
      })),
      resumen: { ingresos, costos, gastos, utilidad_bruta, utilidad_operacional },
    };
  }

  async getResumenFinanciero(empresaId: string) {
    const [balance, cuentas, asientos] = await Promise.all([
      this.getBalanceGeneral(empresaId),
      this.cuentasRepo.count({ where: { empresa_id: empresaId, activo: true } }),
      this.asientosRepo.count({ where: { empresa_id: empresaId } }),
    ]);
    const hoy = new Date();
    const mesActual = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, '0')}`;
    const edoResultados = await this.getEstadoResultados(empresaId, `${mesActual}-01`);

    return {
      cuentas_activas: cuentas,
      asientos_totales: asientos,
      balance_general: balance.ecuacion_patrimonial,
      resultado_mes: edoResultados.resumen,
    };
  }
}
