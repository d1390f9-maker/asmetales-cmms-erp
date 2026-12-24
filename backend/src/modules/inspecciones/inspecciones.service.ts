import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Inspeccion360, DetalleInspeccion360 } from './inspeccion.entity';
import { Activo } from '../activos/activo.entity';
import { Cotizacion } from '../cotizaciones/cotizacion.entity';
import { OrdenTrabajo } from '../ordenes-trabajo/orden-trabajo.entity';
import { CreateInspeccionDto, UpdateEstadoDto } from './dto/create-inspeccion.dto';

@Injectable()
export class InspeccionesService {
  constructor(
    @InjectRepository(Inspeccion360) private repo: Repository<Inspeccion360>,
    @InjectRepository(DetalleInspeccion360) private detalleRepo: Repository<DetalleInspeccion360>,
    @InjectRepository(Activo) private activoRepo: Repository<Activo>,
    @InjectRepository(Cotizacion) private cotRepo: Repository<Cotizacion>,
    @InjectRepository(OrdenTrabajo) private otRepo: Repository<OrdenTrabajo>,
  ) {}

  findAll(empresaId: string, activoId?: string, clienteId?: string) {
    const where: any = { empresa_id: empresaId };
    if (activoId) where.activo_id = activoId;
    if (clienteId) where.cliente_id = clienteId;
    return this.repo.find({
      where,
      relations: ['activo', 'cliente'],
      order: { fecha_inspeccion: 'DESC' },
    });
  }

  async findOne(id: string, empresaId: string) {
    const inspeccion = await this.repo.findOne({
      where: { id, empresa_id: empresaId },
      relations: ['activo', 'cliente', 'detalles'],
    });
    if (!inspeccion) throw new NotFoundException('Inspección no encontrada');
    if (inspeccion.detalles) {
      inspeccion.detalles.sort((a, b) => a.orden - b.orden);
    }
    return inspeccion;
  }

  async create(dto: CreateInspeccionDto, empresaId: string) {
    const activo = await this.activoRepo.findOne({
      where: { id: dto.activo_id, empresa_id: empresaId },
    });
    if (!activo) throw new BadRequestException('Activo no encontrado');

    const count = await this.repo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `INS-${String(count + 1).padStart(5, '0')}`;

    const inspeccion = this.repo.create({
      ...dto,
      empresa_id: empresaId,
      consecutivo,
      cliente_id: dto.cliente_id || activo.cliente_id,
      horas_equipo: dto.horas_equipo || activo.horometro || 0,
      detalles: dto.detalles?.map((d, i) => ({
        ...d,
        empresa_id: empresaId,
        orden: d.orden ?? i,
      })),
    });
    return this.repo.save(inspeccion);
  }

