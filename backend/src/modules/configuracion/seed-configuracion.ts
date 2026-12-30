import { DataSource } from 'typeorm';
import { ConfigClave, TamanoEmpresa, PlanModulo } from './configuracion.entity';

export const CLAVE_MAP: Record<string, string> = {
  'dashboard': 'cmms.dashboard',
  'activos': 'cmms.activos',
  'ordenes-trabajo': 'cmms.ot',
  'planes-pm': 'cmms.planes-pm',
  'clientes': 'crm.clientes',
  'inventario': 'cmms.inventario',
  'cotizaciones': 'cmms.cotizaciones',
  'horometro': 'cmms.horometro',
  'inspecciones': 'cmms.inspecciones',
  'matriz-pm': 'cmms.matriz-pm',
  'aprendizaje': 'cmms.aprendizaje',
  'notificaciones': 'admin.notificaciones',
  'contabilidad': 'erp.contabilidad',
  'facturacion': 'erp.facturacion',
  'cartera': 'erp.cartera',
  'compras': 'erp.compras',
  'tesoreria': 'erp.tesoreria',
  'inventario-kardex': 'erp.kardex',
  'nomina': 'erp.nomina',
  'activos-fijos': 'erp.activos-fijos',
  'produccion': 'erp.produccion',
  'pos': 'erp.pos',
  'ordenes-servicio': 'erp.ordenes-servicio',
  'proyectos': 'erp.proyectos',
  'remisiones': 'erp.remisiones',
  'registro-horas': 'erp.registro-horas',
  'codigos-servicio': 'erp.codigos-servicio',
  'oc-clientes': 'erp.oc-clientes',
  'portal-cliente': 'admin.portal-cliente',
  'usuarios': 'admin.usuarios',
  'roles': 'admin.roles',
  'config-dian': 'loc.co.dian',
  'backups': 'admin.backups',
  'import-export': 'admin.import-export',
  'audit-log': 'admin.audit-log',
  'licencias': 'admin.licencias',
};

const TAMANOS = [
  { clave: 'micro', nombre: 'Micro', empleados_min: 1, empleados_max: 10, multiplicador: 0.65, orden: 1 },
  { clave: 'pyme', nombre: 'PYME', empleados_min: 11, empleados_max: 50, multiplicador: 1.00, orden: 2 },
  { clave: 'mediana', nombre: 'Mediana', empleados_min: 51, empleados_max: 200, multiplicador: 1.55, orden: 3 },
  { clave: 'grande', nombre: 'Grande', empleados_min: 201, empleados_max: 999999, multiplicador: 2.20, orden: 4 },
];

const PLAN_MODULOS_MAP: Record<string, string[] | 'ALL'> = {
  'cmms-starter': [
    'cmms.dashboard', 'cmms.activos', 'cmms.ot', 'cmms.planes-pm',
    'crm.clientes', 'cmms.inventario', 'cmms.cotizaciones', 'cmms.horometro',
    'cmms.inspecciones', 'cmms.matriz-pm', 'cmms.aprendizaje', 'admin.notificaciones',
    'admin.portal-cliente', 'admin.usuarios', 'admin.roles', 'admin.backups',
    'admin.import-export', 'admin.audit-log', 'admin.licencias',
  ],
  'erp-core': [
    'cmms.dashboard', 'cmms.activos', 'cmms.ot', 'cmms.planes-pm',
    'crm.clientes', 'cmms.inventario', 'cmms.cotizaciones', 'cmms.horometro',
    'cmms.inspecciones', 'cmms.matriz-pm', 'cmms.aprendizaje', 'admin.notificaciones',
    'erp.contabilidad', 'erp.facturacion', 'erp.cartera', 'erp.compras',
    'erp.tesoreria', 'erp.kardex',
    'admin.portal-cliente', 'admin.usuarios', 'admin.roles', 'admin.backups',
    'admin.import-export', 'admin.audit-log', 'admin.licencias',
  ],
  'industrial-pro': 'ALL',
  'enterprise-ia': 'ALL',
};

