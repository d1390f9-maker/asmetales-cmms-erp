import { DataSource } from 'typeorm';
import { ConfigClave, PlantillaSector } from './configuracion.entity';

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
  console.log(`${CONFIG_CLAVES.length} config keys seeded`);

  // ── Plantillas sectoriales ──
  const plantillaRepo = dataSource.getRepository(PlantillaSector);
  const PLANTILLAS: Partial<PlantillaSector>[] = [
    {
      clave: 'metalmecanica', nombre: 'Metalmecánica y Manufactura',
      descripcion: 'Empresas de fabricación, mecanizado, soldadura y servicios metalmecánicos',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'produccion', 'cotizaciones', 'ordenes-servicio'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 500000, 'compras.aprobacion_monto_minimo': 1000000 },
      paises_comunes: ['CO', 'MX', 'PE', 'EC', 'CL'],
      orden: 1,
    },
    {
      clave: 'alimentos', nombre: 'Alimentos y Bebidas',
      descripcion: 'Plantas de procesamiento, agroindustria, cadenas de frío',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'produccion', 'contabilidad', 'facturacion'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 300000 },
      paises_comunes: ['CO', 'MX', 'BR', 'AR', 'PE'],
      orden: 2,
    },
    {
      clave: 'energia', nombre: 'Energía y Utilities',
      descripcion: 'Generación, transmisión, distribución eléctrica, gas, agua',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'contabilidad', 'facturacion', 'proyectos'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 2000000, 'compras.aprobacion_monto_minimo': 5000000 },
      paises_comunes: ['CO', 'MX', 'CL', 'PE', 'EC'],
      orden: 3,
    },
    {
      clave: 'mineria', nombre: 'Minería y Extractiva',
      descripcion: 'Explotación minera, canteras, extracción de hidrocarburos',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'proyectos', 'nomina'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 5000000, 'compras.aprobacion_monto_minimo': 10000000 },
      paises_comunes: ['CO', 'CL', 'PE', 'MX'],
      orden: 4,
    },
    {
      clave: 'logistica', nombre: 'Logística y Transporte',
      descripcion: 'Flotas, bodegas, cadena de suministro, distribución',
      modulos_recomendados: ['activos', 'ot', 'inventario', 'facturacion', 'remisiones', 'contabilidad'],
      config_defaults: {},
      paises_comunes: ['CO', 'MX', 'BR', 'CL'],
      orden: 5,
    },
    {
      clave: 'construccion', nombre: 'Construcción e Infraestructura',
      descripcion: 'Obras civiles, contratistas, alquiler de maquinaria',
      modulos_recomendados: ['activos', 'ot', 'proyectos', 'compras', 'inventario', 'nomina'],
      config_defaults: { 'compras.aprobacion_monto_minimo': 2000000 },
      paises_comunes: ['CO', 'MX', 'PE', 'EC', 'PA'],
      orden: 6,
    },
    {
      clave: 'salud', nombre: 'Salud y Hospitalario',
      descripcion: 'Hospitales, clínicas, laboratorios, equipos biomédicos',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'facturacion', 'contabilidad'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 100000 },
      paises_comunes: ['CO', 'MX', 'CL', 'EC'],
      orden: 7,
    },
    {
      clave: 'hoteleria', nombre: 'Hotelería y Turismo',
      descripcion: 'Hoteles, resorts, restaurantes, facilities',
      modulos_recomendados: ['activos', 'ot', 'inventario', 'pos', 'facturacion', 'nomina'],
      config_defaults: {},
      paises_comunes: ['CO', 'MX', 'RD', 'CR', 'PA'],
      orden: 8,
    },
    {
      clave: 'educacion', nombre: 'Educación e Institucional',
      descripcion: 'Universidades, colegios, campus, edificios institucionales',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'contabilidad', 'nomina'],
      config_defaults: {},
      paises_comunes: ['CO', 'MX', 'EC', 'PE'],
      orden: 9,
    },
    {
      clave: 'ambiental', nombre: 'Gestión Ambiental y Residuos',
      descripcion: 'Compostaje, reciclaje, tratamiento de aguas, gestión de residuos sólidos',
      modulos_recomendados: ['activos', 'ot', 'planes-pm', 'inventario', 'ordenes-servicio', 'proyectos', 'contabilidad'],
      config_defaults: { 'ot.aprobacion_monto_minimo': 500000 },
      paises_comunes: ['CO', 'MX', 'CL', 'PE', 'EC', 'BR'],
      orden: 10,
    },
  ];

  for (const p of PLANTILLAS) {
    const exists = await plantillaRepo.findOne({ where: { clave: p.clave } });
    if (!exists) {
      await plantillaRepo.save(plantillaRepo.create(p));
    }
  }
  console.log(`${PLANTILLAS.length} sector templates seeded`);
}

export { CONFIG_CLAVES };
