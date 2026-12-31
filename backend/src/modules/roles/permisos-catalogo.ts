export const ACCIONES = ['ver', 'crear', 'editar', 'eliminar'] as const;

export const PERMISOS_CATALOGO: Record<string, readonly string[]> = {
  activos: [...ACCIONES],
  ot: [...ACCIONES, 'aprobar', 'asignar', 'cerrar'],
  pm: [...ACCIONES, 'programar'],
  inspecciones: [...ACCIONES],
  inventario: [...ACCIONES, 'ajustar', 'transferir'],
  cotizaciones: [...ACCIONES, 'aprobar', 'enviar'],
  horometro: ['ver', 'crear', 'editar'],
  aprendizaje: [...ACCIONES],
  fallas: ['ver', 'crear', 'editar'],

  facturacion: [...ACCIONES, 'anular', 'enviar_dian'],
  contabilidad: [...ACCIONES, 'aprobar', 'cerrar_periodo'],
  cartera: ['ver', 'crear', 'editar', 'recaudar'],
  compras: [...ACCIONES, 'aprobar', 'recepcionar'],
  tesoreria: [...ACCIONES, 'conciliar'],
  nomina: [...ACCIONES, 'liquidar', 'aprobar'],
  'activos-fijos': [...ACCIONES, 'depreciar'],
  produccion: [...ACCIONES, 'iniciar', 'completar'],
  pos: ['ver', 'crear', 'anular'],
  'ordenes-servicio': [...ACCIONES, 'asignar', 'facturar'],
  proyectos: [...ACCIONES, 'asignar'],
  remisiones: [...ACCIONES],
  'registro-horas': ['ver', 'crear', 'editar', 'aprobar'],

  usuarios: [...ACCIONES],
  roles: [...ACCIONES],
  empresas: ['ver', 'editar'],
  configuracion: ['ver', 'editar'],
  reportes: ['ver', 'exportar'],
  backups: ['ver', 'crear', 'restaurar'],
  licencias: ['ver', 'editar'],

  sla: [...ACCIONES],
  'knowledge-base': [...ACCIONES],
  'portal-cliente': ['ver', 'configurar'],
  'cost-centers': [...ACCIONES],
};

export function todosLosPermisos(): string[] {
  const all: string[] = [];
  for (const [modulo, acciones] of Object.entries(PERMISOS_CATALOGO)) {
    for (const accion of acciones) {
      all.push(`${modulo}:${accion}`);
    }
  }
  return all;
}

export const ROLES_PREDEFINIDOS = {
  administrador: {
    nombre: 'Administrador',
    descripcion: 'Acceso completo a todos los módulos',
    color: '#ef4444',
    permisos: ['*'],
  },
  supervisor: {
    nombre: 'Supervisor',
    descripcion: 'Gestión operativa sin configuración del sistema',
    color: '#f59e0b',
    permisos: [
      'activos:ver', 'activos:crear', 'activos:editar',
      'ot:ver', 'ot:crear', 'ot:editar', 'ot:asignar', 'ot:cerrar',
      'pm:ver', 'pm:crear', 'pm:editar', 'pm:programar',
      'inspecciones:ver', 'inspecciones:crear', 'inspecciones:editar',
      'inventario:ver', 'inventario:crear', 'inventario:editar',
      'cotizaciones:ver', 'cotizaciones:crear', 'cotizaciones:editar', 'cotizaciones:aprobar',
      'horometro:ver', 'horometro:crear', 'horometro:editar',
      'fallas:ver', 'fallas:crear', 'fallas:editar',
      'aprendizaje:ver',
      'reportes:ver', 'reportes:exportar',
      'registro-horas:ver', 'registro-horas:crear', 'registro-horas:editar', 'registro-horas:aprobar',
    ],
  },
  tecnico: {
    nombre: 'Técnico',
    descripcion: 'Ejecución de trabajo de campo',
    color: '#3b82f6',
    permisos: [
      'activos:ver',
      'ot:ver', 'ot:editar',
      'pm:ver',
      'inspecciones:ver', 'inspecciones:crear', 'inspecciones:editar',
      'inventario:ver',
      'horometro:ver', 'horometro:crear',
      'fallas:ver', 'fallas:crear',
      'aprendizaje:ver',
      'registro-horas:ver', 'registro-horas:crear',
    ],
  },
  contador: {
    nombre: 'Contador',
    descripcion: 'Gestión financiera y contable',
    color: '#10b981',
    permisos: [
      'facturacion:ver', 'facturacion:crear', 'facturacion:editar', 'facturacion:enviar_dian',
      'contabilidad:ver', 'contabilidad:crear', 'contabilidad:editar', 'contabilidad:aprobar',
      'cartera:ver', 'cartera:crear', 'cartera:editar', 'cartera:recaudar',
      'tesoreria:ver', 'tesoreria:crear', 'tesoreria:editar', 'tesoreria:conciliar',
      'nomina:ver', 'nomina:crear', 'nomina:editar', 'nomina:liquidar',
      'activos-fijos:ver', 'activos-fijos:crear', 'activos-fijos:editar', 'activos-fijos:depreciar',
      'compras:ver',
      'reportes:ver', 'reportes:exportar',
      'cost-centers:ver', 'cost-centers:crear', 'cost-centers:editar',
    ],
  },
  vendedor: {
    nombre: 'Vendedor',
    descripcion: 'Gestión comercial y cotizaciones',
    color: '#8b5cf6',
    permisos: [
      'cotizaciones:ver', 'cotizaciones:crear', 'cotizaciones:editar', 'cotizaciones:enviar',
      'facturacion:ver', 'facturacion:crear',
      'cartera:ver',
      'inventario:ver',
      'ordenes-servicio:ver', 'ordenes-servicio:crear',
      'pos:ver', 'pos:crear',
      'reportes:ver',
    ],
  },
  solo_lectura: {
    nombre: 'Solo Lectura',
    descripcion: 'Visualización sin modificaciones',
    color: '#6b7280',
    permisos: [
      'activos:ver', 'ot:ver', 'pm:ver', 'inspecciones:ver',
      'inventario:ver', 'cotizaciones:ver', 'horometro:ver', 'fallas:ver',
      'facturacion:ver', 'contabilidad:ver', 'cartera:ver', 'compras:ver',
      'tesoreria:ver', 'nomina:ver', 'reportes:ver',
    ],
  },
} as const;
