import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Empresa } from './empresa.entity';
import { OnboardingDto } from './dto/onboarding.dto';
import { Rol } from '../roles/rol.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { Plan, Suscripcion } from '../licencias/licencia.entity';
import { ConfigValor } from '../configuracion/configuracion.entity';

@Injectable()
export class OnboardingService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(Empresa) private readonly empresaRepo: Repository<Empresa>,
    @InjectRepository(Plan) private readonly planRepo: Repository<Plan>,
  ) {}

  async crearTenant(dto: OnboardingDto) {
    const existing = await this.empresaRepo.findOne({
      where: [
        ...(dto.nit ? [{ nit: dto.nit }] : []),
      ],
    });
    if (existing) throw new ConflictException('Ya existe una empresa con ese NIT');

    const emailExists = await this.ds.getRepository(Usuario).findOne({
      where: { email: dto.admin_email },
    });
    if (emailExists) throw new ConflictException('El email del administrador ya está en uso');

    const plan = await this.planRepo.findOne({ where: { clave: dto.plan_clave } });
    if (!plan) throw new NotFoundException(`Plan "${dto.plan_clave}" no encontrado. Ejecute el seed primero.`);

    const slug = this.generateSlug(dto.nombre_comercial || dto.razon_social);

    return this.ds.transaction(async (manager) => {
      const empresa = await manager.save(manager.create(Empresa, {
        razon_social: dto.razon_social,
        nombre_comercial: dto.nombre_comercial || dto.razon_social,
        nit: dto.nit || `PENDING-${Date.now()}`,
        slug,
        subdominio: slug,
        pais_principal: dto.pais_principal || 'CO',
        idioma_default: dto.idioma_default || 'es-CO',
        moneda_reporte: dto.moneda_reporte || 'COP',
        plantilla_sector: dto.plantilla_sector,
        ciudad: dto.ciudad,
        direccion: dto.direccion,
        email: dto.email,
        telefono: dto.telefono,
        estado_onboarding: 'wizard',
        estado_licencia: 'trial',
        licencia_vence: this.addDays(new Date(), 30),
        activa: true,
      }));

      const rolAdmin = await manager.save(manager.create(Rol, {
        empresa_id: empresa.id,
        nombre: 'Administrador',
        descripcion: 'Acceso total al sistema',
        color: '#3b82f6',
        permisos: ['*'],
        es_predefinido: true,
      }));

      await manager.save(manager.create(Rol, {
        empresa_id: empresa.id,
        nombre: 'Consulta',
        descripcion: 'Solo lectura — todos los módulos',
        color: '#94a3b8',
        permisos: ['dashboard:ver', 'activos:ver', 'ot:ver', 'inventario:ver', 'clientes:ver', 'contabilidad:ver', 'facturacion:ver'],
        es_predefinido: true,
      }));

      const hash = await bcrypt.hash(dto.admin_password, 10);
      const adminUser = await manager.save(manager.create(Usuario, {
        empresa_id: empresa.id,
        rol_id: rolAdmin.id,
        nombre: dto.admin_nombre,
        email: dto.admin_email,
        password_hash: hash,
        cargo: 'Administrador',
        activo: true,
      }));

      const ahora = new Date();
      const suscripcion = await manager.save(manager.create(Suscripcion, {
        empresa_id: empresa.id,
        plan_id: plan.id,
        estado: 'trial',
        fecha_inicio: ahora,
        fecha_fin: this.addDays(ahora, 30),
        monto_mensual: plan.precio_suscripcion_mensual,
        tamano_clave: dto.tamano_clave,
        modulos_adicionales: [],
      }));

      const pais = dto.pais_principal || 'CO';
      const configDefaults: { clave: string; valor: any }[] = [
        { clave: 'finanzas.moneda_funcional', valor: dto.moneda_reporte || 'COP' },
        { clave: 'marca.nombre_comercial', valor: dto.nombre_comercial || dto.razon_social },
      ];
      for (const c of configDefaults) {
        await manager.save(manager.create(ConfigValor, {
          clave: c.clave,
          capa: 'empresa',
          ref_id: empresa.id,
          valor: c.valor,
          bloqueado: false,
        }));
      }

      return {
        empresa: { id: empresa.id, slug: empresa.slug, razon_social: empresa.razon_social },
        admin: { id: adminUser.id, email: adminUser.email, nombre: adminUser.nombre },
        suscripcion: { id: suscripcion.id, plan: plan.nombre, estado: suscripcion.estado, vence: suscripcion.fecha_fin },
      };
    });
  }

  async listarTenants() {
    const rows = await this.ds.query(`
      SELECT e.id, e.razon_social, e.nombre_comercial, e.slug,
             e.pais_principal, e.moneda_reporte, e.idioma_default,
             e.estado_licencia, e.estado_onboarding, e.activa,
             e.licencia_vence, e.created_at,
             p.nombre AS plan_nombre, p.clave AS plan_clave,
             s.tamano_clave, s.estado AS suscripcion_estado,
             (SELECT count(*) FROM usuarios u WHERE u.empresa_id = e.id) AS usuarios_count
        FROM empresas e
        LEFT JOIN suscripciones s ON s.empresa_id = e.id
        LEFT JOIN planes p ON p.id = s.plan_id
       ORDER BY e.created_at DESC
    `);
    return rows.map((r: any) => ({
      ...r,
      usuarios_count: Number(r.usuarios_count),
    }));
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50);
  }

  private addDays(date: Date, days: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }
}