const CONFIG_CLAVES = [
  { clave: 'plataforma.nombre', tipo: 'string', descripcion: 'Nombre de la plataforma', capas: ['plataforma'], bloqueable: true, default_valor: 'Apeiron Suite' },
  { clave: 'plataforma.version', tipo: 'string', descripcion: 'Versión de la plataforma', capas: ['plataforma'], bloqueable: true, default_valor: '1.0.0' },
  { clave: 'finanzas.moneda_funcional', tipo: 'string', descripcion: 'Moneda funcional de operación', capas: ['pais', 'empresa', 'sede'], bloqueable: false, default_valor: 'COP' },
  { clave: 'finanzas.moneda_reporte', tipo: 'string', descripcion: 'Moneda de reportes', capas: ['empresa'], bloqueable: false, default_valor: 'COP' },
  { clave: 'finanzas.decimales_precio', tipo: 'number', descripcion: 'Decimales en precios', capas: ['pais', 'empresa'], bloqueable: false, default_valor: 2 },
  { clave: 'fiscal.iva_tarifa_general', tipo: 'number', descripcion: 'Tarifa general de IVA (%)', capas: ['pais'], bloqueable: true, default_valor: 19 },
  { clave: 'fiscal.retefuente_base', tipo: 'number', descripcion: 'Base mínima para retención en la fuente', capas: ['pais'], bloqueable: true, default_valor: 0 },
  { clave: 'fiscal.id_fiscal_nombre', tipo: 'string', descripcion: 'Nombre del identificador fiscal (NIT, RFC, RUC)', capas: ['pais'], bloqueable: true, default_valor: 'NIT' },
  { clave: 'fiscal.facturacion_electronica', tipo: 'boolean', descripcion: 'Facturación electrónica habilitada', capas: ['pais', 'empresa'], bloqueable: false, default_valor: false },
  { clave: 'formato.fecha', tipo: 'string', descripcion: 'Formato de fecha', capas: ['pais', 'empresa'], bloqueable: false, default_valor: 'DD/MM/YYYY' },
  { clave: 'formato.hora', tipo: 'string', descripcion: 'Formato de hora', capas: ['pais', 'empresa'], bloqueable: false, default_valor: 'HH:mm' },
  { clave: 'formato.separador_miles', tipo: 'string', descripcion: 'Separador de miles', capas: ['pais'], bloqueable: false, default_valor: '.' },
  { clave: 'formato.separador_decimal', tipo: 'string', descripcion: 'Separador decimal', capas: ['pais'], bloqueable: false, default_valor: ',' },
  { clave: 'formato.zona_horaria', tipo: 'string', descripcion: 'Zona horaria por defecto', capas: ['pais', 'sede'], bloqueable: false, default_valor: 'America/Bogota' },
  { clave: 'nomina.smmlv', tipo: 'number', descripcion: 'Salario mínimo mensual legal vigente', capas: ['pais'], bloqueable: true, default_valor: 1300000 },
  { clave: 'nomina.auxilio_transporte', tipo: 'number', descripcion: 'Auxilio de transporte mensual', capas: ['pais'], bloqueable: true, default_valor: 162000 },
  { clave: 'nomina.salud_porcentaje', tipo: 'number', descripcion: 'Porcentaje aporte salud empleado', capas: ['pais'], bloqueable: true, default_valor: 4 },
  { clave: 'nomina.pension_porcentaje', tipo: 'number', descripcion: 'Porcentaje aporte pensión empleado', capas: ['pais'], bloqueable: true, default_valor: 4 },
  { clave: 'ot.aprobacion_monto_minimo', tipo: 'number', descripcion: 'Monto mínimo que requiere aprobación para OT', capas: ['empresa', 'sede'], bloqueable: false, default_valor: 0 },
  { clave: 'compras.aprobacion_monto_minimo', tipo: 'number', descripcion: 'Monto mínimo que requiere aprobación para OC', capas: ['empresa', 'sede'], bloqueable: false, default_valor: 0 },
  { clave: 'portal.clientes_acceso', tipo: 'boolean', descripcion: 'Portal de clientes habilitado', capas: ['empresa'], bloqueable: false, default_valor: true },
  { clave: 'portal.documentos_visibles', tipo: 'json', descripcion: 'Tipos de documento visibles en portal', capas: ['empresa'], bloqueable: false, default_valor: ['cotizaciones', 'ot', 'remisiones', 'facturas'] },
  { clave: 'marca.nombre_comercial', tipo: 'string', descripcion: 'Nombre comercial en documentos', capas: ['empresa'], bloqueable: false, default_valor: null },
  { clave: 'marca.pie_documentos', tipo: 'string', descripcion: 'Texto pie de página en PDFs', capas: ['empresa'], bloqueable: false, default_valor: null },
];

export async function seedConfiguracion(dataSource: DataSource) {
  const claveRepo = dataSource.getRepository(ConfigClave);
  const tamanoRepo = dataSource.getRepository(TamanoEmpresa);
  const planModuloRepo = dataSource.getRepository(PlanModulo);

  for (const t of TAMANOS) {
    const exists = await tamanoRepo.findOne({ where: { clave: t.clave } });
    if (!exists) await tamanoRepo.save(tamanoRepo.create(t));
  }

  for (const c of CONFIG_CLAVES) {
    const exists = await claveRepo.findOne({ where: { clave: c.clave } });
    if (!exists) {
      await claveRepo.save(claveRepo.create({
        clave: c.clave,
        tipo: c.tipo,
        descripcion: c.descripcion,
        capas_permitidas: c.capas,
        bloqueable: c.bloqueable,
        default_valor: c.default_valor,
      }));
    }
  }

  const { ModuloCatalogo } = await import('../licencias/licencia.entity');
  const moduloRepo = dataSource.getRepository(ModuloCatalogo);
  const allModulos = await moduloRepo.find();
  const allClaves = allModulos.map(m => m.clave);

  for (const [planClave, modulos] of Object.entries(PLAN_MODULOS_MAP)) {
    const moduloList = modulos === 'ALL' ? allClaves : modulos;
    for (const moduloClave of moduloList) {
      const exists = await planModuloRepo.findOne({
        where: { plan_clave: planClave, modulo_clave: moduloClave },
      });
      if (!exists) {
        await planModuloRepo.save(planModuloRepo.create({
          plan_clave: planClave,
          modulo_clave: moduloClave,
        }));
      }
    }
  }
}
