import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Plan, Suscripcion, ModuloCatalogo, AuditLog } from './licencia.entity';
import {
  CreatePlanDto,
  UpdatePlanDto,
  CreateSuscripcionDto,
  UpdateSuscripcionDto,
} from './dto/licencias.dto';

@Injectable()
export class LicenciasService {
  constructor(
    @InjectRepository(Plan)
    private readonly planRepo: Repository<Plan>,
    @InjectRepository(Suscripcion)
    private readonly suscripcionRepo: Repository<Suscripcion>,
    @InjectRepository(ModuloCatalogo)
    private readonly moduloRepo: Repository<ModuloCatalogo>,
    @InjectRepository(AuditLog)
    private readonly auditRepo: Repository<AuditLog>,
  ) {}

  // ── Plans ────────────────────────────────────────────

  async findAllPlanes() {
    return this.planRepo.find({ where: { activo: true }, order: { orden: 'ASC' } });
  }

  async findPlan(id: string) {
    const plan = await this.planRepo.findOne({ where: { id } });
    if (!plan) throw new NotFoundException('Plan no encontrado');
    return plan;
  }

  async createPlan(dto: CreatePlanDto) {
    return this.planRepo.save(this.planRepo.create(dto));
  }

  async updatePlan(id: string, dto: UpdatePlanDto) {
    const plan = await this.findPlan(id);
    Object.assign(plan, dto);
    return this.planRepo.save(plan);
  }

  // ── Suscripciones ────────────────────────────────────

  async findSuscripcionesByEmpresa(empresaId: string) {
    return this.suscripcionRepo.find({
      where: { empresa_id: empresaId },
      relations: ['plan'],
      order: { created_at: 'DESC' },
    });
  }

  async findSuscripcionActiva(empresaId: string) {
    return this.suscripcionRepo.findOne({
      where: { empresa_id: empresaId, estado: 'activa' },
      relations: ['plan'],
    });
  }

  async createSuscripcion(dto: CreateSuscripcionDto) {
    const plan = await this.findPlan(dto.plan_id);
    const suscripcion = this.suscripcionRepo.create({
      ...dto,
      monto_mensual: dto.monto_mensual ?? plan.precio_suscripcion_mensual,
    });
    return this.suscripcionRepo.save(suscripcion);
  }

  async updateSuscripcion(id: string, dto: UpdateSuscripcionDto) {
    const sub = await this.suscripcionRepo.findOne({ where: { id } });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');
    Object.assign(sub, dto);
    return this.suscripcionRepo.save(sub);
  }

  // ── Módulos catálogo ─────────────────────────────────

  async findAllModulos() {
    return this.moduloRepo.find({ where: { activo: true }, order: { orden: 'ASC' } });
  }

  async getModulosHabilitados(empresaId: string): Promise<string[]> {
    const sub = await this.findSuscripcionActiva(empresaId);
    if (!sub) return [];
    const planModulos = sub.plan?.modulos_incluidos || [];
    const adicionales = sub.modulos_adicionales || [];
    const all = [...new Set([...planModulos, ...adicionales])];
    const { CLAVE_LEGACY_MAP } = require('./seed-planes');
    const reverseLegacy = Object.fromEntries(Object.entries(CLAVE_LEGACY_MAP).map(([k, v]) => [v, k]));
    const expanded: string[] = [];
    for (const m of all) {
      expanded.push(m);
      if (CLAVE_LEGACY_MAP[m]) expanded.push(CLAVE_LEGACY_MAP[m]);
      if (reverseLegacy[m]) expanded.push(reverseLegacy[m]);
    }
    return [...new Set(expanded)];
  }

  // ── Audit Log ────────────────────────────────────────

  async registrar(params: {
    empresa_id?: string;
    usuario_id?: string;
    accion: string;
    entidad: string;
    entidad_id?: string;
    datos_anteriores?: Record<string, any>;
    datos_nuevos?: Record<string, any>;
    ip?: string;
    user_agent?: string;
  }) {
    return this.auditRepo.save(this.auditRepo.create(params));
  }

  async findAuditByEmpresa(empresaId: string, limit = 100) {
    return this.auditRepo
      .createQueryBuilder('a')
      .leftJoin('usuarios', 'u', 'u.id = a.usuario_id')
      .addSelect(['u.nombre', 'u.email'])
      .where('a.empresa_id = :empresaId', { empresaId })
      .orderBy('a.created_at', 'DESC')
      .take(limit)
      .getRawAndEntities()
      .then(({ entities, raw }) =>
        entities.map((e, i) => ({
          ...e,
          usuario: { nombre: raw[i]?.u_nombre || null, email: raw[i]?.u_email || null },
        })),
      );
  }
}
