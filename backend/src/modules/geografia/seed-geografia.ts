import { DataSource } from 'typeorm';

const PAISES = [
  { codigo: 'CO', nombre: 'Colombia', nombre_local: 'Colombia', moneda_default: 'COP', locale_default: 'es-CO', sistema_fiscal: 'DIAN', codigo_telefonico: '+57', orden: 1 },
  { codigo: 'MX', nombre: 'México', nombre_local: 'México', moneda_default: 'MXN', locale_default: 'es-MX', sistema_fiscal: 'SAT', codigo_telefonico: '+52', orden: 2 },
  { codigo: 'EC', nombre: 'Ecuador', nombre_local: 'Ecuador', moneda_default: 'USD', locale_default: 'es-EC', sistema_fiscal: 'SRI', codigo_telefonico: '+593', orden: 3 },
  { codigo: 'PE', nombre: 'Perú', nombre_local: 'Perú', moneda_default: 'PEN', locale_default: 'es-PE', sistema_fiscal: 'SUNAT', codigo_telefonico: '+51', orden: 4 },
  { codigo: 'CL', nombre: 'Chile', nombre_local: 'Chile', moneda_default: 'CLP', locale_default: 'es-CL', sistema_fiscal: 'SII', codigo_telefonico: '+56', orden: 5 },
  { codigo: 'AR', nombre: 'Argentina', nombre_local: 'Argentina', moneda_default: 'ARS', locale_default: 'es-AR', sistema_fiscal: 'AFIP', codigo_telefonico: '+54', orden: 6 },
  { codigo: 'BR', nombre: 'Brasil', nombre_local: 'Brasil', moneda_default: 'BRL', locale_default: 'pt-BR', sistema_fiscal: 'RFB', codigo_telefonico: '+55', orden: 7 },
  { codigo: 'PA', nombre: 'Panamá', nombre_local: 'Panamá', moneda_default: 'USD', locale_default: 'es-PA', sistema_fiscal: 'DGI', codigo_telefonico: '+507', orden: 8 },
  { codigo: 'CR', nombre: 'Costa Rica', nombre_local: 'Costa Rica', moneda_default: 'CRC', locale_default: 'es-CR', sistema_fiscal: 'DGT', codigo_telefonico: '+506', orden: 9 },
  { codigo: 'UY', nombre: 'Uruguay', nombre_local: 'Uruguay', moneda_default: 'UYU', locale_default: 'es-UY', sistema_fiscal: 'DGI-UY', codigo_telefonico: '+598', orden: 10 },
  { codigo: 'PY', nombre: 'Paraguay', nombre_local: 'Paraguay', moneda_default: 'PYG', locale_default: 'es-PY', sistema_fiscal: 'SET', codigo_telefonico: '+595', orden: 11 },
  { codigo: 'BO', nombre: 'Bolivia', nombre_local: 'Bolivia', moneda_default: 'BOB', locale_default: 'es-BO', sistema_fiscal: 'SIN', codigo_telefonico: '+591', orden: 12 },
  { codigo: 'DO', nombre: 'República Dominicana', nombre_local: 'República Dominicana', moneda_default: 'DOP', locale_default: 'es-DO', sistema_fiscal: 'DGII', codigo_telefonico: '+1-809', orden: 13 },
  { codigo: 'GT', nombre: 'Guatemala', nombre_local: 'Guatemala', moneda_default: 'GTQ', locale_default: 'es-GT', sistema_fiscal: 'SAT-GT', codigo_telefonico: '+502', orden: 14 },
  { codigo: 'HN', nombre: 'Honduras', nombre_local: 'Honduras', moneda_default: 'HNL', locale_default: 'es-HN', sistema_fiscal: 'SAR', codigo_telefonico: '+504', orden: 15 },
  { codigo: 'SV', nombre: 'El Salvador', nombre_local: 'El Salvador', moneda_default: 'USD', locale_default: 'es-SV', sistema_fiscal: 'DGII-SV', codigo_telefonico: '+503', orden: 16 },
  { codigo: 'NI', nombre: 'Nicaragua', nombre_local: 'Nicaragua', moneda_default: 'NIO', locale_default: 'es-NI', sistema_fiscal: 'DGI-NI', codigo_telefonico: '+505', orden: 17 },
  { codigo: 'JM', nombre: 'Jamaica', nombre_local: 'Jamaica', moneda_default: 'JMD', locale_default: 'en-JM', sistema_fiscal: 'TAJ', codigo_telefonico: '+1-876', orden: 18 },
  { codigo: 'TT', nombre: 'Trinidad y Tobago', nombre_local: 'Trinidad and Tobago', moneda_default: 'TTD', locale_default: 'en-TT', sistema_fiscal: 'BIR', codigo_telefonico: '+1-868', orden: 19 },
  { codigo: 'HT', nombre: 'Haití', nombre_local: 'Haïti', moneda_default: 'HTG', locale_default: 'fr-HT', sistema_fiscal: 'DGI-HT', codigo_telefonico: '+509', orden: 20 },
  { codigo: 'SR', nombre: 'Surinam', nombre_local: 'Suriname', moneda_default: 'SRD', locale_default: 'nl-SR', sistema_fiscal: 'DBB', codigo_telefonico: '+597', orden: 21 },
];

