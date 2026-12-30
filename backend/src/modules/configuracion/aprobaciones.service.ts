import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FlujoAprobacion, SolicitudAprobacion } from './aprobaciones.entity';

@Injectable()
export class AprobacionesService {
  constructor(
    @InjectRepository(FlujoAprobacion)
    private readonly flujoRepo: Repository<FlujoAprobacion>,
    @InjectRepository(SolicitudAprobacion)
    private readonly solicitudRepo: Repository<SolicitudAprobacion>,
  ) {}

  async findFlujos(empresaId: string) {
    return this.flujoRepo.find({ where: { empresa_id: empresaId }, order: { entidad: 'ASC' } });
  }

  async getFlujo(empresaId: string, entidad: string) {
    return this.flujoRepo.findOne({ where: { empresa_id: empresaId, entidad } });
  }

  async upsertFlujo(empresaId: string, entidad: string, data: Partial<FlujoAprobacion>) {
    let flujo = await this.flujoRepo.findOne({ where: { empresa_id: empresaId, entidad } });
    if (flujo) {
      Object.assign(flujo, data);
    } else {
      flujo = this.flujoRepo.create({ ...data, empresa_id: empresaId, entidad });
    }
    return this.flujoRepo.save(flujo);
  }

  async crearSolicitud(empresaId: string, entidad: string, entidadId: string, solicitanteId: string, monto?: number) {
    const flujo = await this.flujoRepo.findOne({ where: { empresa_id: empresaId, entidad, activo: true } });
    if (!flujo || flujo.pasos.length === 0) return { requiere_aprobacion: false };

    const solicitud = this.solicitudRepo.create({
      empresa_id: empresaId,
      entidad,
      entidad_id: entidadId,
      solicitante_id: solicitanteId,
      monto,
      paso_actual: 0,
      estado: 'pendiente',
      historial: [],
    });
    const saved = await this.solicitudRepo.save(solicitud);
    return { requiere_aprobacion: true, solicitud_id: saved.id };
  }

  async aprobar(empresaId: string, solicitudId: string, aprobadorId: string, comentario?: string) {
    const sol = await this.solicitudRepo.findOne({ where: { id: solicitudId, empresa_id: empresaId } });
    if (!sol) throw new NotFoundException('Solicitud no encontrada');
    if (sol.estado !== 'pendiente') throw new BadRequestException('Solicitud no está pendiente');

    const flujo = await this.flujoRepo.findOne({ where: { empresa_id: empresaId, entidad: sol.entidad } });
    if (!flujo) throw new NotFoundException('Flujo no encontrado');

    sol.historial.push({
      paso: sol.paso_actual,
      aprobador_id: aprobadorId,
      accion: 'aprobado',
      comentario,
      fecha: new Date().toISOString(),
    });

    if (sol.paso_actual + 1 >= flujo.pasos.length) {
      sol.estado = 'aprobado';
    } else {
      sol.paso_actual += 1;
    }

    return this.solicitudRepo.save(sol);
  }

  async rechazar(empresaId: string, solicitudId: string, aprobadorId: string, comentario?: string) {
    const sol = await this.solicitudRepo.findOne({ where: { id: solicitudId, empresa_id: empresaId } });
    if (!sol) throw new NotFoundException('Solicitud no encontrada');
    if (sol.estado !== 'pendiente') throw new BadRequestException('Solicitud no está pendiente');

    sol.historial.push({
      paso: sol.paso_actual,
      aprobador_id: aprobadorId,
      accion: 'rechazado',
      comentario,
      fecha: new Date().toISOString(),
    });
    sol.estado = 'rechazado';

    return this.solicitudRepo.save(sol);
  }

  async findSolicitudes(empresaId: string, entidad?: string, estado?: string) {
    const where: any = { empresa_id: empresaId };
    if (entidad) where.entidad = entidad;
    if (estado) where.estado = estado;
    return this.solicitudRepo.find({ where, order: { created_at: 'DESC' } });
  }

  async findSolicitud(empresaId: string, id: string) {
    const sol = await this.solicitudRepo.findOne({ where: { id, empresa_id: empresaId } });
    if (!sol) throw new NotFoundException('Solicitud no encontrada');
    return sol;
  }
}
