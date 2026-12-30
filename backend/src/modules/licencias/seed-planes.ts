import { DataSource } from 'typeorm';
import { Plan, ModuloCatalogo } from './licencia.entity';
import { TamanoEmpresa, PlanModulo } from '../configuracion/configuracion.entity';

export const CLAVE_LEGACY_MAP: Record<string, string> = {
  'dashboard': 'cmms.dashboard',
  'activos': 'cmms.activos',
  'ordenes-trabajo': 'cmms.ot',
  'planes-pm': 'cmms.planes_pm',
  'clientes': 'cmms.clientes',
  'inventario': 'cmms.inventario',
  'cotizaciones': 'cmms.cotizaciones',
  'horometro': 'cmms.horometro',
  'inspecciones': 'cmms.inspecciones',
  'matriz-pm': 'cmms.matriz_pm',
  'aprendizaje': 'cmms.aprendizaje',
  'notificaciones': 'cmms.notificaciones',
  'contabilidad': 'erp.contabilidad',
  'facturacion': 'erp.facturacion',
  'cartera': 'erp.cartera',
  'compras': 'erp.compras',
  'tesoreria': 'erp.tesoreria',
  'inventario-kardex': 'erp.kardex',
  'nomina': 'ops.nomina',
  'activos-fijos': 'erp.activos_fijos',
  'produccion': 'erp.produccion',
  'pos': 'erp.pos',
  'ordenes-servicio': 'ops.ordenes_servicio',
  'proyectos': 'ops.proyectos',
  'remisiones': 'ops.remisiones',
  'registro-horas': 'ops.registro_horas',
  'codigos-servicio': 'ops.codigos_servicio',
  'oc-clientes': 'ops.oc_clientes',
  'portal-cliente': 'ops.portal_cliente',
  'usuarios': 'admin.usuarios',
  'roles': 'admin.roles',
  'config-dian': 'admin.config_dian',
  'backups': 'admin.backups',
  'import-export': 'admin.import_export',
  'audit-log': 'admin.auditoria',
  'licencias': 'admin.licencias',
};

