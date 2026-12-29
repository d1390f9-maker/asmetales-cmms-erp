import { DataSource } from 'typeorm';
import { Plan, ModuloCatalogo } from './licencia.entity';

const MODULOS = [
  { clave: 'dashboard', nombre: 'Dashboard', categoria: 'cmms', ruta_frontend: '/dashboard', orden: 1 },
  { clave: 'activos', nombre: 'Activos', categoria: 'cmms', ruta_frontend: '/activos', orden: 2 },
  { clave: 'ordenes-trabajo', nombre: 'Órdenes de Trabajo', categoria: 'cmms', ruta_frontend: '/ordenes-trabajo', orden: 3 },
  { clave: 'planes-pm', nombre: 'Planes PM', categoria: 'cmms', ruta_frontend: '/planes-pm', orden: 4 },
  { clave: 'clientes', nombre: 'Clientes', categoria: 'cmms', ruta_frontend: '/clientes', orden: 5 },
  { clave: 'inventario', nombre: 'Inventario', categoria: 'cmms', ruta_frontend: '/inventario', orden: 6 },
  { clave: 'cotizaciones', nombre: 'Cotizaciones', categoria: 'cmms', ruta_frontend: '/cotizaciones', orden: 7 },
  { clave: 'horometro', nombre: 'Horómetro', categoria: 'cmms', ruta_frontend: '/horometro', orden: 8 },
  { clave: 'inspecciones', nombre: 'Inspecciones 360°', categoria: 'cmms', ruta_frontend: '/inspecciones', orden: 9 },
  { clave: 'matriz-pm', nombre: 'Matriz Programación PM', categoria: 'cmms', ruta_frontend: '/matriz-pm', orden: 10 },
  { clave: 'aprendizaje', nombre: 'Aprendizaje Técnico', categoria: 'cmms', ruta_frontend: '/aprendizaje', orden: 11 },
  { clave: 'notificaciones', nombre: 'Notificaciones/Alertas', categoria: 'cmms', ruta_frontend: '/notificaciones', orden: 12 },
  { clave: 'contabilidad', nombre: 'Contabilidad', categoria: 'erp', ruta_frontend: '/contabilidad', orden: 13 },
  { clave: 'facturacion', nombre: 'Facturación Electrónica', categoria: 'erp', ruta_frontend: '/facturacion', orden: 14 },
  { clave: 'cartera', nombre: 'Cartera', categoria: 'erp', ruta_frontend: '/cartera', orden: 15 },
  { clave: 'compras', nombre: 'Compras', categoria: 'erp', ruta_frontend: '/compras', orden: 16 },
  { clave: 'tesoreria', nombre: 'Tesorería', categoria: 'erp', ruta_frontend: '/tesoreria', orden: 17 },
  { clave: 'inventario-kardex', nombre: 'Kardex', categoria: 'erp', ruta_frontend: '/kardex', orden: 18 },
  { clave: 'nomina', nombre: 'Nómina', categoria: 'erp', ruta_frontend: '/nomina', orden: 19 },
  { clave: 'activos-fijos', nombre: 'Activos Fijos NIIF', categoria: 'erp', ruta_frontend: '/activos-fijos', orden: 20 },
  { clave: 'produccion', nombre: 'Producción/BOM', categoria: 'erp', ruta_frontend: '/produccion', orden: 21 },
  { clave: 'pos', nombre: 'Punto de Venta', categoria: 'erp', ruta_frontend: '/pos', orden: 22 },
  { clave: 'ordenes-servicio', nombre: 'Órdenes de Servicio', categoria: 'erp', ruta_frontend: '/ordenes-servicio', orden: 23 },
  { clave: 'proyectos', nombre: 'Proyectos', categoria: 'erp', ruta_frontend: '/proyectos', orden: 24 },
  { clave: 'remisiones', nombre: 'Remisiones', categoria: 'erp', ruta_frontend: '/remisiones', orden: 25 },
  { clave: 'registro-horas', nombre: 'Registro de Horas', categoria: 'erp', ruta_frontend: '/registro-horas', orden: 26 },
  { clave: 'codigos-servicio', nombre: 'Códigos de Servicio', categoria: 'erp', ruta_frontend: '/codigos-servicio', orden: 27 },
  { clave: 'oc-clientes', nombre: 'OC Clientes', categoria: 'erp', ruta_frontend: '/oc-clientes', orden: 28 },
  { clave: 'portal-cliente', nombre: 'Portal Cliente', categoria: 'admin', ruta_frontend: '/portal-cliente', orden: 29 },
  { clave: 'usuarios', nombre: 'Usuarios', categoria: 'admin', ruta_frontend: '/admin/usuarios', orden: 30 },
  { clave: 'roles', nombre: 'Roles y Permisos', categoria: 'admin', ruta_frontend: '/admin/roles', orden: 31 },
  { clave: 'config-dian', nombre: 'Configuración DIAN', categoria: 'admin', ruta_frontend: '/admin/configuracion-dian', orden: 32 },
  { clave: 'backups', nombre: 'Backups', categoria: 'admin', ruta_frontend: '/admin/backups', orden: 33 },
  { clave: 'import-export', nombre: 'Import/Export', categoria: 'admin', ruta_frontend: '/admin/import-export', orden: 34 },
  { clave: 'audit-log', nombre: 'Auditoría', categoria: 'admin', ruta_frontend: '/admin/audit-log', orden: 35 },
  { clave: 'licencias', nombre: 'Licencias', categoria: 'admin', ruta_frontend: '/admin/licencias', orden: 36 },
];