  async updateEstado(id: string, dto: UpdateEstadoDto, empresaId: string) {
    const inspeccion = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!inspeccion) throw new NotFoundException('Inspección no encontrada');
    inspeccion.estado = dto.estado;
    return this.repo.save(inspeccion);
  }

  async updateDetalle(id: string, detalleId: string, body: Partial<DetalleInspeccion360>, empresaId: string) {
    const detalle = await this.detalleRepo.findOne({
      where: { id: detalleId, inspeccion_id: id, empresa_id: empresaId },
    });
    if (!detalle) throw new NotFoundException('Detalle no encontrado');
    Object.assign(detalle, body);
    return this.detalleRepo.save(detalle);
  }

  async addDetalle(id: string, body: any, empresaId: string) {
    const inspeccion = await this.repo.findOne({ where: { id, empresa_id: empresaId } });
    if (!inspeccion) throw new NotFoundException('Inspección no encontrada');
    const detalle = this.detalleRepo.create({
      ...body,
      empresa_id: empresaId,
      inspeccion_id: id,
    });
    return this.detalleRepo.save(detalle);
  }

  async calcularCalificacion(id: string, empresaId: string) {
    const inspeccion = await this.findOne(id, empresaId);
    if (!inspeccion.detalles?.length) return inspeccion;

    const evaluados = inspeccion.detalles.filter(d => d.estado !== 'na');
    if (!evaluados.length) return inspeccion;

    const puntajes: Record<string, number> = { bueno: 10, regular: 5, malo: 2, critico: 0 };
    const total = evaluados.reduce((sum, d) => sum + (puntajes[d.estado] ?? 5), 0);
    const calificacion = Math.round((total / (evaluados.length * 10)) * 100) / 10;

    let estadoGeneral = 'Bueno';
    if (calificacion < 3) estadoGeneral = 'Crítico';
    else if (calificacion < 5) estadoGeneral = 'Deficiente';
    else if (calificacion < 7) estadoGeneral = 'Regular';
    else if (calificacion < 9) estadoGeneral = 'Aceptable';

    inspeccion.calificacion_global = calificacion;
    inspeccion.estado_general = estadoGeneral;
    return this.repo.save(inspeccion);
  }

  async getPlantilla(activoId: string, empresaId: string) {
    const activo = await this.activoRepo.findOne({
      where: { id: activoId, empresa_id: empresaId },
    });
    if (!activo) throw new BadRequestException('Activo no encontrado');

    const categorias = [
      { categoria: 'Motor', puntos: ['Estado general del motor', 'Nivel de aceite', 'Fugas de aceite', 'Filtro de aire', 'Filtro de aceite', 'Correas y mangueras', 'Sistema de escape', 'RPM en vacío'] },
      { categoria: 'Sistema Hidráulico', puntos: ['Nivel de aceite hidráulico', 'Cilindros hidráulicos', 'Mangueras y conexiones', 'Filtros hidráulicos', 'Presión del sistema', 'Fugas visibles'] },
      { categoria: 'Sistema Eléctrico', puntos: ['Estado de batería', 'Alternador / carga', 'Cableado general', 'Luces e indicadores', 'Panel de instrumentos', 'Sensores y alarmas'] },
      { categoria: 'Tren de Rodaje / Rodamiento', puntos: ['Cadenas / orugas / llantas', 'Rodillos / sprokets', 'Tensión de cadena', 'Desgaste general', 'Pernos y sujeciones'] },
      { categoria: 'Estructura / Chasis', puntos: ['Cabina / ROPS', 'Pines y bujes', 'Soldaduras y fisuras', 'Pintura y corrosión', 'Accesos y escaleras'] },
      { categoria: 'Sistema de Frenos', puntos: ['Freno de servicio', 'Freno de estacionamiento', 'Nivel de líquido de frenos', 'Discos / zapatas'] },
      { categoria: 'Implementos / Accesorios', puntos: ['Balde / cuchara / cuchilla', 'Dientes y puntas', 'Brazos y articulaciones', 'Sistema de giro', 'Estabilizadores'] },
      { categoria: 'Seguridad', puntos: ['Extintor', 'Cinturón de seguridad', 'Espejos retrovisores', 'Alarma de retroceso', 'Señalización', 'Kit antiderrames'] },
    ];

    const detalles = categorias.flatMap((cat, ci) =>
      cat.puntos.map((punto, pi) => ({
        categoria: cat.categoria,
        punto_inspeccion: punto,
        estado: 'na',
        orden: ci * 100 + pi,
      })),
    );

    return {
      activo: { id: activo.id, codigo: activo.codigo, nombre: activo.nombre, marca: activo.marca, modelo: activo.modelo },
      horas_equipo: activo.horometro || 0,
      detalles,
    };
  }

  async generarReporte(id: string, empresaId: string) {
    const insp = await this.findOne(id, empresaId);
    if (!['completada', 'reportada', 'cotizada', 'en_ot'].includes(insp.estado)) {
      throw new BadRequestException('La inspección debe estar completada para generar reporte');
    }
    const detalles = insp.detalles || [];
    const evaluados = detalles.filter(d => d.estado !== 'na');
    const conAccion = evaluados.filter(d => d.requiere_accion);
    return {
      inspeccion: insp,
      resumen: {
        total_puntos: detalles.length,
        evaluados: evaluados.length,
        buenos: evaluados.filter(d => d.estado === 'bueno').length,
        regulares: evaluados.filter(d => d.estado === 'regular').length,
        malos: evaluados.filter(d => d.estado === 'malo').length,
        criticos: evaluados.filter(d => d.estado === 'critico').length,
        calificacion: insp.calificacion_global,
        estado_general: insp.estado_general,
      },
      acciones_requeridas: conAccion.map(d => ({
        categoria: d.categoria,
        punto: d.punto_inspeccion,
        estado: d.estado,
        accion: d.accion_recomendada,
      })),
    };
  }

  async convertirACotizacion(id: string, empresaId: string) {
    const insp = await this.findOne(id, empresaId);
    if (!['completada', 'reportada'].includes(insp.estado)) {
      throw new BadRequestException('La inspección debe estar completada o reportada');
    }
    const detallesAccion = (insp.detalles || []).filter(d => d.requiere_accion);
    if (detallesAccion.length === 0) {
      throw new BadRequestException('No hay puntos que requieran acción para cotizar');
    }
    const cotCount = await this.cotRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `COT-${String(cotCount + 1).padStart(5, '0')}`;
    const cot = this.cotRepo.create({
      consecutivo,
      empresa_id: empresaId,
      cliente_id: insp.cliente_id,
      fecha: new Date(),
      vigencia: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      estado: 'borrador',
      observaciones: `Generada desde Inspección 360° ${insp.consecutivo}`,
      subtotal: 0,
    });
    const savedCot = await this.cotRepo.save(cot);
    insp.cotizacion_id = savedCot.id;
    insp.estado = 'cotizada';
    await this.repo.save(insp);
    return savedCot;
  }

  async convertirAOT(id: string, empresaId: string) {
    const insp = await this.findOne(id, empresaId);
    if (insp.estado !== 'cotizada') {
      throw new BadRequestException('La inspección debe estar cotizada primero');
    }
    const otCount = await this.otRepo.count({ where: { empresa_id: empresaId } });
    const consecutivo = `OT-${String(otCount + 1).padStart(5, '0')}`;
    const ot = this.otRepo.create({
      consecutivo,
      empresa_id: empresaId,
      activo_id: insp.activo_id,
      cliente_id: insp.cliente_id,
      tipo: 'correctivo',
      subtipo: 'inspeccion_360',
      descripcion: `OT generada desde Inspección 360° ${insp.consecutivo}`,
      estado: 'abierta',
      prioridad: insp.estado_general === 'Crítico' ? 'alta' : 'normal',
      horometro_apertura: Math.round(Number(insp.horas_equipo)),
    });
    const savedOt = await this.otRepo.save(ot);
    insp.ot_id = savedOt.id;
    insp.estado = 'en_ot';
    await this.repo.save(insp);
    return savedOt;
  }

  async getResumen(empresaId: string) {
    const total = await this.repo.count({ where: { empresa_id: empresaId } });
    const completadas = await this.repo.count({ where: { empresa_id: empresaId, estado: 'completada' } });
    const borradores = await this.repo.count({ where: { empresa_id: empresaId, estado: 'borrador' } });
    const cotizadas = await this.repo.count({ where: { empresa_id: empresaId, estado: 'cotizada' } });
    return { total, completadas, borradores, cotizadas };
  }
}
