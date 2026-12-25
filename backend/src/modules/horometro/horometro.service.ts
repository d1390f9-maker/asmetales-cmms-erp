import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LecturaHorometro } from './horometro.entity';
import { Activo } from '../activos/activo.entity';
import { CreateLecturaHorometroDto } from './dto/create-lectura-horometro.dto';

@Injectable()
export class HorometroService {
  constructor(
    @InjectRepository(LecturaHorometro) private repo: Repository<LecturaHorometro>,
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
  ) {}

  findAll(empresaId: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({
      where,
      relations: ['activo', 'cliente'],
      order: { fecha_lectura: 'DESC' },
    });
  }

  findByActivo(activoId: string, empresaId: string) {
    return this.repo.find({
      where: { activo_id: activoId, empresa_id: empresaId },
      order: { fecha_lectura: 'DESC' },
    });
  }

  async create(dto: CreateLecturaHorometroDto, empresaId: string) {
    const activo = await this.activoRepo.findOne({
      where: { id: dto.activo_id, empresa_id: empresaId },
    });
    if (!activo) throw new BadRequestException('Activo no encontrado');

    const ultimaLectura = await this.repo.findOne({
      where: { activo_id: dto.activo_id, empresa_id: empresaId },
      order: { fecha_lectura: 'DESC' },
    });

    const horasAnteriores = ultimaLectura ? Number(ultimaLectura.horas_actuales) : activo.horometro || 0;
    const fechaAnterior = ultimaLectura ? ultimaLectura.fecha_lectura : null;

    if (dto.horas_actuales < horasAnteriores) {
      throw new BadRequestException(
        `La lectura (${dto.horas_actuales}h) no puede ser menor a la anterior (${horasAnteriores}h)`,
      );
    }

    let promedioDiario: number | null = null;
    if (fechaAnterior) {
      const fechaNueva = new Date(dto.fecha_lectura);
      const diffMs = fechaNueva.getTime() - new Date(fechaAnterior).getTime();
      const diffDias = diffMs / (1000 * 60 * 60 * 24);
      if (diffDias > 0) {
        promedioDiario = Math.round(((dto.horas_actuales - horasAnteriores) / diffDias) * 100) / 100;
        if (promedioDiario > 20) {
          throw new BadRequestException(
            `Promedio diario (${promedioDiario}h/día) supera el máximo permitido de 20h/día`,
          );
        }
      }
    }

    const lectura = this.repo.create({
      activo_id: dto.activo_id,
      horas_actuales: dto.horas_actuales,
      fecha_lectura: new Date(dto.fecha_lectura),
      observaciones: dto.observaciones,
      registrado_por: dto.registrado_por,
      empresa_id: empresaId,
      cliente_id: dto.cliente_id || activo.cliente_id,
      horas_anteriores: horasAnteriores,
      fecha_anterior: fechaAnterior,
      promedio_diario: promedioDiario,
    } as Partial<LecturaHorometro>);
    const saved = await this.repo.save(lectura);

    await this.activoRepo.update(
      { id: dto.activo_id, empresa_id: empresaId },
      { horometro: Math.round(dto.horas_actuales) },
    );

    return saved;
  }

  async getResumen(empresaId: string, clienteId?: string) {
    const qb = this.repo
      .createQueryBuilder('l')
      .select('l.activo_id', 'activo_id')
      .addSelect('a.nombre', 'equipo')
      .addSelect('c.nombre', 'cliente')
      .addSelect('MAX(l.horas_actuales)', 'horas_actuales')
      .addSelect('MAX(l.fecha_lectura)', 'ultima_lectura')
      .addSelect('AVG(l.promedio_diario)', 'promedio_diario')
      .addSelect('COUNT(l.id)', 'total_lecturas')
      .innerJoin('l.activo', 'a')
      .leftJoin('l.cliente', 'c')
      .where('l.empresa_id = :empresaId', { empresaId });
    if (clienteId) qb.andWhere('l.cliente_id = :clienteId', { clienteId });
    qb.groupBy('l.activo_id')
      .addGroupBy('a.nombre')
      .addGroupBy('c.nombre')
      .orderBy('MAX(l.fecha_lectura)', 'DESC');
    return qb.getRawMany();
  }
}