const MONEDAS = [
  { codigo: 'COP', nombre: 'Peso colombiano', simbolo: '$', decimales: 0 },
  { codigo: 'MXN', nombre: 'Peso mexicano', simbolo: '$', decimales: 2 },
  { codigo: 'USD', nombre: 'Dólar estadounidense', simbolo: '$', decimales: 2 },
  { codigo: 'EUR', nombre: 'Euro', simbolo: '€', decimales: 2 },
  { codigo: 'PEN', nombre: 'Sol peruano', simbolo: 'S/', decimales: 2 },
  { codigo: 'CLP', nombre: 'Peso chileno', simbolo: '$', decimales: 0 },
  { codigo: 'ARS', nombre: 'Peso argentino', simbolo: '$', decimales: 2 },
  { codigo: 'BRL', nombre: 'Real brasileño', simbolo: 'R$', decimales: 2 },
  { codigo: 'UYU', nombre: 'Peso uruguayo', simbolo: '$U', decimales: 2 },
  { codigo: 'PYG', nombre: 'Guaraní paraguayo', simbolo: '₲', decimales: 0 },
  { codigo: 'BOB', nombre: 'Boliviano', simbolo: 'Bs.', decimales: 2 },
  { codigo: 'CRC', nombre: 'Colón costarricense', simbolo: '₡', decimales: 2 },
  { codigo: 'DOP', nombre: 'Peso dominicano', simbolo: 'RD$', decimales: 2 },
  { codigo: 'GTQ', nombre: 'Quetzal guatemalteco', simbolo: 'Q', decimales: 2 },
  { codigo: 'HNL', nombre: 'Lempira hondureño', simbolo: 'L', decimales: 2 },
  { codigo: 'NIO', nombre: 'Córdoba nicaragüense', simbolo: 'C$', decimales: 2 },
  { codigo: 'JMD', nombre: 'Dólar jamaiquino', simbolo: 'J$', decimales: 2 },
  { codigo: 'TTD', nombre: 'Dólar trinitense', simbolo: 'TT$', decimales: 2 },
  { codigo: 'HTG', nombre: 'Gourde haitiano', simbolo: 'G', decimales: 2 },
  { codigo: 'SRD', nombre: 'Dólar surinamés', simbolo: 'SRD', decimales: 2 },
];

const SUBDIVISIONES_CO = [
  { codigo: 'ANT', nombre: 'Antioquia', tipo: 'departamento' },
  { codigo: 'ATL', nombre: 'Atlántico', tipo: 'departamento' },
  { codigo: 'BOL', nombre: 'Bolívar', tipo: 'departamento' },
  { codigo: 'BOY', nombre: 'Boyacá', tipo: 'departamento' },
  { codigo: 'CAL', nombre: 'Caldas', tipo: 'departamento' },
  { codigo: 'CAU', nombre: 'Cauca', tipo: 'departamento' },
  { codigo: 'CES', nombre: 'Cesar', tipo: 'departamento' },
  { codigo: 'CUN', nombre: 'Cundinamarca', tipo: 'departamento' },
  { codigo: 'DC', nombre: 'Bogotá D.C.', tipo: 'distrito_capital' },
  { codigo: 'HUI', nombre: 'Huila', tipo: 'departamento' },
  { codigo: 'MAG', nombre: 'Magdalena', tipo: 'departamento' },
  { codigo: 'MET', nombre: 'Meta', tipo: 'departamento' },
  { codigo: 'NAR', nombre: 'Nariño', tipo: 'departamento' },
  { codigo: 'NSA', nombre: 'Norte de Santander', tipo: 'departamento' },
  { codigo: 'RIS', nombre: 'Risaralda', tipo: 'departamento' },
  { codigo: 'SAN', nombre: 'Santander', tipo: 'departamento' },
  { codigo: 'SUC', nombre: 'Sucre', tipo: 'departamento' },
  { codigo: 'TOL', nombre: 'Tolima', tipo: 'departamento' },
  { codigo: 'VAC', nombre: 'Valle del Cauca', tipo: 'departamento' },
];

