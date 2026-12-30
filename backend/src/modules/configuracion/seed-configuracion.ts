import { DataSource } from 'typeorm';
import { ConfigClave } from './configuracion.entity';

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
}

export { CONFIG_CLAVES };