const MODULOS = [
  // CMMS Core (9)
  { clave: 'cmms.dashboard', nombre: 'Dashboard', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/dashboard', orden: 1, depende_de: [] as string[], es_admin: false },
  { clave: 'cmms.activos', nombre: 'Activos', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/activos', orden: 2, depende_de: [] as string[], es_admin: false },
  { clave: 'cmms.ot', nombre: 'Órdenes de Trabajo', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/ordenes-trabajo', orden: 3, depende_de: ['cmms.activos'], es_admin: false },
  { clave: 'cmms.planes_pm', nombre: 'Planes PM', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/planes-pm', orden: 4, depende_de: ['cmms.activos'], es_admin: false },
  { clave: 'cmms.clientes', nombre: 'Clientes', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/clientes', orden: 5, depende_de: [] as string[], es_admin: false },
  { clave: 'cmms.inventario', nombre: 'Inventario', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/inventario', orden: 6, depende_de: [] as string[], es_admin: false },
  { clave: 'cmms.cotizaciones', nombre: 'Cotizaciones', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/cotizaciones', orden: 7, depende_de: ['cmms.clientes'], es_admin: false },
  { clave: 'cmms.horometro', nombre: 'Horómetro', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/horometro', orden: 8, depende_de: ['cmms.activos'], es_admin: false },
  { clave: 'cmms.inspecciones', nombre: 'Inspecciones 360°', categoria: 'cmms', grupo: 'cmms_core', ruta_frontend: '/inspecciones', orden: 9, depende_de: ['cmms.activos'], es_admin: false },
  // CMMS Extended (3)
  { clave: 'cmms.matriz_pm', nombre: 'Matriz Programación PM', categoria: 'cmms', grupo: 'cmms_ext', ruta_frontend: '/matriz-pm', orden: 10, depende_de: ['cmms.planes_pm'], es_admin: false },
  { clave: 'cmms.aprendizaje', nombre: 'Aprendizaje Técnico', categoria: 'cmms', grupo: 'cmms_ext', ruta_frontend: '/aprendizaje', orden: 11, depende_de: [] as string[], es_admin: false },
  { clave: 'cmms.notificaciones', nombre: 'Notificaciones/Alertas', categoria: 'cmms', grupo: 'cmms_ext', ruta_frontend: '/notificaciones', orden: 12, depende_de: [] as string[], es_admin: false },
  // ERP Core (6)
  { clave: 'erp.contabilidad', nombre: 'Contabilidad', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/contabilidad', orden: 13, depende_de: [] as string[], es_admin: false },
  { clave: 'erp.facturacion', nombre: 'Facturación Electrónica', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/facturacion', orden: 14, depende_de: ['cmms.clientes'], es_admin: false },
  { clave: 'erp.cartera', nombre: 'Cartera', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/cartera', orden: 15, depende_de: ['erp.facturacion'], es_admin: false },
  { clave: 'erp.compras', nombre: 'Compras', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/compras', orden: 16, depende_de: [] as string[], es_admin: false },
  { clave: 'erp.tesoreria', nombre: 'Tesorería', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/tesoreria', orden: 17, depende_de: [] as string[], es_admin: false },
  { clave: 'erp.kardex', nombre: 'Kardex', categoria: 'erp', grupo: 'erp_core', ruta_frontend: '/kardex', orden: 18, depende_de: ['cmms.inventario'], es_admin: false },
  // ERP Extended (3)
  { clave: 'erp.activos_fijos', nombre: 'Activos Fijos NIIF', categoria: 'erp', grupo: 'erp_ext', ruta_frontend: '/activos-fijos', orden: 19, depende_de: ['erp.contabilidad'], es_admin: false },
  { clave: 'erp.produccion', nombre: 'Producción/BOM', categoria: 'erp', grupo: 'erp_ext', ruta_frontend: '/produccion', orden: 20, depende_de: ['cmms.inventario'], es_admin: false },
  { clave: 'erp.pos', nombre: 'Punto de Venta', categoria: 'erp', grupo: 'erp_ext', ruta_frontend: '/pos', orden: 21, depende_de: ['cmms.inventario'], es_admin: false },
  // Operaciones (8)
  { clave: 'ops.nomina', nombre: 'Nómina', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/nomina', orden: 22, depende_de: [] as string[], es_admin: false },
  { clave: 'ops.ordenes_servicio', nombre: 'Órdenes de Servicio', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/ordenes-servicio', orden: 23, depende_de: ['cmms.clientes', 'cmms.activos'], es_admin: false },
  { clave: 'ops.proyectos', nombre: 'Proyectos', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/proyectos', orden: 24, depende_de: [] as string[], es_admin: false },
  { clave: 'ops.remisiones', nombre: 'Remisiones', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/remisiones', orden: 25, depende_de: ['cmms.inventario'], es_admin: false },
  { clave: 'ops.registro_horas', nombre: 'Registro de Horas', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/registro-horas', orden: 26, depende_de: [] as string[], es_admin: false },
  { clave: 'ops.codigos_servicio', nombre: 'Códigos de Servicio', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/codigos-servicio', orden: 27, depende_de: [] as string[], es_admin: false },
  { clave: 'ops.oc_clientes', nombre: 'OC Clientes', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/oc-clientes', orden: 28, depende_de: ['cmms.clientes'], es_admin: false },
  { clave: 'ops.portal_cliente', nombre: 'Portal Cliente', categoria: 'ops', grupo: 'operaciones', ruta_frontend: '/portal-cliente', orden: 29, depende_de: ['cmms.clientes'], es_admin: false },
  // Admin (7 — always included)
  { clave: 'admin.usuarios', nombre: 'Usuarios', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/usuarios', orden: 30, depende_de: [] as string[], es_admin: true },
  { clave: 'admin.roles', nombre: 'Roles y Permisos', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/roles', orden: 31, depende_de: [] as string[], es_admin: true },
  { clave: 'admin.config_dian', nombre: 'Configuración DIAN', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/configuracion-dian', orden: 32, depende_de: ['erp.facturacion'], es_admin: true },
  { clave: 'admin.backups', nombre: 'Backups', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/backups', orden: 33, depende_de: [] as string[], es_admin: true },
  { clave: 'admin.import_export', nombre: 'Import/Export', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/import-export', orden: 34, depende_de: [] as string[], es_admin: true },
  { clave: 'admin.auditoria', nombre: 'Auditoría', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/audit-log', orden: 35, depende_de: [] as string[], es_admin: true },
  { clave: 'admin.licencias', nombre: 'Licencias', categoria: 'admin', grupo: 'admin', ruta_frontend: '/admin/licencias', orden: 36, depende_de: [] as string[], es_admin: true },
  // IA y Confiabilidad (7) — estado: beta
  { clave: 'ia.motor', nombre: 'Motor IA Predictivo', categoria: 'ia', grupo: 'ia_conf', ruta_frontend: '/ia/motor', orden: 37, depende_de: ['cmms.activos', 'cmms.horometro'], es_admin: false, estado: 'beta' as const },
  { clave: 'conf.amef', nombre: 'AMEF / NPR', categoria: 'conf', grupo: 'ia_conf', ruta_frontend: '/confiabilidad/amef', orden: 38, depende_de: ['cmms.activos'], es_admin: false, estado: 'beta' as const },
  { clave: 'conf.predictivo', nombre: 'Análisis Predictivo', categoria: 'conf', grupo: 'ia_conf', ruta_frontend: '/confiabilidad/predictivo', orden: 39, depende_de: ['cmms.activos'], es_admin: false, estado: 'beta' as const },
  { clave: 'conf.engrase', nombre: 'Rutinas de Engrase', categoria: 'conf', grupo: 'ia_conf', ruta_frontend: '/confiabilidad/engrase', orden: 40, depende_de: ['cmms.activos'], es_admin: false, estado: 'beta' as const },
  { clave: 'conf.oee', nombre: 'Producción / OEE', categoria: 'conf', grupo: 'ia_conf', ruta_frontend: '/confiabilidad/oee', orden: 41, depende_de: ['cmms.activos'], es_admin: false, estado: 'beta' as const },
  { clave: 'ia.forecaster', nombre: 'Forecaster', categoria: 'ia', grupo: 'ia_conf', ruta_frontend: '/ia/forecaster', orden: 42, depende_de: ['cmms.activos', 'cmms.horometro'], es_admin: false, estado: 'beta' as const },
  { clave: 'conf.ifvu', nombre: 'IFVU (6 factores)', categoria: 'conf', grupo: 'ia_conf', ruta_frontend: '/confiabilidad/ifvu', orden: 43, depende_de: ['cmms.activos'], es_admin: false, estado: 'beta' as const },
];

const CMMS_CLAVES = MODULOS.filter(m => m.grupo === 'cmms_core' || m.grupo === 'cmms_ext').map(m => m.clave);
const ERP_CORE_CLAVES = MODULOS.filter(m => m.grupo === 'erp_core').map(m => m.clave);
const ALL_SELLABLE = MODULOS.filter(m => !m.es_admin && !('estado' in m && (m as any).estado === 'beta')).map(m => m.clave);
const ADMIN_CLAVES = MODULOS.filter(m => m.es_admin).map(m => m.clave);

const PLANES = [
  {
    nombre: 'CMMS Starter',
    clave: 'cmms_starter',
    descripcion: 'Gestión de mantenimiento esencial — 14 módulos',
    precio_licencia: 25000000,
    precio_implementacion: 15000000,
    precio_suscripcion_mensual: 800000,
    modulos_incluidos: [...CMMS_CLAVES, ...ADMIN_CLAVES],
    max_usuarios: -1,
    max_activos: 100,
    orden: 1,
  },
  {
    nombre: 'ERP Core',
    clave: 'erp_core',
    descripcion: 'CMMS + módulos financieros y comerciales — 16 módulos',
    precio_licencia: 60000000,
    precio_implementacion: 35000000,
    precio_suscripcion_mensual: 1800000,
    modulos_incluidos: [...CMMS_CLAVES, ...ERP_CORE_CLAVES, ...ADMIN_CLAVES],
    max_usuarios: -1,
    max_activos: 500,
    orden: 2,
  },
  {
    nombre: 'Industrial Pro',
    clave: 'industrial_pro',
    descripcion: 'Suite completa CMMS+ERP para operaciones industriales — 35 módulos',
    precio_licencia: 120000000,
    precio_implementacion: 70000000,
    precio_suscripcion_mensual: 3500000,
    modulos_incluidos: [...ALL_SELLABLE, ...ADMIN_CLAVES],
    max_usuarios: -1,
    max_activos: -1,
    orden: 3,
  },
  {
    nombre: 'Enterprise + IA',
    clave: 'enterprise_ia',
    descripcion: 'Industrial Pro + módulos de IA predictiva y analítica avanzada — 42 módulos',
    precio_licencia: 200000000,
    precio_implementacion: 100000000,
    precio_suscripcion_mensual: 5500000,
    modulos_incluidos: MODULOS.map(m => m.clave),
    max_usuarios: -1,
    max_activos: -1,
    orden: 4,
  },
];

const TAMANOS = [
  { clave: 'micro', nombre: 'Micro (1-10 empleados)', empleados_min: 1, empleados_max: 10, multiplicador: 0.65, orden: 1 },
  { clave: 'pyme', nombre: 'PYME (11-50 empleados)', empleados_min: 11, empleados_max: 50, multiplicador: 1.0, orden: 2 },
  { clave: 'mediana', nombre: 'Mediana (51-200 empleados)', empleados_min: 51, empleados_max: 200, multiplicador: 1.55, orden: 3 },
  { clave: 'grande', nombre: 'Grande (201+ empleados)', empleados_min: 201, empleados_max: 99999, multiplicador: 2.2, orden: 4 },
];

export async function seedPlanes(dataSource: DataSource) {
  const moduloRepo = dataSource.getRepository(ModuloCatalogo);
  const planRepo = dataSource.getRepository(Plan);
  const tamanoRepo = dataSource.getRepository(TamanoEmpresa);
  const planModuloRepo = dataSource.getRepository(PlanModulo);

  for (const m of MODULOS) {
    const exists = await moduloRepo.findOne({ where: { clave: m.clave } });
    if (!exists) {
      await moduloRepo.save(moduloRepo.create({
        ...m,
        estado: (m as any).estado || 'ga',
      }));
    }
  }

  for (const p of PLANES) {
    let exists = await planRepo.findOne({ where: { clave: p.clave } });
    if (!exists) {
      exists = await planRepo.save(planRepo.create(p));
    }
    for (const mc of p.modulos_incluidos) {
      const pmExists = await planModuloRepo.findOne({
        where: { plan_clave: p.clave, modulo_clave: mc },
      });
      if (!pmExists) {
        await planModuloRepo.save(planModuloRepo.create({
          plan_clave: p.clave,
          modulo_clave: mc,
        }));
      }
    }
  }

  for (const t of TAMANOS) {
    const exists = await tamanoRepo.findOne({ where: { clave: t.clave } });
    if (!exists) await tamanoRepo.save(tamanoRepo.create(t));
  }
}

export { MODULOS, PLANES, TAMANOS, CLAVE_LEGACY_MAP as MODULE_KEY_MAP };
