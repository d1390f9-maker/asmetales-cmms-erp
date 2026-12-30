import { Injectable, ConflictException, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Empresa } from './empresa.entity';
import { OnboardingDto } from './dto/onboarding.dto';
import {
  UpdateTenantDto,
  CambiarPlanDto,
  ToggleActivoDto,
  AgregarModulosExtrasDto,
  CambiarEstadoSuscripcionDto,
} from './dto/tenant-management.dto';
import { Rol } from '../roles/rol.entity';
import { Usuario } from '../usuarios/usuario.entity';
import { Plan, Suscripcion, ModuloCatalogo } from '../licencias/licencia.entity';
import { ConfigValor, TamanoEmpresa, PlantillaSector } from '../configuracion/configuracion.entity';
import { Pais, Moneda, EntidadLegal, PaquetePais } from '../geografia/geografia.entity';

@Injectable()
export class OnboardingService {
  constructor(
    private readonly ds: DataSource,
    @InjectRepository(Empresa) private readonly empresaRepo: Repository<Empresa>,
    @InjectRepository(Plan) private readonly planRepo: Repository<Plan>,
  ) {}

  // ── Crear tenant ──────────────────────────────────────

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
        empresa: { id: empresa.id, slug: empresa.slug, razon_social: empresa.razon_social, nombre_comercial: empresa.nombre_comercial },
        admin: { id: adminUser.id, email: adminUser.email, nombre: adminUser.nombre },
        suscripcion: { id: suscripcion.id, plan: plan.nombre, estado: suscripcion.estado, fecha_fin: suscripcion.fecha_fin },
      };
    });
  }

  // ── Listar tenants ────────────────────────────────────

  async listarTenants() {
    const rows = await this.ds.query(`
      SELECT e.id, e.razon_social, e.nombre_comercial, e.slug,
             e.pais_principal, e.moneda_reporte, e.idioma_default,
             e.estado_licencia, e.estado_onboarding, e.activa,
             e.licencia_vence, e.created_at,
             p.nombre AS plan_nombre, p.clave AS plan_clave,
             s.tamano_clave, s.estado AS suscripcion_estado,
             s.fecha_fin AS suscripcion_vence,
             s.modulos_adicionales,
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

  // ── Detalle de un tenant ──────────────────────────────

  async detalleTenant(tenantId: string) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');

    const suscripcion = await this.ds.getRepository(Suscripcion).findOne({
      where: { empresa_id: tenantId },
      relations: ['plan'],
      order: { created_at: 'DESC' },
    });

    const usuarios = await this.ds.getRepository(Usuario)
      .createQueryBuilder('u')
      .leftJoinAndSelect('u.rol', 'r')
      .where('u.empresa_id = :tenantId', { tenantId })
      .select(['u.id', 'u.nombre', 'u.email', 'u.cargo', 'u.activo', 'u.created_at', 'r.nombre', 'r.color'])
      .orderBy('u.created_at', 'ASC')
      .getMany();

    const roles = await this.ds.getRepository(Rol).find({
      where: { empresa_id: tenantId },
      order: { es_predefinido: 'DESC', nombre: 'ASC' },
    });

    const configs = await this.ds.getRepository(ConfigValor).find({
      where: { capa: 'empresa', ref_id: tenantId },
      order: { clave: 'ASC' },
    });

    const modulosCatalogo = await this.ds.getRepository(ModuloCatalogo).find({
      where: { activo: true },
      order: { grupo: 'ASC', orden: 'ASC' },
    });

    const modulosHabilitados: string[] = [];
    if (suscripcion?.plan) {
      modulosHabilitados.push(...(suscripcion.plan.modulos_incluidos || []));
      modulosHabilitados.push(...(suscripcion.modulos_adicionales || []));
    }

    const [paises, monedas, tamanos, plantillas, entidadesLegales] = await Promise.all([
      this.ds.getRepository(Pais).find({ where: { activo: true }, order: { orden: 'ASC', nombre: 'ASC' } }),
      this.ds.getRepository(Moneda).find({ where: { activo: true }, order: { codigo: 'ASC' } }),
      this.ds.getRepository(TamanoEmpresa).find({ order: { orden: 'ASC' } }),
      this.ds.getRepository(PlantillaSector).find({ where: { estado: 'activo' }, order: { orden: 'ASC' } }),
      this.ds.getRepository(EntidadLegal).find({ where: { empresa_id: tenantId }, order: { es_principal: 'DESC', pais_codigo: 'ASC' } }),
    ]);

    return {
      empresa,
      suscripcion: suscripcion ? {
        id: suscripcion.id,
        plan_id: suscripcion.plan_id,
        plan_nombre: suscripcion.plan?.nombre,
        plan_clave: suscripcion.plan?.clave,
        estado: suscripcion.estado,
        fecha_inicio: suscripcion.fecha_inicio,
        fecha_fin: suscripcion.fecha_fin,
        monto_mensual: suscripcion.monto_mensual,
        tamano_clave: suscripcion.tamano_clave,
        modulos_adicionales: suscripcion.modulos_adicionales,
        licencia_perpetua: suscripcion.licencia_perpetua,
      } : null,
      usuarios,
      roles,
      configs,
      modulos: {
        catalogo: modulosCatalogo,
        habilitados: [...new Set(modulosHabilitados)],
      },
      referencia: { paises, monedas, tamanos, plantillas },
      entidades_legales: entidadesLegales,
    };
  }

  // ── Actualizar datos empresa ──────────────────────────

  async actualizarTenant(tenantId: string, dto: UpdateTenantDto) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');
    Object.assign(empresa, dto);
    return this.empresaRepo.save(empresa);
  }

  // ── Cambiar plan ──────────────────────────────────────

  async cambiarPlan(tenantId: string, dto: CambiarPlanDto) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');

    const nuevoPlan = await this.planRepo.findOne({ where: { clave: dto.plan_clave } });
    if (!nuevoPlan) throw new NotFoundException(`Plan "${dto.plan_clave}" no encontrado`);

    const subRepo = this.ds.getRepository(Suscripcion);
    const subActual = await subRepo.findOne({
      where: { empresa_id: tenantId },
      order: { created_at: 'DESC' },
    });

    if (subActual) {
      subActual.plan_id = nuevoPlan.id;
      subActual.monto_mensual = nuevoPlan.precio_suscripcion_mensual;
      if (dto.tamano_clave) subActual.tamano_clave = dto.tamano_clave;
      subActual.modulos_adicionales = [];
      await subRepo.save(subActual);
    }

    return { mensaje: `Plan cambiado a ${nuevoPlan.nombre}`, plan: nuevoPlan.clave };
  }

  // ── Toggle activa/inactiva ────────────────────────────

  async toggleActivo(tenantId: string, dto: ToggleActivoDto) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');
    empresa.activa = dto.activa;
    if (!dto.activa) empresa.estado_licencia = 'suspendida';
    await this.empresaRepo.save(empresa);
    return { activa: empresa.activa, estado_licencia: empresa.estado_licencia };
  }

  // ── Cambiar estado suscripción ────────────────────────

  async cambiarEstadoSuscripcion(tenantId: string, dto: CambiarEstadoSuscripcionDto) {
    const subRepo = this.ds.getRepository(Suscripcion);
    const sub = await subRepo.findOne({
      where: { empresa_id: tenantId },
      order: { created_at: 'DESC' },
    });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');

    sub.estado = dto.estado;
    await subRepo.save(sub);

    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (empresa) {
      empresa.estado_licencia = dto.estado;
      if (dto.estado === 'activa') empresa.activa = true;
      await this.empresaRepo.save(empresa);
    }

    return { estado: sub.estado };
  }

  // ── Extender trial ────────────────────────────────────

  async extenderTrial(tenantId: string, dias: number) {
    if (dias < 1 || dias > 365) throw new BadRequestException('Días debe estar entre 1 y 365');

    const subRepo = this.ds.getRepository(Suscripcion);
    const sub = await subRepo.findOne({
      where: { empresa_id: tenantId },
      order: { created_at: 'DESC' },
    });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');

    const base = sub.fecha_fin ? new Date(sub.fecha_fin) : new Date();
    sub.fecha_fin = this.addDays(base, dias);
    if (sub.estado === 'cancelada' || sub.estado === 'suspendida') sub.estado = 'trial';
    await subRepo.save(sub);

    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (empresa) {
      empresa.licencia_vence = sub.fecha_fin;
      empresa.estado_licencia = sub.estado;
      empresa.activa = true;
      await this.empresaRepo.save(empresa);
    }

    return { nueva_fecha_fin: sub.fecha_fin, estado: sub.estado };
  }

  // ── Cambiar tamaño ────────────────────────────────────

  async cambiarTamano(tenantId: string, tamano_clave: string) {
    const tamano = await this.ds.getRepository(TamanoEmpresa).findOne({ where: { clave: tamano_clave } });
    if (!tamano) throw new NotFoundException(`Tamaño "${tamano_clave}" no encontrado`);

    const subRepo = this.ds.getRepository(Suscripcion);
    const sub = await subRepo.findOne({
      where: { empresa_id: tenantId },
      relations: ['plan'],
      order: { created_at: 'DESC' },
    });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');

    sub.tamano_clave = tamano_clave;
    const precioBase = Number(sub.plan?.precio_suscripcion_mensual || sub.monto_mensual);
    sub.monto_mensual = +(precioBase * Number(tamano.multiplicador)).toFixed(0);
    await subRepo.save(sub);

    return { tamano_clave, nombre: tamano.nombre, multiplicador: tamano.multiplicador, monto_mensual: sub.monto_mensual };
  }

  // ── Agregar módulos extras ────────────────────────────

  async agregarModulosExtras(tenantId: string, dto: AgregarModulosExtrasDto) {
    const moduloRepo = this.ds.getRepository(ModuloCatalogo);
    for (const clave of dto.modulos) {
      const existe = await moduloRepo.findOne({ where: { clave } });
      if (!existe) throw new NotFoundException(`Módulo "${clave}" no encontrado en catálogo`);
    }

    const subRepo = this.ds.getRepository(Suscripcion);
    const sub = await subRepo.findOne({
      where: { empresa_id: tenantId },
      order: { created_at: 'DESC' },
    });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');

    const actuales = sub.modulos_adicionales || [];
    sub.modulos_adicionales = [...new Set([...actuales, ...dto.modulos])];
    await subRepo.save(sub);

    return { modulos_adicionales: sub.modulos_adicionales };
  }

  // ── Quitar módulo extra ───────────────────────────────

  async quitarModuloExtra(tenantId: string, moduloClave: string) {
    const subRepo = this.ds.getRepository(Suscripcion);
    const sub = await subRepo.findOne({
      where: { empresa_id: tenantId },
      order: { created_at: 'DESC' },
    });
    if (!sub) throw new NotFoundException('Suscripción no encontrada');

    sub.modulos_adicionales = (sub.modulos_adicionales || []).filter(m => m !== moduloClave);
    await subRepo.save(sub);

    return { modulos_adicionales: sub.modulos_adicionales };
  }

  // ── Estadísticas de plataforma ─────────────────────

  async estadisticasPlataforma() {
    const [tenantStats] = await this.ds.query(`
      SELECT
        count(*) AS total_tenants,
        count(*) FILTER (WHERE activa) AS activos,
        count(*) FILTER (WHERE NOT activa) AS inactivos,
        count(DISTINCT pais_principal) AS paises,
        count(DISTINCT moneda_reporte) AS monedas
      FROM empresas
    `);

    const [userStats] = await this.ds.query(`
      SELECT
        count(*) AS total_usuarios,
        count(*) FILTER (WHERE activo) AS usuarios_activos
      FROM usuarios
    `);

    const planDistribution = await this.ds.query(`
      SELECT p.nombre, p.clave, count(s.id) AS cantidad
        FROM suscripciones s
        JOIN planes p ON p.id = s.plan_id
       GROUP BY p.nombre, p.clave
       ORDER BY cantidad DESC
    `);

    const tamanoDistribution = await this.ds.query(`
      SELECT s.tamano_clave, count(*) AS cantidad
        FROM suscripciones s
       WHERE s.tamano_clave IS NOT NULL
       GROUP BY s.tamano_clave
       ORDER BY cantidad DESC
    `);

    const estadoDistribution = await this.ds.query(`
      SELECT estado_licencia, count(*) AS cantidad
        FROM empresas
       GROUP BY estado_licencia
       ORDER BY cantidad DESC
    `);

    const paisDistribution = await this.ds.query(`
      SELECT pais_principal, count(*) AS cantidad
        FROM empresas
       GROUP BY pais_principal
       ORDER BY cantidad DESC
    `);

    const recentTenants = await this.ds.query(`
      SELECT e.id, e.razon_social, e.slug, e.pais_principal, e.created_at,
             p.nombre AS plan_nombre
        FROM empresas e
        LEFT JOIN suscripciones s ON s.empresa_id = e.id
        LEFT JOIN planes p ON p.id = s.plan_id
       ORDER BY e.created_at DESC
       LIMIT 5
    `);

    return {
      tenants: {
        total: Number(tenantStats.total_tenants),
        activos: Number(tenantStats.activos),
        inactivos: Number(tenantStats.inactivos),
        paises: Number(tenantStats.paises),
        monedas: Number(tenantStats.monedas),
      },
      usuarios: {
        total: Number(userStats.total_usuarios),
        activos: Number(userStats.usuarios_activos),
      },
      distribuciones: {
        por_plan: planDistribution.map((r: any) => ({ ...r, cantidad: Number(r.cantidad) })),
        por_tamano: tamanoDistribution.map((r: any) => ({ ...r, cantidad: Number(r.cantidad) })),
        por_estado: estadoDistribution.map((r: any) => ({ ...r, cantidad: Number(r.cantidad) })),
        por_pais: paisDistribution.map((r: any) => ({ ...r, cantidad: Number(r.cantidad) })),
      },
      recientes: recentTenants,
    };
  }

  // ── Config fiscal del tenant ──────────────────────────

  async getConfigFiscalTenant(empresaId: string) {
    const empresa = await this.empresaRepo.findOne({ where: { id: empresaId } });
    if (!empresa) throw new NotFoundException('Empresa no encontrada');
    const paisCodigo = empresa.pais_principal || 'CO';
    const paqueteRepo = this.ds.getRepository(PaquetePais);
    const paquete = await paqueteRepo.findOne({
      where: { pais_codigo: paisCodigo, activo: true },
      order: { version: 'DESC' },
    });
    return {
      pais: paisCodigo,
      impuestos: paquete?.impuestos || {},
      retenciones: paquete?.retenciones || {},
      facturacion_electronica: paquete?.facturacion_electronica || {},
      regulaciones: paquete?.regulaciones || {},
    };
  }

  // ── Entidades Legales (super admin) ───────────────────

  async crearEntidadLegal(tenantId: string, data: Partial<EntidadLegal>) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');
    const repo = this.ds.getRepository(EntidadLegal);
    const entidad = repo.create({ ...data, empresa_id: tenantId });
    return repo.save(entidad);
  }

  async actualizarEntidadLegal(tenantId: string, entidadId: string, data: Partial<EntidadLegal>) {
    const repo = this.ds.getRepository(EntidadLegal);
    const entidad = await repo.findOne({ where: { id: entidadId, empresa_id: tenantId } });
    if (!entidad) throw new NotFoundException('Entidad legal no encontrada');
    Object.assign(entidad, data);
    return repo.save(entidad);
  }

  async eliminarEntidadLegal(tenantId: string, entidadId: string) {
    const repo = this.ds.getRepository(EntidadLegal);
    const entidad = await repo.findOne({ where: { id: entidadId, empresa_id: tenantId } });
    if (!entidad) throw new NotFoundException('Entidad legal no encontrada');
    await repo.remove(entidad);
    return { deleted: true };
  }

  // ── Privados ──────────────────────────────────────────

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50);
  }

  async generarDatosDemo(tenantId: string) {
    const empresa = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!empresa) throw new NotFoundException('Tenant no encontrado');

    const clienteRepo = this.ds.getRepository('clientes');
    const activoRepo = this.ds.getRepository('activos_cmms');
    const otRepo = this.ds.getRepository('ordenes_trabajo');
    const facturaRepo = this.ds.getRepository('facturas');
    const productoRepo = this.ds.getRepository('productos');

    const existing = await clienteRepo.count({ where: { empresa_id: tenantId } });
    if (existing > 0) return { message: 'Este tenant ya tiene datos', clientes: existing };

    const pais = empresa.pais_principal || 'CO';
    const CLIENTES_DEMO = [
      { nombre: `Cliente Industrial ${pais}-001`, nit: `${pais}-NIT-001`, contacto: 'Juan Pérez', email: `cliente1@demo-${pais.toLowerCase()}.test`, telefono: '+1234567890', ciudad: empresa.ciudad || 'Capital', pais },
      { nombre: `Manufactura ${pais}-002`, nit: `${pais}-NIT-002`, contacto: 'María García', email: `cliente2@demo-${pais.toLowerCase()}.test`, telefono: '+1234567891', ciudad: empresa.ciudad || 'Capital', pais },
      { nombre: `Servicios Técnicos ${pais}-003`, nit: `${pais}-NIT-003`, contacto: 'Carlos López', email: `cliente3@demo-${pais.toLowerCase()}.test`, telefono: '+1234567892', ciudad: empresa.ciudad || 'Capital', pais },
      { nombre: `Logística Regional ${pais}-004`, nit: `${pais}-NIT-004`, contacto: 'Ana Torres', email: `cliente4@demo-${pais.toLowerCase()}.test`, telefono: '+1234567893', ciudad: empresa.ciudad || 'Capital', pais },
      { nombre: `Agroindustrial ${pais}-005`, nit: `${pais}-NIT-005`, contacto: 'Pedro Ruiz', email: `cliente5@demo-${pais.toLowerCase()}.test`, telefono: '+1234567894', ciudad: empresa.ciudad || 'Capital', pais },
    ];

    const clientes = [];
    for (const c of CLIENTES_DEMO) {
      clientes.push(await clienteRepo.save(clienteRepo.create({ empresa_id: tenantId, ...c })));
    }

    const ACTIVOS_DEMO = [
      { codigo: `${pais}-EQ-001`, nombre: 'Compresor Industrial 50HP', marca: 'Atlas Copco', modelo: 'GA50', serie: `SN-${pais}-001`, tipo: 'equipo', estado: 'operativo', ubicacion: 'Planta principal' },
      { codigo: `${pais}-EQ-002`, nombre: 'Bomba Centrífuga 25HP', marca: 'Grundfos', modelo: 'CR25', serie: `SN-${pais}-002`, tipo: 'equipo', estado: 'operativo', ubicacion: 'Área de bombeo' },
      { codigo: `${pais}-EQ-003`, nombre: 'Banda Transportadora 10m', marca: 'Hytrol', modelo: 'BT-10', serie: `SN-${pais}-003`, tipo: 'equipo', estado: 'mantenimiento', ubicacion: 'Línea de producción' },
      { codigo: `${pais}-VH-001`, nombre: 'Camión de Servicio', marca: 'Chevrolet', modelo: 'NHR', serie: `VIN-${pais}-001`, tipo: 'vehiculo', estado: 'operativo', ubicacion: 'Patio' },
    ];

    const activos = [];
    for (const a of ACTIVOS_DEMO) {
      activos.push(await activoRepo.save(activoRepo.create({ empresa_id: tenantId, cliente_id: clientes[0].id, cliente_nombre: clientes[0].nombre, ...a })));
    }

    const estados = ['abierta', 'en_proceso', 'cerrada'];
    const tipos = ['correctivo', 'preventivo'];
    for (let i = 0; i < 8; i++) {
      const cli = clientes[i % clientes.length];
      const activo = activos[i % activos.length];
      await otRepo.save(otRepo.create({
        empresa_id: tenantId,
        consecutivo: `OT-${pais}-${String(i + 1).padStart(4, '0')}`,
        tipo: tipos[i % 2],
        descripcion: `Mantenimiento ${tipos[i % 2]} de ${activo.nombre}`,
        activo_id: activo.id,
        nombre_equipo: activo.nombre,
        cliente_id: cli.id,
        cliente_nombre: cli.nombre,
        estado: estados[i % 3],
        prioridad: i < 3 ? 'alta' : 'normal',
        fecha_inicio: new Date(Date.now() - (i * 7 * 86400000)).toISOString().slice(0, 10),
        costo_estimado: (i + 1) * 500000,
      }));
    }

    for (let i = 0; i < 6; i++) {
      const cli = clientes[i % clientes.length];
      await facturaRepo.save(facturaRepo.create({
        empresa_id: tenantId,
        consecutivo: `FAC-${pais}-${String(i + 1).padStart(4, '0')}`,
        tipo: 'venta',
        fecha: new Date(Date.now() - (i * 15 * 86400000)).toISOString().slice(0, 10),
        fecha_vencimiento: new Date(Date.now() + ((30 - i * 10) * 86400000)).toISOString().slice(0, 10),
        cliente_id: cli.id,
        tipo_documento: 'factura',
        descripcion: `Servicio de mantenimiento ${i + 1}`,
        subtotal: (i + 1) * 2000000,
        iva_pct: 19,
        iva: (i + 1) * 380000,
        retefuente_pct: 0,
        retefuente: 0,
        total: (i + 1) * 2380000,
        saldo: i < 3 ? (i + 1) * 2380000 : 0,
        estado: i < 3 ? 'pendiente' : 'pagada',
        forma_pago: 'transferencia',
        moneda_codigo: empresa.moneda_reporte || 'COP',
      }));
    }

    const PRODUCTOS_DEMO = [
      { codigo: `${pais}-RP-001`, nombre: 'Rodamiento 6205-2RS', categoria: 'Rodamientos', unidad_medida: 'und', costo_unitario: 25000, precio_venta: 45000, stock_actual: 50, stock_minimo: 10 },
      { codigo: `${pais}-RP-002`, nombre: 'Filtro de Aceite Industrial', categoria: 'Filtros', unidad_medida: 'und', costo_unitario: 35000, precio_venta: 60000, stock_actual: 30, stock_minimo: 5 },
      { codigo: `${pais}-RP-003`, nombre: 'Correa V A-68', categoria: 'Correas', unidad_medida: 'und', costo_unitario: 18000, precio_venta: 32000, stock_actual: 20, stock_minimo: 8 },
      { codigo: `${pais}-RP-004`, nombre: 'Aceite Hidráulico ISO 68 (galón)', categoria: 'Lubricantes', unidad_medida: 'gal', costo_unitario: 55000, precio_venta: 85000, stock_actual: 15, stock_minimo: 5 },
      { codigo: `${pais}-RP-005`, nombre: 'Empaque Viton DN50', categoria: 'Sellos', unidad_medida: 'und', costo_unitario: 12000, precio_venta: 22000, stock_actual: 100, stock_minimo: 20 },
    ];

    for (const p of PRODUCTOS_DEMO) {
      await productoRepo.save(productoRepo.create({ empresa_id: tenantId, ...p }));
    }

    return { message: 'Datos demo generados', clientes: 5, activos: 4, ordenes_trabajo: 8, facturas: 6, productos: 5 };
  }

  async obtenerTenant(tenantId: string) {
    const tenant = await this.empresaRepo.findOne({ where: { id: tenantId } });
    if (!tenant) throw new NotFoundException('Tenant no encontrado');
    return tenant;
  }

  async listarPlanes() {
    return this.planRepo.find({
      select: ['id', 'clave', 'nombre', 'descripcion', 'precio_suscripcion_mensual', 'modulos_incluidos'],
      order: { precio_suscripcion_mensual: 'ASC' },
    });
  }

  async obtenerMiSuscripcion(empresaId: string) {
    const row = await this.ds.query(`
      SELECT s.id, s.estado, s.fecha_inicio, s.fecha_fin, s.monto_mensual,
             s.tamano_clave, s.modulos_adicionales,
             p.clave AS plan_clave, p.nombre AS plan_nombre, p.descripcion AS plan_descripcion,
             p.modulos_incluidos, p.precio_suscripcion_mensual,
             e.razon_social, e.nombre_comercial, e.pais_principal, e.moneda_reporte,
             e.estado_licencia, e.licencia_vence
      FROM suscripciones s
      JOIN planes p ON s.plan_id = p.id
      JOIN empresas e ON e.id = s.empresa_id
      WHERE s.empresa_id = $1
      ORDER BY s.fecha_inicio DESC
      LIMIT 1
    `, [empresaId]);
    return row[0] || null;
  }

  private addDays(date: Date, days: number): Date {
    const d = new Date(date);
    d.setDate(d.getDate() + days);
    return d;
  }
}
