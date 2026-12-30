/**
 * FULL SEED — development & demo only.
 *
 * Runs production seed (plans, config, geography) PLUS demo data
 * (Asmetales tenant, demo employees, invoices, 19 fictitious tenants).
 *
 * NEVER run this in production. Use `npm run seed:production` instead.
 */
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { databaseConfig } from '../config/database.config';
import { seedPlanes } from '../modules/licencias/seed-planes';
import { seedConfiguracion } from '../modules/configuracion/seed-configuracion';

interface ClienteData {
  nombre: string;
  nit?: string | null;
  contacto?: string;
  email?: string;
  telefono?: string;
  direccion?: string;
  ciudad: string;
  pais: string;
  observaciones?: string;
}

interface ActivoData {
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  serie?: string;
  tipo: string;
  categoria: string;
  ubicacion: string;
  clienteNombre: string;
  estado: string;
  horometro: number;
  fecha_instalacion?: string;
  valor_adquisicion?: number;
  vida_util_horas?: number;
  especificaciones?: Record<string, any>;
}

async function seed() {
  const ds = new DataSource({ ...(databaseConfig() as any), entities: [__dirname + '/../**/*.entity{.ts,.js}'] });
  await ds.initialize();
  console.log('Connected to database');

  const empresaRepo = ds.getRepository('empresas');
  const rolRepo = ds.getRepository('roles');
  const usuarioRepo = ds.getRepository('usuarios');
  const clienteRepo = ds.getRepository('clientes');
  const productoRepo = ds.getRepository('productos');
  const activoRepo = ds.getRepository('activos_cmms');

  // ── Empresa ──────────────────────────────────────────────────
  let empresa = await empresaRepo.findOne({ where: { nit: '900123456-1' } });
  if (!empresa) {
    empresa = await empresaRepo.save({
      nit: '900123456-1',
      razon_social: 'Asmetales Ingeniería S.A.S.',
      nombre_comercial: 'Asmetales',
      direccion: 'Cra 68D #24B-86 Bod 123, Bogotá',
      ciudad: 'Bogotá',
      departamento: 'Cundinamarca',
      email: 'info@asm360.com.co',
    });
    console.log('Empresa created:', empresa.id);
  }
  const eid = empresa.id;

  // ── Roles predefinidos ────────────────────────────────────────
  const rolesDef = [
    { nombre: 'Administrador', descripcion: 'Acceso total al sistema', color: '#3b82f6', permisos: ['*'], es_predefinido: true },
    { nombre: 'Técnico', descripcion: 'Operaciones CMMS: activos, OT, planes, inspecciones', color: '#06b6d4', es_predefinido: true,
      permisos: ['dashboard:ver','activos:ver','activos:crear','activos:editar','ot:ver','ot:crear','ot:editar','planes-pm:ver','planes-pm:crear','planes-pm:editar','fallas:ver','fallas:crear','codigos-servicio:ver','inventario:ver','ordenes-servicio:ver','ordenes-servicio:crear','ordenes-servicio:editar'] },
    { nombre: 'Almacenista/Inventarios', descripcion: 'Gestión de inventario, kardex, compras y productos', color: '#f59e0b', es_predefinido: true,
      permisos: ['dashboard:ver','inventario:ver','inventario:crear','inventario:editar','inventario:eliminar','kardex:ver','productos:ver','productos:crear','productos:editar','compras:ver','compras:crear','compras:editar'] },
    { nombre: 'Contador/Asesor', descripcion: 'Módulos financieros: contabilidad, facturación, tesorería, nómina', color: '#10b981', es_predefinido: true,
      permisos: ['dashboard:ver','contabilidad:ver','contabilidad:crear','contabilidad:editar','facturacion:ver','facturacion:crear','facturacion:editar','cartera:ver','cartera:crear','cartera:editar','tesoreria:ver','tesoreria:crear','tesoreria:editar','nomina:ver','nomina:crear','nomina:editar','activos-fijos:ver','activos-fijos:crear','activos-fijos:editar','proyectos:ver'] },
    { nombre: 'Operador POS', descripcion: 'Punto de venta y consulta de inventario', color: '#8b5cf6', es_predefinido: true,
      permisos: ['dashboard:ver','pos:ver','pos:crear','productos:ver','inventario:ver','clientes:ver'] },
    { nombre: 'Vendedor/Comercial', descripcion: 'Cotizaciones, clientes, facturación y órdenes de servicio', color: '#f97316', es_predefinido: true,
      permisos: ['dashboard:ver','clientes:ver','clientes:crear','clientes:editar','cotizaciones:ver','cotizaciones:crear','cotizaciones:editar','facturacion:ver','facturacion:crear','ordenes-servicio:ver','ordenes-servicio:crear','ordenes-servicio:editar','activos:ver','productos:ver'] },
  ];
  const rolMap: Record<string, any> = {};
  for (const rd of rolesDef) {
    let rol = await rolRepo.findOne({ where: { empresa_id: eid, nombre: rd.nombre } });
    if (!rol) {
      rol = await rolRepo.save({ empresa_id: eid, ...rd });
    } else if (!rol.es_predefinido) {
      await rolRepo.update(rol.id, { es_predefinido: rd.es_predefinido, descripcion: rd.descripcion, color: rd.color, permisos: rd.permisos });
      rol = await rolRepo.findOne({ where: { id: rol.id } });
    }
    rolMap[rd.nombre] = rol;
  }
  const rolAdmin = rolMap['Administrador'] || rolMap['administrador'];
  const rolTecnico = rolMap['Técnico'] || rolMap['tecnico'];
  console.log(`${rolesDef.length} predefined roles seeded`);

  // ── Usuarios ─────────────────────────────────────────────────
  const hash = await bcrypt.hash('Qazxsw21*_*/*_*', 10);
  let admin = await usuarioRepo.findOne({ where: { email: 'diego.gonzalez@asm360.com.co' } });
  if (!admin) {
    admin = await usuarioRepo.save({
      empresa_id: eid, rol_id: rolAdmin.id,
      nombre: 'Diego Gonzalez', email: 'diego.gonzalez@asm360.com.co',
      password_hash: hash, cargo: 'Director General',
      es_super_admin: true,
    });
    console.log('Admin user created');
  } else if (!admin.es_super_admin) {
    await usuarioRepo.update(admin.id, { es_super_admin: true });
    console.log('Admin user upgraded to super admin');
  }

  const hashTec = await bcrypt.hash('tecnico123', 10);
  let tec1 = await usuarioRepo.findOne({ where: { email: 'carlos.martinez@asm360.com.co' } });
  if (!tec1) {
    tec1 = await usuarioRepo.save({
      empresa_id: eid, rol_id: rolTecnico.id,
      nombre: 'Carlos Martínez', email: 'carlos.martinez@asm360.com.co',
      password_hash: hashTec, cargo: 'Técnico Senior',
    });
  }

  let tec2 = await usuarioRepo.findOne({ where: { email: 'andres.lopez@asm360.com.co' } });
  if (!tec2) {
    tec2 = await usuarioRepo.save({
      empresa_id: eid, rol_id: rolTecnico.id,
      nombre: 'Andrés López', email: 'andres.lopez@asm360.com.co',
      password_hash: hashTec, cargo: 'Técnico de Campo',
    });
  }

  // ── Clientes (18 empresas de compostaje/aseo en Colombia + internacionales) ──
  const clientesData: ClienteData[] = [
    { nombre: 'Interaseo S.A.S. E.S.P.', nit: '800186936-1', contacto: 'Ricardo Hernández', email: 'operaciones@interaseo.com.co', telefono: '604-4441234', direccion: 'Cra 43A #1Sur-100 Of 1402', ciudad: 'Medellín', pais: 'Colombia', observaciones: 'Operador de aseo urbano en 36 municipios. Principal cliente Backhus en Colombia.' },
    { nombre: 'Veolia Colombia S.A.', nit: '830053200-5', contacto: 'Patricia Morales', email: 'soporte.tecnico@veolia.com.co', telefono: '601-7430123', direccion: 'Cra 7 #71-21 Torre B Piso 12', ciudad: 'Bogotá', pais: 'Colombia', observaciones: 'Multinacional de servicios ambientales. Planta de compostaje Mondoñedo.' },
    { nombre: 'ProActiva Medio Ambiente S.A.', nit: '830024380-7', contacto: 'Manuel Ospina', email: 'mantenimiento@proactiva.com.co', telefono: '607-6391020', direccion: 'Km 5 vía Girón-Zapatoca', ciudad: 'Bucaramanga', pais: 'Colombia', observaciones: 'Operador de relleno sanitario El Carrasco y planta de compostaje.' },
    { nombre: 'Empresas Varias de Medellín E.S.P.', nit: '890905211-0', contacto: 'Jorge Restrepo', email: 'maquinaria@emvarias.com.co', telefono: '604-4445678', direccion: 'Calle 44 #53-01', ciudad: 'Medellín', pais: 'Colombia', observaciones: 'Empresa pública de aseo de Medellín. Planta La Pradera.' },
    { nombre: 'Triple A S.A. E.S.P.', nit: '890101815-5', contacto: 'Alejandro Barrera', email: 'planta.compost@triplea.com.co', telefono: '605-3681200', direccion: 'Cra 58 #68-100', ciudad: 'Barranquilla', pais: 'Colombia', observaciones: 'Acueducto y aseo de Barranquilla. Planta de compostaje Parque Ambiental Los Pocitos.' },
    { nombre: 'Bioagricola del Llano S.A. E.S.P.', nit: '900086234-2', contacto: 'Fabio Castañeda', email: 'operaciones@bioagricola.com', telefono: '608-6621700', direccion: 'Vereda Barcelona Km 7', ciudad: 'Villavicencio', pais: 'Colombia', observaciones: 'Operador de relleno y compostaje en los Llanos Orientales.' },
    { nombre: 'Ciudad Limpia Bogotá S.A. E.S.P.', nit: '830091798-3', contacto: 'Liliana Vega', email: 'flota@ciudadlimpia.com.co', telefono: '601-3103456', direccion: 'Av Calle 17 #69B-26', ciudad: 'Bogotá', pais: 'Colombia', observaciones: 'Operador de aseo zona suroccidente Bogotá. Estación de aprovechamiento orgánico.' },
    { nombre: 'Promoambiental Distrito S.A.S. E.S.P.', nit: '900931299-1', contacto: 'Hernando Suárez', email: 'maquinaria.pesada@promoambiental.com.co', telefono: '601-7441800', direccion: 'Cra 11A #94-45 Of 601', ciudad: 'Bogotá', pais: 'Colombia', observaciones: 'Operador de aseo zona norte Bogotá. Planta de compostaje modular.' },
    { nombre: 'LIME S.A. E.S.P.', nit: '830067028-7', contacto: 'Sandra Méndez', email: 'equipos@lime.com.co', telefono: '601-2920900', direccion: 'Calle 18A #69G-15', ciudad: 'Bogotá', pais: 'Colombia', observaciones: 'Operador de aseo zona suroriental Bogotá. Centro de aprovechamiento La Alquería.' },
    { nombre: 'Atesa de Occidente S.A. E.S.P.', nit: '805012813-4', contacto: 'Fernando Llanos', email: 'planta@atesaoccidente.com', telefono: '602-3301450', direccion: 'Calle 5 #39-67 Piso 8', ciudad: 'Cali', pais: 'Colombia', observaciones: 'Operador de aseo Cali y Valle del Cauca. Planta de tratamiento de orgánicos.' },
    { nombre: 'Palmaseo S.A. E.S.P.', nit: '900153487-6', contacto: 'Rodrigo Peña', email: 'gerencia@palmaseo.com', telefono: '602-2850300', direccion: 'Calle 42 #31-28', ciudad: 'Palmira', pais: 'Colombia', observaciones: 'Operador de aseo de Palmira. Planta de compostaje zona agroindustrial.' },
    { nombre: 'Serviaseo S.A. E.S.P.', nit: '890704803-1', contacto: 'Gloria Rojas', email: 'operaciones@serviaseo.com.co', telefono: '608-2634500', direccion: 'Calle 25 #3-39', ciudad: 'Ibagué', pais: 'Colombia', observaciones: 'Operador de aseo de Ibagué. Parque ambiental con compostaje industrial.' },
    { nombre: 'EMAS Manizales S.A. E.S.P.', nit: '890801117-2', contacto: 'Carolina Arango', email: 'mantenimiento@emas.gov.co', telefono: '606-8841200', direccion: 'Cra 21 #29-29 Piso 4', ciudad: 'Manizales', pais: 'Colombia', observaciones: 'Empresa de aseo de Manizales. Planta de compostaje zona cafetera.' },
    { nombre: 'Aseo Urbano S.A.S. E.S.P.', nit: '900289754-8', contacto: 'Mauricio Gutiérrez', email: 'equipos@aseourbano.com.co', telefono: '606-3340200', direccion: 'Cra 8 #24-01', ciudad: 'Pereira', pais: 'Colombia', observaciones: 'Operador de aseo en Risaralda. Planta de aprovechamiento La Glorita.' },
    { nombre: 'Rediba S.A.S.', nit: '900412367-5', contacto: 'Javier Cardona', email: 'proyectos@rediba.com.co', telefono: '605-6604500', direccion: 'Av Pedro de Heredia Sector Bazurto', ciudad: 'Cartagena', pais: 'Colombia', observaciones: 'Gestión integral de residuos región Caribe. Planta de compostaje Turbaco.' },
    { nombre: 'Compost Santander S.A.S.', nit: '901234567-3', contacto: 'Alberto Rueda', email: 'planta@compostsantander.com', telefono: '607-6971234', direccion: 'Km 12 Anillo Vial', ciudad: 'Bucaramanga', pais: 'Colombia', observaciones: 'Planta especializada de compostaje industrial. Proveedor de enmiendas orgánicas.' },
    { nombre: 'Eggersmann Anlagenbau GmbH', nit: null, contacto: 'Thomas Westerhoff', email: 'service@eggersmann.com', telefono: '+49-5742-7520', direccion: 'Bahnhofstraße 51', ciudad: 'Nettelstedt', pais: 'Alemania', observaciones: 'Fabricante de equipos Backhus. Equipos demo y en tránsito para Latam.' },
    { nombre: 'GreenCompost México S.A. de C.V.', nit: null, contacto: 'Luis Miguel Torres', email: 'operaciones@greencompost.mx', telefono: '+52-55-41237890', direccion: 'Av. Insurgentes Sur 1602', ciudad: 'Ciudad de México', pais: 'México', observaciones: 'Cliente internacional. Planta de compostaje Tultitlán, Estado de México.' },
  ];

  const clienteMap: Record<string, any> = {};
  for (const c of clientesData) {
    let existing = await clienteRepo.findOne({ where: { empresa_id: eid, nombre: c.nombre } });
    if (!existing) {
      existing = await clienteRepo.save({ empresa_id: eid, ...c });
    }
    clienteMap[c.nombre] = existing;
  }
  console.log(`${Object.keys(clienteMap).length} clients seeded`);

  // ── Productos / Repuestos (20 items específicos Backhus) ─────
  const productos = [
    { codigo: 'REP-HYD-001', nombre: 'Filtro hidráulico de alta presión Backhus', tipo: 'repuesto', categoria: 'Hidráulica', unidad_medida: 'und', precio_unitario: 450000 },
    { codigo: 'REP-HYD-002', nombre: 'Bomba hidráulica principal Rexroth A10V', tipo: 'repuesto', categoria: 'Hidráulica', unidad_medida: 'und', precio_unitario: 18500000 },
    { codigo: 'REP-HYD-003', nombre: 'Manguera hidráulica 3/4" SAE100 R2AT (metro)', tipo: 'repuesto', categoria: 'Hidráulica', unidad_medida: 'm', precio_unitario: 95000 },
    { codigo: 'REP-ROT-001', nombre: 'Punta de rotor Backhus (juego x6)', tipo: 'repuesto', categoria: 'Rotor', unidad_medida: 'jgo', precio_unitario: 3200000 },
    { codigo: 'REP-ROT-002', nombre: 'Correa de transmisión rotor principal', tipo: 'repuesto', categoria: 'Rotor', unidad_medida: 'und', precio_unitario: 2500000 },
    { codigo: 'REP-ROT-003', nombre: 'Rodamiento rotor SKF 22320 E', tipo: 'repuesto', categoria: 'Rotor', unidad_medida: 'und', precio_unitario: 1850000 },
    { codigo: 'REP-TRD-001', nombre: 'Cadena de orugas completa (juego)', tipo: 'repuesto', categoria: 'Tren de rodaje', unidad_medida: 'jgo', precio_unitario: 24000000 },
    { codigo: 'REP-TRD-002', nombre: 'Zapata de oruga 600mm', tipo: 'repuesto', categoria: 'Tren de rodaje', unidad_medida: 'und', precio_unitario: 380000 },
    { codigo: 'REP-TRD-003', nombre: 'Rueda guía delantera', tipo: 'repuesto', categoria: 'Tren de rodaje', unidad_medida: 'und', precio_unitario: 4200000 },
    { codigo: 'REP-MOT-001', nombre: 'Filtro de aceite motor Deutz', tipo: 'repuesto', categoria: 'Motor', unidad_medida: 'und', precio_unitario: 185000 },
    { codigo: 'REP-MOT-002', nombre: 'Filtro de aire primario motor', tipo: 'repuesto', categoria: 'Motor', unidad_medida: 'und', precio_unitario: 320000 },
    { codigo: 'REP-MOT-003', nombre: 'Filtro de combustible separador agua', tipo: 'repuesto', categoria: 'Motor', unidad_medida: 'und', precio_unitario: 210000 },
    { codigo: 'REP-ELE-001', nombre: 'Sensor de temperatura motor Deutz', tipo: 'repuesto', categoria: 'Electrónica', unidad_medida: 'und', precio_unitario: 380000 },
    { codigo: 'REP-ELE-002', nombre: 'Panel de control pantalla táctil 10"', tipo: 'repuesto', categoria: 'Electrónica', unidad_medida: 'und', precio_unitario: 8500000 },
    { codigo: 'REP-IRR-001', nombre: 'Boquilla de irrigación completa', tipo: 'repuesto', categoria: 'Irrigación', unidad_medida: 'und', precio_unitario: 420000 },
    { codigo: 'INS-LUB-001', nombre: 'Aceite hidráulico ISO 46 (galón)', tipo: 'insumo', categoria: 'Lubricantes', unidad_medida: 'gal', precio_unitario: 85000 },
    { codigo: 'INS-LUB-002', nombre: 'Aceite de motor 15W-40 (galón)', tipo: 'insumo', categoria: 'Lubricantes', unidad_medida: 'gal', precio_unitario: 75000 },
    { codigo: 'INS-LUB-003', nombre: 'Grasa EP2 multiuso (kg)', tipo: 'insumo', categoria: 'Lubricantes', unidad_medida: 'kg', precio_unitario: 32000 },
    { codigo: 'SRV-INS-001', nombre: 'Servicio de inspección técnica Backhus', tipo: 'servicio', categoria: 'Inspección', unidad_medida: 'srv', precio_unitario: 5000000 },
    { codigo: 'SRV-MTO-001', nombre: 'Servicio de mantenimiento preventivo 500h', tipo: 'servicio', categoria: 'Mantenimiento', unidad_medida: 'srv', precio_unitario: 8500000 },
  ];
  for (const p of productos) {
    const exists = await productoRepo.findOne({ where: { empresa_id: eid, codigo: p.codigo } });
    if (!exists) await productoRepo.save({ empresa_id: eid, ...p });
  }
  console.log(`${productos.length} products seeded`);

  // ── 52 Equipos Backhus distribuidos en clientes ──────────────
  const activosData: ActivoData[] = [
    // ── Interaseo S.A.S. E.S.P. — 7 equipos ──
    { codigo: 'BCH-A50-001', nombre: 'Backhus A50 Interaseo Medellín #1', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2019-0147', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Medellín - Planta La Pradera', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 8720, fecha_instalacion: '2019-03-15', valor_adquisicion: 1200000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A50-002', nombre: 'Backhus A50 Interaseo Medellín #2', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2020-0203', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Medellín - Planta La Pradera', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 6340, fecha_instalacion: '2020-07-22', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-001', nombre: 'Backhus A55 Interaseo Cúcuta', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2021-0089', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Cúcuta - Planta El Guayabal', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 4520, fecha_instalacion: '2021-01-10', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-CON60-001', nombre: 'Backhus CON60 Interaseo Medellín', marca: 'Backhus', modelo: 'CON 60', serie: 'C60-2018-0034', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Medellín - Planta La Pradera', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'en_mantenimiento', horometro: 11200, fecha_instalacion: '2018-06-20', valor_adquisicion: 2100000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 3800, sistema: 'CONVAERO', automatizado: true } },
    { codigo: 'BCH-A30-001', nombre: 'Backhus A30 Interaseo Montería', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2022-0156', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Montería - Planta Loma Grande', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 2800, fecha_instalacion: '2022-04-05', valor_adquisicion: 580000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0, transporte: 'cabe 2 en contenedor 20 pies' } },
    { codigo: 'BCH-A75-001', nombre: 'Backhus A75 Interaseo Yotoco', marca: 'Backhus', modelo: 'A 75', serie: 'A75-2023-0012', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Yotoco, Valle - Planta Regional', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 1950, fecha_instalacion: '2023-02-28', valor_adquisicion: 3200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 7000, ancho_pila_m: 7.5, peso_ton: 33 } },
    { codigo: 'BCH-A50-003', nombre: 'Backhus A50 Interaseo Sincelejo', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2024-0301', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Sincelejo - Parque Ambiental', clienteNombre: 'Interaseo S.A.S. E.S.P.', estado: 'operativo', horometro: 890, fecha_instalacion: '2024-09-12', valor_adquisicion: 1350000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },

    // ── Veolia Colombia S.A. — 5 equipos ──
    { codigo: 'BCH-A55-002', nombre: 'Backhus A55 Veolia Mondoñedo', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2020-0067', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Mosquera - Planta Mondoñedo', clienteNombre: 'Veolia Colombia S.A.', estado: 'operativo', horometro: 7100, fecha_instalacion: '2020-02-14', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A50-004', nombre: 'Backhus A50 Veolia Mondoñedo #2', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2021-0188', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Mosquera - Planta Mondoñedo', clienteNombre: 'Veolia Colombia S.A.', estado: 'operativo', horometro: 5400, fecha_instalacion: '2021-05-20', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-CON80-001', nombre: 'Backhus CON80 Veolia Mondoñedo', marca: 'Backhus', modelo: 'CON 80', serie: 'C80-2019-0008', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Mosquera - Planta Mondoñedo', clienteNombre: 'Veolia Colombia S.A.', estado: 'operativo', horometro: 9850, fecha_instalacion: '2019-08-01', valor_adquisicion: 3800000000, vida_util_horas: 35000, especificaciones: { potencia_kw: 708, capacidad_m3h: 6000, ancho_pila_m: 8.0, doble_motor: true } },
    { codigo: 'BCH-A30-002', nombre: 'Backhus A30 Veolia Tunja', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2023-0201', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Tunja - Centro de Aprovechamiento', clienteNombre: 'Veolia Colombia S.A.', estado: 'operativo', horometro: 1650, fecha_instalacion: '2023-06-15', valor_adquisicion: 580000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },
    { codigo: 'BCH-A55-003', nombre: 'Backhus A55 Veolia Villavicencio', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2024-0112', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Villavicencio - Parque Ambiental', clienteNombre: 'Veolia Colombia S.A.', estado: 'inactivo', horometro: 320, fecha_instalacion: '2024-11-01', valor_adquisicion: 1700000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },

    // ── ProActiva Medio Ambiente — 4 equipos ──
    { codigo: 'BCH-A50-005', nombre: 'Backhus A50 ProActiva Bucaramanga', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2019-0165', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Girón - Relleno El Carrasco', clienteNombre: 'ProActiva Medio Ambiente S.A.', estado: 'operativo', horometro: 7800, fecha_instalacion: '2019-05-10', valor_adquisicion: 1200000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-004', nombre: 'Backhus A55 ProActiva Bucaramanga', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2020-0098', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Girón - Relleno El Carrasco', clienteNombre: 'ProActiva Medio Ambiente S.A.', estado: 'operativo', horometro: 6200, fecha_instalacion: '2020-09-30', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A30-003', nombre: 'Backhus A30 ProActiva Barrancabermeja', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2021-0145', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Barrancabermeja - Planta Municipal', clienteNombre: 'ProActiva Medio Ambiente S.A.', estado: 'operativo', horometro: 3900, fecha_instalacion: '2021-07-20', valor_adquisicion: 580000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },
    { codigo: 'BCH-CON60-002', nombre: 'Backhus CON60 ProActiva Bucaramanga', marca: 'Backhus', modelo: 'CON 60', serie: 'C60-2022-0045', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Girón - Relleno El Carrasco', clienteNombre: 'ProActiva Medio Ambiente S.A.', estado: 'en_mantenimiento', horometro: 4100, fecha_instalacion: '2022-03-15', valor_adquisicion: 2100000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 3800, sistema: 'CONVAERO', automatizado: true } },

    // ── EMVARIAS E.S.P. — 4 equipos ──
    { codigo: 'BCH-A75-002', nombre: 'Backhus A75 EMVARIAS La Pradera', marca: 'Backhus', modelo: 'A 75', serie: 'A75-2020-0018', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Don Matías - Planta La Pradera', clienteNombre: 'Empresas Varias de Medellín E.S.P.', estado: 'operativo', horometro: 6800, fecha_instalacion: '2020-01-25', valor_adquisicion: 3200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 7000, ancho_pila_m: 7.5, peso_ton: 33 } },
    { codigo: 'BCH-A50-006', nombre: 'Backhus A50 EMVARIAS #1', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2018-0098', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Don Matías - Planta La Pradera', clienteNombre: 'Empresas Varias de Medellín E.S.P.', estado: 'operativo', horometro: 11500, fecha_instalacion: '2018-04-10', valor_adquisicion: 1150000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A50-007', nombre: 'Backhus A50 EMVARIAS #2', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2021-0220', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Don Matías - Planta La Pradera', clienteNombre: 'Empresas Varias de Medellín E.S.P.', estado: 'operativo', horometro: 4100, fecha_instalacion: '2021-11-05', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-CON80-002', nombre: 'Backhus CON80 EMVARIAS', marca: 'Backhus', modelo: 'CON 80', serie: 'C80-2022-0015', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Don Matías - Planta La Pradera', clienteNombre: 'Empresas Varias de Medellín E.S.P.', estado: 'operativo', horometro: 3700, fecha_instalacion: '2022-08-18', valor_adquisicion: 3800000000, vida_util_horas: 35000, especificaciones: { potencia_kw: 708, capacidad_m3h: 6000, ancho_pila_m: 8.0, doble_motor: true } },

    // ── Triple A — 3 equipos ──
    { codigo: 'BCH-A50-008', nombre: 'Backhus A50 Triple A Los Pocitos', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2020-0178', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Galapa - Parque Los Pocitos', clienteNombre: 'Triple A S.A. E.S.P.', estado: 'operativo', horometro: 5900, fecha_instalacion: '2020-04-20', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-005', nombre: 'Backhus A55 Triple A Los Pocitos', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2022-0101', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Galapa - Parque Los Pocitos', clienteNombre: 'Triple A S.A. E.S.P.', estado: 'operativo', horometro: 3400, fecha_instalacion: '2022-06-10', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A30-004', nombre: 'Backhus A30 Triple A Soledad', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2024-0188', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Soledad - Estación de transferencia', clienteNombre: 'Triple A S.A. E.S.P.', estado: 'operativo', horometro: 450, fecha_instalacion: '2024-06-01', valor_adquisicion: 620000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },

    // ── Bioagricola del Llano — 3 equipos ──
    { codigo: 'BCH-A50-009', nombre: 'Backhus A50 Bioagricola Villavicencio', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2019-0134', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Villavicencio - Parque Ecológico', clienteNombre: 'Bioagricola del Llano S.A. E.S.P.', estado: 'operativo', horometro: 8200, fecha_instalacion: '2019-06-18', valor_adquisicion: 1200000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-006', nombre: 'Backhus A55 Bioagricola Villavicencio', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2021-0077', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Villavicencio - Parque Ecológico', clienteNombre: 'Bioagricola del Llano S.A. E.S.P.', estado: 'en_mantenimiento', horometro: 4800, fecha_instalacion: '2021-03-22', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A30-005', nombre: 'Backhus A30 Bioagricola Acacías', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2023-0167', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Acacías - Planta Compostaje', clienteNombre: 'Bioagricola del Llano S.A. E.S.P.', estado: 'operativo', horometro: 1200, fecha_instalacion: '2023-09-01', valor_adquisicion: 580000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },

    // ── Ciudad Limpia Bogotá — 3 equipos ──
    { codigo: 'BCH-A50-010', nombre: 'Backhus A50 Ciudad Limpia Kennedy', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2021-0245', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Estación Kennedy', clienteNombre: 'Ciudad Limpia Bogotá S.A. E.S.P.', estado: 'operativo', horometro: 4100, fecha_instalacion: '2021-08-14', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-007', nombre: 'Backhus A55 Ciudad Limpia Bosa', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2023-0134', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Centro Aprovechamiento Bosa', clienteNombre: 'Ciudad Limpia Bogotá S.A. E.S.P.', estado: 'operativo', horometro: 2100, fecha_instalacion: '2023-04-10', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A30-006', nombre: 'Backhus A30 Ciudad Limpia Fontibón', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2024-0210', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Bogotá - Estación Fontibón', clienteNombre: 'Ciudad Limpia Bogotá S.A. E.S.P.', estado: 'operativo', horometro: 380, fecha_instalacion: '2024-10-15', valor_adquisicion: 620000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },

    // ── Promoambiental Distrito — 3 equipos ──
    { codigo: 'BCH-A50-011', nombre: 'Backhus A50 Promoambiental Usaquén', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2022-0267', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Planta Usaquén Norte', clienteNombre: 'Promoambiental Distrito S.A.S. E.S.P.', estado: 'operativo', horometro: 3600, fecha_instalacion: '2022-02-20', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A50-012', nombre: 'Backhus A50 Promoambiental Suba', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2023-0290', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Centro Aprovechamiento Suba', clienteNombre: 'Promoambiental Distrito S.A.S. E.S.P.', estado: 'operativo', horometro: 1800, fecha_instalacion: '2023-07-01', valor_adquisicion: 1350000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-CON60-003', nombre: 'Backhus CON60 Promoambiental', marca: 'Backhus', modelo: 'CON 60', serie: 'C60-2024-0056', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Bogotá - Planta Modular Norte', clienteNombre: 'Promoambiental Distrito S.A.S. E.S.P.', estado: 'operativo', horometro: 650, fecha_instalacion: '2024-05-10', valor_adquisicion: 2200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 3800, sistema: 'CONVAERO', automatizado: true } },

    // ── LIME — 2 equipos ──
    { codigo: 'BCH-A50-013', nombre: 'Backhus A50 LIME La Alquería', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2020-0199', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Centro La Alquería', clienteNombre: 'LIME S.A. E.S.P.', estado: 'operativo', horometro: 6700, fecha_instalacion: '2020-10-01', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A30-007', nombre: 'Backhus A30 LIME Usme', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2023-0178', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Bogotá - Estación Usme', clienteNombre: 'LIME S.A. E.S.P.', estado: 'operativo', horometro: 1400, fecha_instalacion: '2023-05-20', valor_adquisicion: 580000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },

    // ── Atesa de Occidente — 3 equipos ──
    { codigo: 'BCH-A55-008', nombre: 'Backhus A55 Atesa Cali', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2020-0082', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Yotoco - Planta Regional Valle', clienteNombre: 'Atesa de Occidente S.A. E.S.P.', estado: 'operativo', horometro: 7400, fecha_instalacion: '2020-03-12', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A50-014', nombre: 'Backhus A50 Atesa Cali #2', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2022-0255', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Yotoco - Planta Regional Valle', clienteNombre: 'Atesa de Occidente S.A. E.S.P.', estado: 'operativo', horometro: 3200, fecha_instalacion: '2022-05-18', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-CON80-003', nombre: 'Backhus CON80 Atesa Valle', marca: 'Backhus', modelo: 'CON 80', serie: 'C80-2023-0022', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Yotoco - Planta Regional Valle', clienteNombre: 'Atesa de Occidente S.A. E.S.P.', estado: 'operativo', horometro: 2100, fecha_instalacion: '2023-01-08', valor_adquisicion: 3800000000, vida_util_horas: 35000, especificaciones: { potencia_kw: 708, capacidad_m3h: 6000, ancho_pila_m: 8.0, doble_motor: true } },

    // ── Palmaseo — 2 equipos ──
    { codigo: 'BCH-A50-015', nombre: 'Backhus A50 Palmaseo Palmira', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2021-0210', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Palmira - Zona Agroindustrial', clienteNombre: 'Palmaseo S.A. E.S.P.', estado: 'operativo', horometro: 5100, fecha_instalacion: '2021-04-15', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A55-009', nombre: 'Backhus A55 Palmaseo Palmira', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2023-0145', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Palmira - Zona Agroindustrial', clienteNombre: 'Palmaseo S.A. E.S.P.', estado: 'en_reparacion', horometro: 1900, fecha_instalacion: '2023-08-20', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },

    // ── Serviaseo Ibagué — 2 equipos ──
    { codigo: 'BCH-A50-016', nombre: 'Backhus A50 Serviaseo Ibagué', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2020-0167', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Ibagué - Parque Ambiental', clienteNombre: 'Serviaseo S.A. E.S.P.', estado: 'operativo', horometro: 6400, fecha_instalacion: '2020-06-05', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-A30-008', nombre: 'Backhus A30 Serviaseo Ibagué', marca: 'Backhus', modelo: 'A 30', serie: 'A30-2024-0195', tipo: 'equipo_industrial', categoria: 'Volteadora compacta', ubicacion: 'Ibagué - Parque Ambiental', clienteNombre: 'Serviaseo S.A. E.S.P.', estado: 'operativo', horometro: 280, fecha_instalacion: '2024-08-10', valor_adquisicion: 620000000, vida_util_horas: 20000, especificaciones: { potencia_cv: 45, ancho_pila_m: 3.0 } },

    // ── EMAS Manizales — 2 equipos ──
    { codigo: 'BCH-A55-010', nombre: 'Backhus A55 EMAS Manizales', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2021-0088', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Manizales - Planta Compostaje', clienteNombre: 'EMAS Manizales S.A. E.S.P.', estado: 'operativo', horometro: 4600, fecha_instalacion: '2021-02-28', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A50-017', nombre: 'Backhus A50 EMAS Chinchiná', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2023-0278', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Chinchiná - Planta Zona Cafetera', clienteNombre: 'EMAS Manizales S.A. E.S.P.', estado: 'operativo', horometro: 1500, fecha_instalacion: '2023-10-15', valor_adquisicion: 1350000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },

    // ── Rediba — 2 equipos ──
    { codigo: 'BCH-A50-018', nombre: 'Backhus A50 Rediba Cartagena', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2022-0243', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Turbaco - Planta Compostaje', clienteNombre: 'Rediba S.A.S.', estado: 'operativo', horometro: 3800, fecha_instalacion: '2022-01-20', valor_adquisicion: 1250000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },
    { codigo: 'BCH-CON60-004', nombre: 'Backhus CON60 Rediba Turbaco', marca: 'Backhus', modelo: 'CON 60', serie: 'C60-2023-0061', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Turbaco - Planta Compostaje', clienteNombre: 'Rediba S.A.S.', estado: 'operativo', horometro: 2400, fecha_instalacion: '2023-03-01', valor_adquisicion: 2100000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 3800, sistema: 'CONVAERO', automatizado: true } },

    // ── Aseo Urbano Pereira — 2 equipos ──
    { codigo: 'BCH-A55-011', nombre: 'Backhus A55 Aseo Urbano La Glorita', marca: 'Backhus', modelo: 'A 55', serie: 'A55-2022-0105', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Pereira - Planta La Glorita', clienteNombre: 'Aseo Urbano S.A.S. E.S.P.', estado: 'operativo', horometro: 3100, fecha_instalacion: '2022-07-12', valor_adquisicion: 1600000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 254, capacidad_m3h: 4500, ancho_pila_m: 5.5, peso_ton: 18 } },
    { codigo: 'BCH-A50-019', nombre: 'Backhus A50 Aseo Urbano Dosquebradas', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2024-0310', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Dosquebradas - Estación Aprovechamiento', clienteNombre: 'Aseo Urbano S.A.S. E.S.P.', estado: 'operativo', horometro: 520, fecha_instalacion: '2024-07-20', valor_adquisicion: 1350000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },

    // ── Compost Santander — 2 equipos ──
    { codigo: 'BCH-A75-003', nombre: 'Backhus A75 Compost Santander', marca: 'Backhus', modelo: 'A 75', serie: 'A75-2021-0025', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Lebrija - Planta Industrial', clienteNombre: 'Compost Santander S.A.S.', estado: 'operativo', horometro: 5200, fecha_instalacion: '2021-06-01', valor_adquisicion: 3200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 7000, ancho_pila_m: 7.5, peso_ton: 33 } },
    { codigo: 'BCH-A50-020', nombre: 'Backhus A50 Compost Santander #2', marca: 'Backhus', modelo: 'A 50', serie: 'A50-2023-0285', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Lebrija - Planta Industrial', clienteNombre: 'Compost Santander S.A.S.', estado: 'operativo', horometro: 1700, fecha_instalacion: '2023-05-15', valor_adquisicion: 1350000000, vida_util_horas: 25000, especificaciones: { potencia_kw: 209, capacidad_m3h: 4000, ancho_pila_m: 5.0, peso_ton: 17 } },

    // ── Eggersmann (fabricante) — 2 equipos demo/stock ──
    { codigo: 'BCH-A75-004', nombre: 'Backhus A75 Demo Latam', marca: 'Backhus', modelo: 'A 75', serie: 'A75-2024-DEMO-01', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Bogotá - Bodega Asmetales (demo)', clienteNombre: 'Eggersmann Anlagenbau GmbH', estado: 'operativo', horometro: 180, fecha_instalacion: '2024-01-15', valor_adquisicion: 3200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 7000, ancho_pila_m: 7.5, peso_ton: 33, demo: true } },
    { codigo: 'BCH-CON80-004', nombre: 'Backhus CON80 Demo Latam', marca: 'Backhus', modelo: 'CON 80', serie: 'C80-2024-DEMO-01', tipo: 'equipo_industrial', categoria: 'En línea', ubicacion: 'Bogotá - Bodega Asmetales (demo)', clienteNombre: 'Eggersmann Anlagenbau GmbH', estado: 'inactivo', horometro: 95, fecha_instalacion: '2024-03-01', valor_adquisicion: 3800000000, vida_util_horas: 35000, especificaciones: { potencia_kw: 708, capacidad_m3h: 6000, ancho_pila_m: 8.0, doble_motor: true, demo: true } },

    // ── GreenCompost México — 1 equipo ──
    { codigo: 'BCH-A75-005', nombre: 'Backhus A75 GreenCompost Tultitlán', marca: 'Backhus', modelo: 'A 75', serie: 'A75-2023-0030', tipo: 'equipo_industrial', categoria: 'Volteadora', ubicacion: 'Tultitlán, Edo. México - Planta Industrial', clienteNombre: 'GreenCompost México S.A. de C.V.', estado: 'operativo', horometro: 2800, fecha_instalacion: '2023-04-22', valor_adquisicion: 3200000000, vida_util_horas: 30000, especificaciones: { potencia_kw: 447, capacidad_m3h: 7000, ancho_pila_m: 7.5, peso_ton: 33 } },
  ];

  for (const a of activosData) {
    const exists = await activoRepo.findOne({ where: { empresa_id: eid, codigo: a.codigo } });
    if (!exists) {
      const cliente = clienteMap[a.clienteNombre];
      const { clienteNombre, ...activoFields } = a;
      await activoRepo.save({
        empresa_id: eid,
        cliente_id: cliente?.id || null,
        ...activoFields,
      });
    }
  }
  console.log(`${activosData.length} Backhus assets seeded across ${clientesData.length} clients`);

  // Resumen por modelo
  const modelos: Record<string, number> = {};
  for (const a of activosData) {
    modelos[a.modelo] = (modelos[a.modelo] || 0) + 1;
  }
  console.log('Distribution by model:', modelos);

  // ══════════════════════════════════════════════════════════════
  // ERP — Plan de Cuentas PUC (Colombia), Cuentas Bancarias,
  //        Resolución DIAN, Facturas demo
  // ══════════════════════════════════════════════════════════════

  const cuentaRepo = ds.getRepository('plan_cuentas');
  const cuentaBancariaRepo = ds.getRepository('cuentas_bancarias');
  const resolucionRepo = ds.getRepository('resoluciones_dian');
  const facturaRepo = ds.getRepository('facturas');
  const detalleFacturaRepo = ds.getRepository('detalle_facturas');

  // ── Plan de cuentas PUC colombiano (cuentas principales para servicios industriales) ──
  const puc = [
    // Clase 1 — ACTIVO
    { codigo: '1', nombre: 'ACTIVO', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Activos', nivel: 1, permite_movimiento: false },
    { codigo: '11', nombre: 'DISPONIBLE', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 2, permite_movimiento: false },
    { codigo: '1105', nombre: 'Caja', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 3, permite_movimiento: false },
    { codigo: '110505', nombre: 'Caja general', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 4, permite_movimiento: true },
    { codigo: '110510', nombre: 'Cajas menores', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 4, permite_movimiento: true },
    { codigo: '1110', nombre: 'Bancos', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 3, permite_movimiento: false },
    { codigo: '111005', nombre: 'Bancos nacionales — cuentas corrientes', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 4, permite_movimiento: true },
    { codigo: '111010', nombre: 'Bancos nacionales — cuentas de ahorro', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Efectivo', nivel: 4, permite_movimiento: true },
    { codigo: '12', nombre: 'INVERSIONES', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Inversiones', nivel: 2, permite_movimiento: false },
    { codigo: '13', nombre: 'DEUDORES', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Cuentas por cobrar', nivel: 2, permite_movimiento: false },
    { codigo: '1305', nombre: 'Clientes', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Cuentas por cobrar', nivel: 3, permite_movimiento: false },
    { codigo: '130505', nombre: 'Clientes nacionales', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Cuentas por cobrar', nivel: 4, permite_movimiento: true },
    { codigo: '130510', nombre: 'Clientes del exterior', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Cuentas por cobrar', nivel: 4, permite_movimiento: true },
    { codigo: '1355', nombre: 'Anticipo de impuestos y contribuciones', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Otros activos', nivel: 3, permite_movimiento: false },
    { codigo: '135515', nombre: 'Retención en la fuente', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Otros activos', nivel: 4, permite_movimiento: true },
    { codigo: '135517', nombre: 'Impuesto a las ventas retenido', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Otros activos', nivel: 4, permite_movimiento: true },
    { codigo: '14', nombre: 'INVENTARIOS', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Inventarios', nivel: 2, permite_movimiento: false },
    { codigo: '1435', nombre: 'Mercancías no fabricadas por la empresa', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'Inventarios', nivel: 3, permite_movimiento: true },
    { codigo: '15', nombre: 'PROPIEDADES, PLANTA Y EQUIPO', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'PPE', nivel: 2, permite_movimiento: false },
    { codigo: '1520', nombre: 'Maquinaria y equipo', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'PPE', nivel: 3, permite_movimiento: true },
    { codigo: '1524', nombre: 'Equipo de oficina', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'PPE', nivel: 3, permite_movimiento: true },
    { codigo: '1528', nombre: 'Equipo de computación', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'PPE', nivel: 3, permite_movimiento: true },
    { codigo: '1540', nombre: 'Flota y equipo de transporte', tipo: 'activo', naturaleza: 'debito', grupo_niif: 'PPE', nivel: 3, permite_movimiento: true },
    { codigo: '1592', nombre: 'Depreciación acumulada', tipo: 'activo', naturaleza: 'credito', grupo_niif: 'PPE', nivel: 3, permite_movimiento: true },

    // Clase 2 — PASIVO
    { codigo: '2', nombre: 'PASIVO', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Pasivos', nivel: 1, permite_movimiento: false },
    { codigo: '21', nombre: 'OBLIGACIONES FINANCIERAS', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Pasivos financieros', nivel: 2, permite_movimiento: false },
    { codigo: '2105', nombre: 'Bancos nacionales', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Pasivos financieros', nivel: 3, permite_movimiento: true },
    { codigo: '22', nombre: 'PROVEEDORES', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Cuentas por pagar', nivel: 2, permite_movimiento: false },
    { codigo: '2205', nombre: 'Proveedores nacionales', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Cuentas por pagar', nivel: 3, permite_movimiento: true },
    { codigo: '2210', nombre: 'Proveedores del exterior', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Cuentas por pagar', nivel: 3, permite_movimiento: true },
    { codigo: '23', nombre: 'CUENTAS POR PAGAR', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Cuentas por pagar', nivel: 2, permite_movimiento: false },
    { codigo: '2335', nombre: 'Costos y gastos por pagar', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Cuentas por pagar', nivel: 3, permite_movimiento: true },
    { codigo: '2365', nombre: 'Retención en la fuente', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 3, permite_movimiento: true },
    { codigo: '2367', nombre: 'Impuesto a las ventas retenido', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 3, permite_movimiento: true },
    { codigo: '2368', nombre: 'Impuesto de industria y comercio retenido', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 3, permite_movimiento: true },
    { codigo: '24', nombre: 'IMPUESTOS, GRAVÁMENES Y TASAS', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 2, permite_movimiento: false },
    { codigo: '2404', nombre: 'De renta y complementarios', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 3, permite_movimiento: true },
    { codigo: '2408', nombre: 'Impuesto sobre las ventas por pagar', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Impuestos', nivel: 3, permite_movimiento: true },
    { codigo: '25', nombre: 'OBLIGACIONES LABORALES', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 2, permite_movimiento: false },
    { codigo: '2505', nombre: 'Salarios por pagar', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 3, permite_movimiento: true },
    { codigo: '2510', nombre: 'Cesantías consolidadas', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 3, permite_movimiento: true },
    { codigo: '2515', nombre: 'Intereses sobre cesantías', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 3, permite_movimiento: true },
    { codigo: '2520', nombre: 'Prima de servicios', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 3, permite_movimiento: true },
    { codigo: '2525', nombre: 'Vacaciones consolidadas', tipo: 'pasivo', naturaleza: 'credito', grupo_niif: 'Beneficios empleados', nivel: 3, permite_movimiento: true },

    // Clase 3 — PATRIMONIO
    { codigo: '3', nombre: 'PATRIMONIO', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Patrimonio', nivel: 1, permite_movimiento: false },
    { codigo: '31', nombre: 'CAPITAL SOCIAL', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Capital', nivel: 2, permite_movimiento: false },
    { codigo: '3115', nombre: 'Aportes sociales', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Capital', nivel: 3, permite_movimiento: true },
    { codigo: '36', nombre: 'RESULTADOS DEL EJERCICIO', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Resultados', nivel: 2, permite_movimiento: false },
    { codigo: '3605', nombre: 'Utilidad del ejercicio', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Resultados', nivel: 3, permite_movimiento: true },
    { codigo: '3610', nombre: 'Pérdida del ejercicio', tipo: 'patrimonio', naturaleza: 'debito', grupo_niif: 'Resultados', nivel: 3, permite_movimiento: true },
    { codigo: '37', nombre: 'RESULTADOS DE EJERCICIOS ANTERIORES', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Resultados', nivel: 2, permite_movimiento: false },
    { codigo: '3705', nombre: 'Utilidades acumuladas', tipo: 'patrimonio', naturaleza: 'credito', grupo_niif: 'Resultados', nivel: 3, permite_movimiento: true },

    // Clase 4 — INGRESOS
    { codigo: '4', nombre: 'INGRESOS', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos', nivel: 1, permite_movimiento: false },
    { codigo: '41', nombre: 'OPERACIONALES', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos ordinarios', nivel: 2, permite_movimiento: false },
    { codigo: '4135', nombre: 'Comercio al por mayor y por menor', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos ordinarios', nivel: 3, permite_movimiento: false },
    { codigo: '413536', nombre: 'Venta de repuestos y accesorios', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos ordinarios', nivel: 4, permite_movimiento: true },
    { codigo: '4170', nombre: 'Servicios de mantenimiento y reparación', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos ordinarios', nivel: 3, permite_movimiento: true },
    { codigo: '4175', nombre: 'Servicios de inspección y diagnóstico', tipo: 'ingreso', naturaleza: 'credito', grupo_niif: 'Ingresos ordinarios', nivel: 3, permite_movimiento: true },

    // Clase 5 — GASTOS
    { codigo: '5', nombre: 'GASTOS', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos', nivel: 1, permite_movimiento: false },
    { codigo: '51', nombre: 'OPERACIONALES DE ADMINISTRACIÓN', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 2, permite_movimiento: false },
    { codigo: '5105', nombre: 'Gastos de personal', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '5110', nombre: 'Honorarios', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '5115', nombre: 'Impuestos', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '5120', nombre: 'Arrendamientos', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '5135', nombre: 'Servicios', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '5160', nombre: 'Depreciaciones', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos admin', nivel: 3, permite_movimiento: true },
    { codigo: '52', nombre: 'OPERACIONALES DE VENTAS', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos ventas', nivel: 2, permite_movimiento: false },
    { codigo: '5205', nombre: 'Gastos de personal ventas', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos ventas', nivel: 3, permite_movimiento: true },
    { codigo: '5210', nombre: 'Honorarios ventas', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos ventas', nivel: 3, permite_movimiento: true },
    { codigo: '5235', nombre: 'Servicios ventas', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos ventas', nivel: 3, permite_movimiento: true },
    { codigo: '5240', nombre: 'Gastos legales ventas', tipo: 'gasto', naturaleza: 'debito', grupo_niif: 'Gastos ventas', nivel: 3, permite_movimiento: true },

    // Clase 6 — COSTOS DE VENTA
    { codigo: '6', nombre: 'COSTOS DE VENTA', tipo: 'costo', naturaleza: 'debito', grupo_niif: 'Costos', nivel: 1, permite_movimiento: false },
    { codigo: '61', nombre: 'COSTO DE VENTAS Y PRESTACIÓN DE SERVICIOS', tipo: 'costo', naturaleza: 'debito', grupo_niif: 'Costos', nivel: 2, permite_movimiento: false },
    { codigo: '6135', nombre: 'Comercio al por mayor y por menor (costo)', tipo: 'costo', naturaleza: 'debito', grupo_niif: 'Costos', nivel: 3, permite_movimiento: true },
    { codigo: '6170', nombre: 'Costo de servicios de mantenimiento', tipo: 'costo', naturaleza: 'debito', grupo_niif: 'Costos', nivel: 3, permite_movimiento: true },
  ];

  let cuentasCreated = 0;
  for (const c of puc) {
    const exists = await cuentaRepo.findOne({ where: { empresa_id: eid, codigo: c.codigo } });
    if (!exists) {
      await cuentaRepo.save({ empresa_id: eid, ...c });
      cuentasCreated++;
    }
  }
  console.log(`${cuentasCreated} PUC accounts seeded (${puc.length} total)`);

  // ── Cuentas bancarias ──────────────────────────────────────────
  const bancos = [
    { banco: 'Bancolombia', tipo_cuenta: 'Corriente', numero_cuenta: '069-287654-32', titular: 'Asmetales Ingeniería S.A.S.', saldo: 187500000 },
    { banco: 'Davivienda', tipo_cuenta: 'Ahorros', numero_cuenta: '004-568901-23', titular: 'Asmetales Ingeniería S.A.S.', saldo: 42300000 },
    { banco: 'Banco de Bogotá', tipo_cuenta: 'Corriente', numero_cuenta: '123-456789-01', titular: 'Asmetales Ingeniería S.A.S.', saldo: 95800000 },
  ];

  for (const b of bancos) {
    const exists = await cuentaBancariaRepo.findOne({ where: { empresa_id: eid, numero_cuenta: b.numero_cuenta } });
    if (!exists) {
      await cuentaBancariaRepo.save({ empresa_id: eid, ...b, activo: true });
    }
  }
  console.log(`${bancos.length} bank accounts seeded`);

  // ── Resolución DIAN ────────────────────────────────────────────
  let resolucion = await resolucionRepo.findOne({ where: { empresa_id: eid, numero_resolucion: '18764098765432' } });
  if (!resolucion) {
    resolucion = await resolucionRepo.save({
      empresa_id: eid,
      numero_resolucion: '18764098765432',
      fecha_resolucion: '2024-01-15',
      prefijo: 'FV',
      rango_desde: 1,
      rango_hasta: 5000,
      consecutivo_actual: 8,
      fecha_vigencia: '2026-01-15',
      tipo_documento: 'factura_venta',
      activo: true,
    });
    console.log('DIAN resolution seeded');
  }

  // ── Facturas demo ──────────────────────────────────────────────
  const facturasDemo = [
    { consecutivo: 'FV-001', tipo: 'venta', fecha: '2026-10-05', fecha_vencimiento: '2026-11-04', cliente: 'Interaseo S.A.S. E.S.P.', descripcion: 'Servicio de mantenimiento preventivo 500h — Backhus A50 #1 y #2', subtotal: 17000000, iva_pct: 19, iva: 3230000, retefuente_pct: 4, retefuente: 680000, reteiva_pct: 15, reteiva: 484500, total: 20230000, saldo: 0, estado: 'pagada', forma_pago: 'transferencia', dias_credito: 30 },
    { consecutivo: 'FV-002', tipo: 'venta', fecha: '2026-10-18', fecha_vencimiento: '2026-11-17', cliente: 'Veolia Colombia S.A.', descripcion: 'Repuesto bomba hidráulica Rexroth A10V + instalación — CON80 Mondoñedo', subtotal: 23500000, iva_pct: 19, iva: 4465000, retefuente_pct: 4, retefuente: 940000, reteiva_pct: 15, reteiva: 669750, total: 27965000, saldo: 27965000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-003', tipo: 'venta', fecha: '2026-11-02', fecha_vencimiento: '2026-12-02', cliente: 'ProActiva Medio Ambiente S.A.', descripcion: 'Servicio correctivo rotor + juego puntas — CON60 El Carrasco', subtotal: 14200000, iva_pct: 19, iva: 2698000, retefuente_pct: 4, retefuente: 568000, reteiva_pct: 15, reteiva: 404700, total: 16898000, saldo: 16898000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-004', tipo: 'venta', fecha: '2026-11-15', fecha_vencimiento: '2026-12-15', cliente: 'Empresas Varias de Medellín E.S.P.', descripcion: 'Inspección técnica semestral — 4 equipos La Pradera', subtotal: 20000000, iva_pct: 19, iva: 3800000, retefuente_pct: 4, retefuente: 800000, reteiva_pct: 15, reteiva: 570000, total: 23800000, saldo: 23800000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-005', tipo: 'venta', fecha: '2026-11-28', fecha_vencimiento: '2026-12-28', cliente: 'Atesa de Occidente S.A. E.S.P.', descripcion: 'Cadena de orugas completa + instalación — A55 Yotoco', subtotal: 32000000, iva_pct: 19, iva: 6080000, retefuente_pct: 4, retefuente: 1280000, reteiva_pct: 15, reteiva: 912000, total: 38080000, saldo: 38080000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-006', tipo: 'venta', fecha: '2026-12-05', fecha_vencimiento: '2027-01-04', cliente: 'Palmaseo S.A. E.S.P.', descripcion: 'Repuestos varios + mano de obra — A55 en reparación Palmira', subtotal: 11800000, iva_pct: 19, iva: 2242000, retefuente_pct: 4, retefuente: 472000, reteiva_pct: 15, reteiva: 336300, total: 14042000, saldo: 14042000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-007', tipo: 'venta', fecha: '2026-12-12', fecha_vencimiento: '2027-01-11', cliente: 'Triple A S.A. E.S.P.', descripcion: 'Servicio PM 500h + filtros motor y hidráulico — A50 y A55 Los Pocitos', subtotal: 18500000, iva_pct: 19, iva: 3515000, retefuente_pct: 4, retefuente: 740000, reteiva_pct: 15, reteiva: 527250, total: 22015000, saldo: 22015000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 30 },
    { consecutivo: 'FV-008', tipo: 'venta', fecha: '2026-12-18', fecha_vencimiento: '2027-01-17', cliente: 'GreenCompost México S.A. de C.V.', descripcion: 'Servicio de inspección + repuestos rotor — A75 Tultitlán (exportación)', subtotal: 28000000, iva_pct: 0, iva: 0, retefuente_pct: 0, retefuente: 0, reteiva_pct: 0, reteiva: 0, total: 28000000, saldo: 28000000, estado: 'pendiente', forma_pago: 'crédito', dias_credito: 45 },
  ];

  for (const f of facturasDemo) {
    const exists = await facturaRepo.findOne({ where: { empresa_id: eid, consecutivo: f.consecutivo } });
    if (!exists) {
      const cliente = clienteMap[f.cliente];
      const { cliente: _, ...facturaFields } = f;
      await facturaRepo.save({
        empresa_id: eid,
        cliente_id: cliente?.id || null,
        ...facturaFields,
        reteica_pct: 0,
        reteica: 0,
      });
    }
  }
  console.log(`${facturasDemo.length} invoices seeded`);

  // --- Empleados demo ---
  const empleadoRepo = ds.getRepository('empleados');
  const empleadosDemo = [
    { cedula: '1144567890', nombre: 'Juan Carlos Ramírez Ortega', cargo: 'Técnico Senior', departamento: 'Mantenimiento', salario_base: 3200000, tipo_contrato: 'indefinido', eps: 'SOS', fondo_pension: 'Porvenir', arl: 'Sura', caja_compensacion: 'Comfandi' },
    { cedula: '1098234567', nombre: 'María Fernanda López Díaz', cargo: 'Ingeniera de Campo', departamento: 'Operaciones', salario_base: 4500000, tipo_contrato: 'indefinido', eps: 'Nueva EPS', fondo_pension: 'Protección', arl: 'Sura', caja_compensacion: 'Comfandi' },
    { cedula: '1065789012', nombre: 'Carlos Andrés Gutiérrez M.', cargo: 'Mecánico', departamento: 'Mantenimiento', salario_base: 2400000, tipo_contrato: 'indefinido', eps: 'SOS', fondo_pension: 'Porvenir', arl: 'Positiva', caja_compensacion: 'Comfenalco' },
    { cedula: '1119876543', nombre: 'Sandra Milena Torres V.', cargo: 'Contadora', departamento: 'Administración', salario_base: 4000000, tipo_contrato: 'indefinido', eps: 'Sanitas', fondo_pension: 'Old Mutual', arl: 'Sura', caja_compensacion: 'Comfandi' },
    { cedula: '1087654321', nombre: 'Diego Alejandro Patiño R.', cargo: 'Soldador Calificado', departamento: 'Producción', salario_base: 2800000, tipo_contrato: 'indefinido', eps: 'Coomeva', fondo_pension: 'Porvenir', arl: 'Positiva', caja_compensacion: 'Comfenalco' },
    { cedula: '1156789012', nombre: 'Luisa Fernanda Castro B.', cargo: 'Auxiliar Administrativo', departamento: 'Administración', salario_base: 1600000, tipo_contrato: 'fijo', eps: 'Nueva EPS', fondo_pension: 'Colpensiones', arl: 'Sura', caja_compensacion: 'Comfandi' },
    { cedula: '1023456789', nombre: 'Andrés Felipe Moreno S.', cargo: 'Técnico Electromecánico', departamento: 'Mantenimiento', salario_base: 2900000, tipo_contrato: 'indefinido', eps: 'Famisanar', fondo_pension: 'Protección', arl: 'Sura', caja_compensacion: 'Comfandi' },
    { cedula: '1176543210', nombre: 'Paola Andrea Muñoz J.', cargo: 'Jefe de Almacén', departamento: 'Logística', salario_base: 2600000, tipo_contrato: 'indefinido', eps: 'SOS', fondo_pension: 'Porvenir', arl: 'Positiva', caja_compensacion: 'Comfenalco' },
  ];

  for (const e of empleadosDemo) {
    const exists = await empleadoRepo.findOne({ where: { empresa_id: eid, cedula: e.cedula } });
    if (!exists) {
      await empleadoRepo.save({ empresa_id: eid, ...e, fecha_ingreso: '2024-01-15', activo: true, auxilio_transporte: e.salario_base <= 2600000 });
    }
  }
  console.log(`${empleadosDemo.length} employees seeded`);

  // ══════════════════════════════════════════════════════════════
  // PRODUCTION SEED — platform-level reference data
  // (same as seed-production.ts, safe for any environment)
  // ══════════════════════════════════════════════════════════════
  await seedPlanes(ds);
  console.log('[prod] Plans, modules, sizes and plan_modulos seeded');

  await seedConfiguracion(ds);
  console.log('[prod] Configuration keys and sector templates seeded');

  const { seedGeografia } = await import('../modules/geografia/seed-geografia');
  await seedGeografia(ds);
  console.log('[prod] Geography, currencies, subdivisions and country packages seeded');

  // ══════════════════════════════════════════════════════════════
  // DEMO SEED — fictitious tenants (NEVER run in production)
  // ══════════════════════════════════════════════════════════════
  const { seedDemoTenants } = await import('../modules/empresas/seed-tenants-demo');
  await seedDemoTenants(ds);
  console.log('[demo] 19 fictitious tenants seeded');

  await ds.destroy();
  console.log('Full seed (production + demo) completed successfully');
}

seed().catch((err) => { console.error('Seed failed:', err); process.exit(1); });
