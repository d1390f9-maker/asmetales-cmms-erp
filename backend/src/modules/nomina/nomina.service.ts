import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado, Nomina, DetalleNomina } from './nomina.entity';

const SMMLV_2024 = 1300000;
const AUX_TRANSPORTE_2024 = 162000;
const SALUD_PCT = 0.04;
const PENSION_PCT = 0.04;

@Injectable()
export class NominaService {
  constructor(
    @InjectRepository(Empleado) private empleadosRepo: Repository<Empleado>,
    @InjectRepository(Nomina) private nominasRepo: Repository<Nomina>,
    @InjectRepository(DetalleNomina) private detallesRepo: Repository<DetalleNomina>,
  ) {}

  findAllEmpleados(empresaId: string) {
    return this.empleadosRepo.find({ where: { empresa_id: empresaId }, order: { nombre: 'ASC' } });
  }

  async findEmpleado(id: string, empresaId: string) {
    const e = await this.empleadosRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!e) throw new NotFoundException('Empleado no encontrado');
    return e;
  }

  createEmpleado(empresaId: string, data: Record<string, any>) {
    return this.empleadosRepo.save(this.empleadosRepo.create({ ...data, empresa_id: empresaId }));
  }

  async updateEmpleado(id: string, empresaId: string, data: Record<string, any>) {
    await this.empleadosRepo.update({ id, empresa_id: empresaId }, data);
    return this.findEmpleado(id, empresaId);
  }

  async deleteEmpleado(id: string, empresaId: string) {
    return this.empleadosRepo.delete({ id, empresa_id: empresaId });
  }

  findAllNominas(empresaId: string) {
    return this.nominasRepo.find({ where: { empresa_id: empresaId }, order: { anio: 'DESC', mes: 'DESC', quincena: 'DESC' } });
  }

  async createNomina(empresaId: string, data: Record<string, any>) {
    const nomina = this.nominasRepo.create({ ...data, empresa_id: empresaId, estado: 'borrador' });
    const saved = await this.nominasRepo.save(nomina);

    const empleados = await this.empleadosRepo.find({ where: { empresa_id: empresaId, activo: true } });

    const detalles = empleados.map(emp => {
      const salario = Number(emp.salario_base);
      const auxTransporte = emp.auxilio_transporte && salario <= 2 * SMMLV_2024 ? AUX_TRANSPORTE_2024 : 0;
      const totalDevengado = salario + auxTransporte;
      const baseCotizacion = salario;
      const saludEmp = Math.round(baseCotizacion * SALUD_PCT);
      const pensionEmp = Math.round(baseCotizacion * PENSION_PCT);
      const totalDeducciones = saludEmp + pensionEmp;
      const neto = totalDevengado - totalDeducciones;

      return this.detallesRepo.create({
        empresa_id: empresaId,
        nomina_id: saved.id,
        empleado_id: emp.id,
        salario_base: salario,
        auxilio_transporte: auxTransporte,
        dias_trabajados: 30,
        total_devengado: totalDevengado,
        salud_empleado: saludEmp,
        pension_empleado: pensionEmp,
        total_deducciones: totalDeducciones,
        neto_pagar: neto,
      });
    });

    if (detalles.length > 0) {
      await this.detallesRepo.save(detalles);
    }

    const totalDev = detalles.reduce((s, d) => s + Number(d.total_devengado), 0);
    const totalDed = detalles.reduce((s, d) => s + Number(d.total_deducciones), 0);
    const totalNeto = detalles.reduce((s, d) => s + Number(d.neto_pagar), 0);

    saved.total_devengado = totalDev;
    saved.total_deducciones = totalDed;
    saved.total_neto = totalNeto;
    await this.nominasRepo.save(saved);

    return { ...saved, empleados_liquidados: detalles.length };
  }

  async getDetalleNomina(nominaId: string, empresaId: string) {
    return this.detallesRepo.find({
      where: { nomina_id: nominaId, empresa_id: empresaId },
      relations: ['empleado'],
      order: { empleado: { nombre: 'ASC' } },
    });
  }

  async updateDetalle(detalleId: string, empresaId: string, data: Record<string, any>) {
    const detalle = await this.detallesRepo.findOne({ where: { id: detalleId, empresa_id: empresaId } });
    if (!detalle) throw new NotFoundException('Detalle no encontrado');

    const dias = data.dias_trabajados ?? detalle.dias_trabajados;
    const horasExtras = data.horas_extras ?? detalle.horas_extras;
    const otrosDev = data.otros_devengados ?? detalle.otros_devengados;
    const otrosDesc = data.otros_descuentos ?? detalle.otros_descuentos;

    const salarioProporcional = Math.round(Number(detalle.salario_base) * dias / 30);
    const valorHorasExtras = Math.round((Number(detalle.salario_base) / 240) * 1.25 * horasExtras);
    const totalDevengado = salarioProporcional + Number(detalle.auxilio_transporte) + valorHorasExtras + Number(otrosDev);
    const baseCotizacion = salarioProporcional + valorHorasExtras;
    const saludEmp = Math.round(baseCotizacion * SALUD_PCT);
    const pensionEmp = Math.round(baseCotizacion * PENSION_PCT);
    const totalDeducciones = saludEmp + pensionEmp + Number(otrosDesc);
    const neto = totalDevengado - totalDeducciones;

    await this.detallesRepo.update({ id: detalleId }, {
      dias_trabajados: dias,
      horas_extras: horasExtras,
      valor_horas_extras: valorHorasExtras,
      otros_devengados: Number(otrosDev),
      otros_descuentos: Number(otrosDesc),
      total_devengado: totalDevengado,
      salud_empleado: saludEmp,
      pension_empleado: pensionEmp,
      total_deducciones: totalDeducciones,
      neto_pagar: neto,
    });

    await this.recalcularTotalesNomina(detalle.nomina_id, empresaId);
    return this.detallesRepo.findOne({ where: { id: detalleId }, relations: ['empleado'] });
  }

  async aprobarNomina(nominaId: string, empresaId: string) {
    const nomina = await this.nominasRepo.findOne({ where: { id: nominaId, empresa_id: empresaId } });
    if (!nomina) throw new NotFoundException('Nómina no encontrada');
    nomina.estado = 'aprobada';
    return this.nominasRepo.save(nomina);
  }

  private async recalcularTotalesNomina(nominaId: string, empresaId: string) {
    const detalles = await this.detallesRepo.find({ where: { nomina_id: nominaId, empresa_id: empresaId } });
    const totalDev = detalles.reduce((s, d) => s + Number(d.total_devengado), 0);
    const totalDed = detalles.reduce((s, d) => s + Number(d.total_deducciones), 0);
    const totalNeto = detalles.reduce((s, d) => s + Number(d.neto_pagar), 0);
    await this.nominasRepo.update({ id: nominaId }, {
      total_devengado: totalDev,
      total_deducciones: totalDed,
      total_neto: totalNeto,
    });
  }
}
