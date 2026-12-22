import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CuentaContable, AsientoContable, MovimientoContable } from './contabilidad.entity';

@Injectable()
export class AutoContabilizacionService {
  constructor(
    @InjectRepository(CuentaContable) private cuentasRepo: Repository<CuentaContable>,
    @InjectRepository(AsientoContable) private asientosRepo: Repository<AsientoContable>,
    @InjectRepository(MovimientoContable) private movimientosRepo: Repository<MovimientoContable>,
  ) {}

  async contabilizarFacturaVenta(empresaId: string, factura: {
    id: string; consecutivo: string; fecha: Date | string;
    subtotal: number; iva: number; retefuente: number; reteiva: number; reteica: number;
    total: number; cliente_id: string; descripcion?: string;
  }) {
    const nextNum = await this.getNextAsientoNumero(empresaId);

    const asiento = this.asientosRepo.create({
      empresa_id: empresaId,
      numero: nextNum,
      fecha: factura.fecha,
      tipo: 'diario',
      descripcion: `Factura de venta ${factura.consecutivo} - ${factura.descripcion || ''}`,
      estado: 'aprobado',
      referencia: `FV-${factura.consecutivo}`,
    });
    const saved = await this.asientosRepo.save(asiento);

    const movimientos: Partial<MovimientoContable>[] = [];

    // 1130 Cuentas por cobrar (débito = total)
    const cxc = await this.findCuentaByCodigo(empresaId, '1305');
    if (cxc) {
      movimientos.push({
        empresa_id: empresaId,
        asiento_id: saved.id,
        cuenta_id: cxc.id,
        debito: Number(factura.total),
        credito: 0,
        descripcion: `CxC ${factura.consecutivo}`,
        tercero_id: factura.cliente_id,
      });
    }

    // 4135 Ingresos por servicios (crédito = subtotal)
    const ingresos = await this.findCuentaByCodigo(empresaId, '4135');
    if (ingresos) {
      movimientos.push({
        empresa_id: empresaId,
        asiento_id: saved.id,
        cuenta_id: ingresos.id,
        debito: 0,
        credito: Number(factura.subtotal),
        descripcion: `Ingreso ${factura.consecutivo}`,
      });
    }

    // 2408 IVA por pagar (crédito)
    if (Number(factura.iva) > 0) {
      const ivaCuenta = await this.findCuentaByCodigo(empresaId, '2408');
      if (ivaCuenta) {
        movimientos.push({
          empresa_id: empresaId,
          asiento_id: saved.id,
          cuenta_id: ivaCuenta.id,
          debito: 0,
          credito: Number(factura.iva),
          descripcion: `IVA ${factura.consecutivo}`,
        });
      }
    }

    // 1355 Retefuente a favor (débito, reduce CxC)
    if (Number(factura.retefuente) > 0) {
      const reteCuenta = await this.findCuentaByCodigo(empresaId, '1355');
      if (reteCuenta) {
        movimientos.push({
          empresa_id: empresaId,
          asiento_id: saved.id,
          cuenta_id: reteCuenta.id,
          debito: Number(factura.retefuente),
          credito: 0,
          descripcion: `Retefuente ${factura.consecutivo}`,
        });
      }
    }

    // 1357 ReteIVA a favor (débito)
    if (Number(factura.reteiva) > 0) {
      const reteivaCuenta = await this.findCuentaByCodigo(empresaId, '1357');
      if (reteivaCuenta) {
        movimientos.push({
          empresa_id: empresaId,
          asiento_id: saved.id,
          cuenta_id: reteivaCuenta.id,
          debito: Number(factura.reteiva),
          credito: 0,
          descripcion: `ReteIVA ${factura.consecutivo}`,
        });
      }
    }

    if (movimientos.length > 0) {
      await this.movimientosRepo.save(movimientos.map(m => this.movimientosRepo.create(m)));
    }

    return { asiento_id: saved.id, movimientos_creados: movimientos.length };
  }

  async contabilizarRecaudo(empresaId: string, recaudo: {
    factura_consecutivo: string; fecha: Date | string;
    valor: number; medio_pago: string; cliente_id: string;
  }) {
    const nextNum = await this.getNextAsientoNumero(empresaId);

    const asiento = this.asientosRepo.create({
      empresa_id: empresaId,
      numero: nextNum,
      fecha: recaudo.fecha,
      tipo: 'diario',
      descripcion: `Recaudo factura ${recaudo.factura_consecutivo}`,
      estado: 'aprobado',
      referencia: `RC-${recaudo.factura_consecutivo}`,
    });
    const saved = await this.asientosRepo.save(asiento);

    const movimientos: Partial<MovimientoContable>[] = [];

    // 1110 Bancos (débito = valor recaudo)
    const bancos = await this.findCuentaByCodigo(empresaId, '1110');
    if (bancos) {
      movimientos.push({
        empresa_id: empresaId,
        asiento_id: saved.id,
        cuenta_id: bancos.id,
        debito: Number(recaudo.valor),
        credito: 0,
        descripcion: `Recaudo ${recaudo.factura_consecutivo} - ${recaudo.medio_pago}`,
      });
    }

    // 1305 CxC (crédito = valor recaudo)
    const cxc = await this.findCuentaByCodigo(empresaId, '1305');
    if (cxc) {
      movimientos.push({
        empresa_id: empresaId,
        asiento_id: saved.id,
        cuenta_id: cxc.id,
        debito: 0,
        credito: Number(recaudo.valor),
        descripcion: `Abono CxC ${recaudo.factura_consecutivo}`,
        tercero_id: recaudo.cliente_id,
      });
    }

    if (movimientos.length > 0) {
      await this.movimientosRepo.save(movimientos.map(m => this.movimientosRepo.create(m)));
    }

    return { asiento_id: saved.id, movimientos_creados: movimientos.length };
  }

  private async findCuentaByCodigo(empresaId: string, codigo: string): Promise<CuentaContable | null> {
    return this.cuentasRepo.findOne({
      where: { empresa_id: empresaId, codigo },
    });
  }

  private async getNextAsientoNumero(empresaId: string): Promise<number> {
    const last = await this.asientosRepo.findOne({
      where: { empresa_id: empresaId },
      order: { numero: 'DESC' },
    });
    return (last?.numero || 0) + 1;
  }
}