const CMMS_MODULOS = MODULOS.filter((m) => m.categoria === 'cmms').map((m) => m.clave);
const ALL_MODULOS = MODULOS.map((m) => m.clave);

const PLANES = [
  {
    nombre: 'CMMS Starter',
    clave: 'cmms-starter',
    descripcion: 'Gestión de mantenimiento esencial',
    precio_licencia: 25000000,
    precio_implementacion: 15000000,
    precio_suscripcion_mensual: 800000,
    modulos_incluidos: CMMS_MODULOS,
    max_usuarios: -1,
    max_activos: 100,
    orden: 1,
  },
  {
    nombre: 'ERP Core',
    clave: 'erp-core',
    descripcion: 'CMMS + módulos financieros y comerciales',
    precio_licencia: 60000000,
    precio_implementacion: 35000000,
    precio_suscripcion_mensual: 1800000,
    modulos_incluidos: [...CMMS_MODULOS, 'contabilidad', 'facturacion', 'cartera', 'compras', 'tesoreria', 'inventario-kardex'],
    max_usuarios: -1,
    max_activos: 500,
    orden: 2,
  },
  {
    nombre: 'Industrial Pro',
    clave: 'industrial-pro',
    descripcion: 'Suite completa CMMS+ERP para operaciones industriales',
    precio_licencia: 120000000,
    precio_implementacion: 70000000,
    precio_suscripcion_mensual: 3500000,
    modulos_incluidos: ALL_MODULOS,
    max_usuarios: -1,
    max_activos: -1,
    orden: 3,
  },
  {
    nombre: 'Enterprise + IA',
    clave: 'enterprise-ia',
    descripcion: 'Industrial Pro + módulos de IA predictiva y analítica avanzada',
    precio_licencia: 200000000,
    precio_implementacion: 100000000,
    precio_suscripcion_mensual: 5500000,
    modulos_incluidos: ALL_MODULOS,
    max_usuarios: -1,
    max_activos: -1,
    orden: 4,
  },
];

export async function seedPlanes(dataSource: DataSource) {
  const moduloRepo = dataSource.getRepository(ModuloCatalogo);
  const planRepo = dataSource.getRepository(Plan);

  for (const m of MODULOS) {
    const exists = await moduloRepo.findOne({ where: { clave: m.clave } });
    if (!exists) await moduloRepo.save(moduloRepo.create(m));
  }

  for (const p of PLANES) {
    const exists = await planRepo.findOne({ where: { clave: p.clave } });
    if (!exists) await planRepo.save(planRepo.create(p));
  }
}