const SUBDIVISIONES_MX = [
  { codigo: 'AGU', nombre: 'Aguascalientes', tipo: 'estado' },
  { codigo: 'BCN', nombre: 'Baja California', tipo: 'estado' },
  { codigo: 'BCS', nombre: 'Baja California Sur', tipo: 'estado' },
  { codigo: 'CAM', nombre: 'Campeche', tipo: 'estado' },
  { codigo: 'CHP', nombre: 'Chiapas', tipo: 'estado' },
  { codigo: 'CHH', nombre: 'Chihuahua', tipo: 'estado' },
  { codigo: 'CMX', nombre: 'Ciudad de México', tipo: 'ciudad_autonoma' },
  { codigo: 'COA', nombre: 'Coahuila', tipo: 'estado' },
  { codigo: 'COL', nombre: 'Colima', tipo: 'estado' },
  { codigo: 'DUR', nombre: 'Durango', tipo: 'estado' },
  { codigo: 'GUA', nombre: 'Guanajuato', tipo: 'estado' },
  { codigo: 'GRO', nombre: 'Guerrero', tipo: 'estado' },
  { codigo: 'HID', nombre: 'Hidalgo', tipo: 'estado' },
  { codigo: 'JAL', nombre: 'Jalisco', tipo: 'estado' },
  { codigo: 'MEX', nombre: 'Estado de México', tipo: 'estado' },
  { codigo: 'MIC', nombre: 'Michoacán', tipo: 'estado' },
  { codigo: 'MOR', nombre: 'Morelos', tipo: 'estado' },
  { codigo: 'NAY', nombre: 'Nayarit', tipo: 'estado' },
  { codigo: 'NLE', nombre: 'Nuevo León', tipo: 'estado' },
  { codigo: 'OAX', nombre: 'Oaxaca', tipo: 'estado' },
  { codigo: 'PUE', nombre: 'Puebla', tipo: 'estado' },
  { codigo: 'QUE', nombre: 'Querétaro', tipo: 'estado' },
  { codigo: 'ROO', nombre: 'Quintana Roo', tipo: 'estado' },
  { codigo: 'SLP', nombre: 'San Luis Potosí', tipo: 'estado' },
  { codigo: 'SIN', nombre: 'Sinaloa', tipo: 'estado' },
  { codigo: 'SON', nombre: 'Sonora', tipo: 'estado' },
  { codigo: 'TAB', nombre: 'Tabasco', tipo: 'estado' },
  { codigo: 'TAM', nombre: 'Tamaulipas', tipo: 'estado' },
  { codigo: 'TLA', nombre: 'Tlaxcala', tipo: 'estado' },
  { codigo: 'VER', nombre: 'Veracruz', tipo: 'estado' },
  { codigo: 'YUC', nombre: 'Yucatán', tipo: 'estado' },
  { codigo: 'ZAC', nombre: 'Zacatecas', tipo: 'estado' },
];

