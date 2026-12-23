import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegistroHoras, Compensatorio, RecargoHorasExtra, ConfiguracionEquipo } from './registro-horas.entity';

@Injectable()
export class RegistroHorasService {
  constructor(
    @InjectRepository(RegistroHoras) private readonly horasRepo: Repository<RegistroHoras>,
    @InjectRepository(Compensatorio) private readonly compRepo: Repository<Compensatorio>,
    @InjectRepository(RecargoHorasExtra) private readonly recRepo: Repository<RecargoHorasExtra>,
    @InjectRepository(ConfiguracionEquipo) private readonly confRepo: Repository<ConfiguracionEquipo>,
  ) {}

  findAllHoras(empresaId: string) {
    return this.horasRepo.find({ where: { empresa_id: empresaId }, order: { fecha_hora_inicio: 'DESC' } });
  }

  findAllCompensatorios(empresaId: string) {
    return this.compRepo.find({ where: { empresa_id: empresaId }, order: { fecha_salida: 'DESC' } });
  }

  findAllRecargos(empresaId: string) {
    return this.recRepo.find({ where: { empresa_id: empresaId }, order: { concepto: 'ASC' } });
  }

  findAllConfiguraciones(empresaId: string) {
    return this.confRepo.find({ where: { empresa_id: empresaId }, order: { fecha_registro: 'DESC' } });
  }

  async resumen(empresaId: string) {
    const horas = await this.horasRepo.count({ where: { empresa_id: empresaId } });
    const compensatorios = await this.compRepo.count({ where: { empresa_id: empresaId } });
    const recargos = await this.recRepo.count({ where: { empresa_id: empresaId } });
    const configuraciones = await this.confRepo.count({ where: { empresa_id: empresaId } });

    const totalHoras = await this.horasRepo
      .createQueryBuilder('rh')
      .select('COALESCE(SUM(rh.horas_trabajadas), 0)', 'total')
      .where('rh.empresa_id = :empresaId', { empresaId })
      .getRawOne();

    return { registros: horas, compensatorios, recargos, configuraciones, total_horas_trabajadas: Number(totalHoras.total) };
  }
}