const PAQUETE_CO = {
  pais_codigo: 'CO',
  version: '2026.1',
  impuestos: {
    iva: { tasa_general: 19, tasa_reducida: 5, exento: 0 },
    iva_categorias: [
      { codigo: 'IVA19', nombre: 'IVA General 19%', tasa: 19 },
      { codigo: 'IVA5', nombre: 'IVA Reducido 5%', tasa: 5 },
      { codigo: 'IVA0', nombre: 'Exento de IVA', tasa: 0 },
      { codigo: 'EXCL', nombre: 'Excluido de IVA', tasa: 0 },
    ],
  },
  retenciones: {
    retefuente: [
      { concepto: 'compras_generales', tasa: 2.5, base_minima_uvt: 27 },
      { concepto: 'servicios_generales', tasa: 4, base_minima_uvt: 4 },
      { concepto: 'servicios_profesionales', tasa: 11, base_minima_uvt: 4 },
      { concepto: 'arrendamientos', tasa: 3.5, base_minima_uvt: 27 },
      { concepto: 'honorarios', tasa: 10, base_minima_uvt: 0 },
    ],
    reteiva: { tasa: 15 },
    reteica: { nota: 'Varía por municipio, configurar por sede' },
    uvt_2026: 49799,
  },
  facturacion_electronica: {
    sistema: 'DIAN',
    formato: 'UBL 2.1',
    hash: 'SHA-384',
    campo_hash: 'CUFE',
    ambientes: ['pruebas', 'produccion'],
    url_pruebas: 'https://vpfe-hab.dian.gov.co/WcfDianCustomerServices.svc',
    url_produccion: 'https://vpfe.dian.gov.co/WcfDianCustomerServices.svc',
    profile_execution_pruebas: '2',
    profile_execution_produccion: '1',
    tipos_documento: ['FV', 'NC', 'ND', 'DS'],
  },
  plan_cuentas_template: [
    { codigo: '1', nombre: 'Activo', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '11', nombre: 'Disponible', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '1105', nombre: 'Caja', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '1110', nombre: 'Bancos', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '13', nombre: 'Deudores', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '1305', nombre: 'Clientes', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '14', nombre: 'Inventarios', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '15', nombre: 'Propiedades, planta y equipo', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '1520', nombre: 'Maquinaria y equipo', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '1592', nombre: 'Depreciación acumulada', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '2', nombre: 'Pasivo', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '21', nombre: 'Obligaciones financieras', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '22', nombre: 'Proveedores', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '2205', nombre: 'Proveedores nacionales', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '23', nombre: 'Cuentas por pagar', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '24', nombre: 'Impuestos, gravámenes y tasas', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '2408', nombre: 'IVA por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '25', nombre: 'Obligaciones laborales', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '3', nombre: 'Patrimonio', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '31', nombre: 'Capital social', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '36', nombre: 'Resultados del ejercicio', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '4', nombre: 'Ingresos', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '41', nombre: 'Ingresos operacionales', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '4135', nombre: 'Comercio al por mayor y menor', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '42', nombre: 'Ingresos no operacionales', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '5', nombre: 'Gastos', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '51', nombre: 'Gastos operacionales de administración', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '5160', nombre: 'Depreciaciones', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '52', nombre: 'Gastos operacionales de ventas', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '6', nombre: 'Costos de ventas', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '61', nombre: 'Costo de ventas y prestación de servicios', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
  ],
  regulaciones: {
    normativa_contable: 'NIIF para PYMES (Grupo 2)',
    smmlv_2026: 1423500,
    auxilio_transporte_2026: 200000,
    salud_empleador: 8.5,
    salud_empleado: 4,
    pension_empleador: 12,
    pension_empleado: 4,
    arl_riesgo_1: 0.522,
  },
};

const PAQUETE_MX = {
  pais_codigo: 'MX',
  version: '2026.1',
  impuestos: {
    iva: { tasa_general: 16, tasa_frontera: 8, exento: 0 },
    iva_categorias: [
      { codigo: 'IVA16', nombre: 'IVA General 16%', tasa: 16 },
      { codigo: 'IVA8', nombre: 'IVA Frontera 8%', tasa: 8 },
      { codigo: 'IVA0', nombre: 'Tasa 0%', tasa: 0 },
      { codigo: 'EXENTO', nombre: 'Exento', tasa: 0 },
    ],
    ieps: { nota: 'Impuesto Especial sobre Producción y Servicios — tasas varían por producto' },
  },
  retenciones: {
    isr: [
      { concepto: 'servicios_profesionales', tasa: 10 },
      { concepto: 'arrendamiento', tasa: 10 },
      { concepto: 'honorarios', tasa: 10 },
    ],
    iva_retenido: { tasa: 10.6667 },
    uma_2026: 113.14,
  },
  facturacion_electronica: {
    sistema: 'SAT',
    formato: 'CFDI 4.0',
    hash: 'SHA-256',
    campo_hash: 'UUID',
    ambientes: ['pruebas', 'produccion'],
    url_timbrado: 'Vía PAC autorizado',
    tipos_documento: ['I', 'E', 'P', 'N', 'T'],
    complementos: ['pagos20', 'nomina12', 'carta_porte31'],
    regimenes_fiscales: [
      { clave: '601', nombre: 'General de Ley Personas Morales' },
      { clave: '603', nombre: 'Personas Morales con Fines no Lucrativos' },
      { clave: '612', nombre: 'Personas Físicas con Actividades Empresariales y Profesionales' },
      { clave: '616', nombre: 'Sin obligaciones fiscales' },
      { clave: '621', nombre: 'Incorporación Fiscal' },
      { clave: '626', nombre: 'Régimen Simplificado de Confianza' },
    ],
  },
  plan_cuentas_template: [
    { codigo: '100', nombre: 'Activo', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '110', nombre: 'Activo circulante', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '111', nombre: 'Efectivo y equivalentes', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '112', nombre: 'Cuentas por cobrar', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '115', nombre: 'Inventarios', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '120', nombre: 'Activo no circulante', tipo: 'grupo', naturaleza: 'debito', nivel: 2 },
    { codigo: '121', nombre: 'Propiedades, planta y equipo', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '122', nombre: 'Depreciación acumulada', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '200', nombre: 'Pasivo', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '210', nombre: 'Pasivo a corto plazo', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '211', nombre: 'Proveedores', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '213', nombre: 'IVA por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '214', nombre: 'ISR por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '300', nombre: 'Capital contable', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '310', nombre: 'Capital social', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '350', nombre: 'Resultado del ejercicio', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '400', nombre: 'Ingresos', tipo: 'grupo', naturaleza: 'credito', nivel: 1 },
    { codigo: '410', nombre: 'Ingresos por ventas', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '500', nombre: 'Costos', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '510', nombre: 'Costo de ventas', tipo: 'subcuenta', naturaleza: 'debito', nivel: 2 },
    { codigo: '600', nombre: 'Gastos de operación', tipo: 'grupo', naturaleza: 'debito', nivel: 1 },
    { codigo: '610', nombre: 'Gastos de administración', tipo: 'subcuenta', naturaleza: 'debito', nivel: 2 },
    { codigo: '620', nombre: 'Gastos de venta', tipo: 'subcuenta', naturaleza: 'debito', nivel: 2 },
    { codigo: '630', nombre: 'Depreciaciones', tipo: 'subcuenta', naturaleza: 'debito', nivel: 2 },
    { codigo: '113', nombre: 'IVA acreditable', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '114', nombre: 'Anticipos a proveedores', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '116', nombre: 'Pagos anticipados', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '123', nombre: 'Activos intangibles', tipo: 'subcuenta', naturaleza: 'debito', nivel: 3 },
    { codigo: '212', nombre: 'Acreedores diversos', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '215', nombre: 'ISR retenido por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '216', nombre: 'Sueldos y salarios por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '217', nombre: 'Cuotas IMSS por pagar', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '220', nombre: 'Pasivo a largo plazo', tipo: 'grupo', naturaleza: 'credito', nivel: 2 },
    { codigo: '221', nombre: 'Préstamos bancarios LP', tipo: 'subcuenta', naturaleza: 'credito', nivel: 3 },
    { codigo: '320', nombre: 'Reserva legal', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '330', nombre: 'Resultados acumulados', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '420', nombre: 'Otros ingresos', tipo: 'subcuenta', naturaleza: 'credito', nivel: 2 },
    { codigo: '640', nombre: 'Gastos financieros', tipo: 'subcuenta', naturaleza: 'debito', nivel: 2 },
  ],
  regulaciones: {
    normativa_contable: 'NIF (Normas de Información Financiera)',
    salario_minimo_2026: 278.80,
    aguinaldo_dias: 15,
    vacaciones_primer_ano: 12,
    prima_vacacional_pct: 25,
    ptu_pct: 10,
    imss_patronal_base: 20.40,
    infonavit_patronal_pct: 5,
    sar_patronal_pct: 2,
    declaracion_anual: 'Marzo (PM), Abril (PF)',
    contabilidad_electronica: 'Catálogo de cuentas y balanza de comprobación mensual al SAT',
    uso_cfdi_mas_comunes: ['G01', 'G03', 'P01', 'S01'],
  },
};

export async function seedGeografia(ds: DataSource) {
  const paisRepo = ds.getRepository('paises');
  const monedaRepo = ds.getRepository('monedas');
  const subRepo = ds.getRepository('subdivisiones');
  const paqueteRepo = ds.getRepository('paquetes_pais');

  const paisCount = await paisRepo.count();
  if (paisCount > 0) {
    console.log(`  Skipping geography seed — ${paisCount} paises already exist`);
    return;
  }

  console.log('  Seeding geography...');

  for (const p of PAISES) {
    await paisRepo.save(paisRepo.create(p));
  }
  console.log(`    ${PAISES.length} países`);

  for (const m of MONEDAS) {
    await monedaRepo.save(monedaRepo.create(m));
  }
  console.log(`    ${MONEDAS.length} monedas`);

  for (const s of SUBDIVISIONES_CO) {
    await subRepo.save(subRepo.create({ pais_codigo: 'CO', ...s }));
  }
  console.log(`    ${SUBDIVISIONES_CO.length} subdivisiones CO`);

  for (const s of SUBDIVISIONES_MX) {
    await subRepo.save(subRepo.create({ pais_codigo: 'MX', ...s }));
  }
  console.log(`    ${SUBDIVISIONES_MX.length} subdivisiones MX`);

  await paqueteRepo.save(paqueteRepo.create(PAQUETE_CO));
  await paqueteRepo.save(paqueteRepo.create(PAQUETE_MX));
  console.log('    2 paquetes país (CO, MX)');
}
