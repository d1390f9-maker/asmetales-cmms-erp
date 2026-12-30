import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';

interface DemoTenant {
  razon_social: string;
  nombre_comercial: string;
  nit: string;
  pais_principal: string;
  idioma_default: string;
  moneda_reporte: string;
  plan_clave: string;
  tamano_clave: string;
  admin_email: string;
  admin_nombre: string;
  ciudad: string;
}

const DEMO_TENANTS: DemoTenant[] = [
  // #002 — Mexico, CMMS Starter, Mediana
  { razon_social: 'Empacadora Ejemplo del Bajío S.A. de C.V.', nombre_comercial: 'Empacadora Bajío', nit: 'EEB040101XY0', pais_principal: 'MX', idioma_default: 'es-MX', moneda_reporte: 'MXN', plan_clave: 'cmms_starter', tamano_clave: 'mediana', admin_email: 'admin@empacadora-bajio.demo', admin_nombre: 'Carlos Mendoza', ciudad: 'León' },
  // #003 — Ecuador, ERP Core, PYME
  { razon_social: 'Plásticos Amazonas Cía. Ltda.', nombre_comercial: 'Plásticos Amazonas', nit: '1791234567001', pais_principal: 'EC', idioma_default: 'es-EC', moneda_reporte: 'USD', plan_clave: 'erp_core', tamano_clave: 'pyme', admin_email: 'admin@plasticos-amazonas.demo', admin_nombre: 'María Suárez', ciudad: 'Quito' },
  // #004 — Uruguay, Industrial Pro, Micro
  { razon_social: 'Frigorifico Rioplatense S.A.', nombre_comercial: 'Frigo Rioplatense', nit: '210012340018', pais_principal: 'UY', idioma_default: 'es-UY', moneda_reporte: 'UYU', plan_clave: 'industrial_pro', tamano_clave: 'micro', admin_email: 'admin@frigo-rioplatense.demo', admin_nombre: 'Martín Rodríguez', ciudad: 'Montevideo' },
  // #005 — Brasil, Enterprise+IA, Grande
  { razon_social: 'Siderúrgica Atlântica Ltda.', nombre_comercial: 'Siderúrgica Atlântica', nit: '12345678000190', pais_principal: 'BR', idioma_default: 'pt-BR', moneda_reporte: 'BRL', plan_clave: 'enterprise_ia', tamano_clave: 'grande', admin_email: 'admin@siderurgica-atlantica.demo', admin_nombre: 'Ricardo Silva', ciudad: 'São Paulo' },
  // #006 — Guatemala, CMMS Starter, PYME
  { razon_social: 'Textiles Quetzal S.A.', nombre_comercial: 'Textiles Quetzal', nit: '1234567-K', pais_principal: 'GT', idioma_default: 'es-GT', moneda_reporte: 'GTQ', plan_clave: 'cmms_starter', tamano_clave: 'pyme', admin_email: 'admin@textiles-quetzal.demo', admin_nombre: 'Ana López', ciudad: 'Ciudad de Guatemala' },
  // #007 — Surinam, ERP Core, Micro
  { razon_social: 'Paramaribo Wood Products N.V.', nombre_comercial: 'PWP Suriname', nit: 'SR-98765', pais_principal: 'SR', idioma_default: 'nl-SR', moneda_reporte: 'SRD', plan_clave: 'erp_core', tamano_clave: 'micro', admin_email: 'admin@pwp-suriname.demo', admin_nombre: 'Johan de Vries', ciudad: 'Paramaribo' },
  // #008 — Chile, Industrial Pro, Mediana
  { razon_social: 'Minera Aconcagua SpA', nombre_comercial: 'Minera Aconcagua', nit: '76543210-9', pais_principal: 'CL', idioma_default: 'es-CL', moneda_reporte: 'CLP', plan_clave: 'industrial_pro', tamano_clave: 'mediana', admin_email: 'admin@minera-aconcagua.demo', admin_nombre: 'Francisca Muñoz', ciudad: 'Santiago' },
  // #009 — Trinidad, CMMS Starter, Micro
  { razon_social: 'Caribbean Energy Services Ltd.', nombre_comercial: 'CES Trinidad', nit: 'TT-20240001', pais_principal: 'TT', idioma_default: 'en-TT', moneda_reporte: 'TTD', plan_clave: 'cmms_starter', tamano_clave: 'micro', admin_email: 'admin@ces-trinidad.demo', admin_nombre: 'David Rampersad', ciudad: 'Port of Spain' },
  // #010 — Costa Rica, ERP Core, PYME
  { razon_social: 'Cooperativa Agrícola Volcán Poás R.L.', nombre_comercial: 'CoopVolcán', nit: '3101234567', pais_principal: 'CR', idioma_default: 'es-CR', moneda_reporte: 'CRC', plan_clave: 'erp_core', tamano_clave: 'pyme', admin_email: 'admin@coopvolcan.demo', admin_nombre: 'Laura Vargas', ciudad: 'San José' },
  // #011 — Perú, Industrial Pro, Grande
  { razon_social: 'Cementos del Pacífico S.A.C.', nombre_comercial: 'Cempac', nit: '20123456789', pais_principal: 'PE', idioma_default: 'es-PE', moneda_reporte: 'PEN', plan_clave: 'industrial_pro', tamano_clave: 'grande', admin_email: 'admin@cempac.demo', admin_nombre: 'Jorge Huamán', ciudad: 'Lima' },
  // #012 — Argentina, Enterprise+IA, Mediana
  { razon_social: 'Autopartista del Sur S.R.L.', nombre_comercial: 'Autopartista Sur', nit: '30-71234567-8', pais_principal: 'AR', idioma_default: 'es-AR', moneda_reporte: 'ARS', plan_clave: 'enterprise_ia', tamano_clave: 'mediana', admin_email: 'admin@autopartista-sur.demo', admin_nombre: 'Lucía Fernández', ciudad: 'Córdoba' },
  // #013 — Rep. Dominicana, CMMS Starter, PYME
  { razon_social: 'Plásticos Caribeños SRL', nombre_comercial: 'Plásticos Caribeños', nit: '130-12345-6', pais_principal: 'DO', idioma_default: 'es-DO', moneda_reporte: 'DOP', plan_clave: 'cmms_starter', tamano_clave: 'pyme', admin_email: 'admin@plasticos-caribenos.demo', admin_nombre: 'Rosa Hernández', ciudad: 'Santo Domingo' },
  // #014 — Panamá, ERP Core, Mediana
  { razon_social: 'Logística Canal S.A.', nombre_comercial: 'LogiCanal', nit: '155612345-2-2024', pais_principal: 'PA', idioma_default: 'es-PA', moneda_reporte: 'USD', plan_clave: 'erp_core', tamano_clave: 'mediana', admin_email: 'admin@logicanal.demo', admin_nombre: 'Roberto Castillo', ciudad: 'Ciudad de Panamá' },
  // #015 — Jamaica, Industrial Pro, PYME
  { razon_social: 'Kingston Manufacturing Co. Ltd.', nombre_comercial: 'KMC Jamaica', nit: 'JM-TRN-54321', pais_principal: 'JM', idioma_default: 'en-JM', moneda_reporte: 'JMD', plan_clave: 'industrial_pro', tamano_clave: 'pyme', admin_email: 'admin@kmc-jamaica.demo', admin_nombre: 'Andrew Thompson', ciudad: 'Kingston' },
  // #016 — Bolivia, CMMS Starter, Micro
  { razon_social: 'Maquinaria Andina S.R.L.', nombre_comercial: 'MaqAndina', nit: '1234567012', pais_principal: 'BO', idioma_default: 'es-BO', moneda_reporte: 'BOB', plan_clave: 'cmms_starter', tamano_clave: 'micro', admin_email: 'admin@maqandina.demo', admin_nombre: 'Carla Mamani', ciudad: 'La Paz' },
  // #017 — Colombia, ERP Core, Grande (second Colombian tenant)
  { razon_social: 'Aceites del Magdalena S.A.S.', nombre_comercial: 'AceiMag', nit: '900987654-3', pais_principal: 'CO', idioma_default: 'es-CO', moneda_reporte: 'COP', plan_clave: 'erp_core', tamano_clave: 'grande', admin_email: 'admin@aceimag.demo', admin_nombre: 'Felipe Duarte', ciudad: 'Barrancabermeja' },
  // #018 — Haití, CMMS Starter, Micro
  { razon_social: 'Atelier Mécanique Port-au-Prince S.A.', nombre_comercial: 'AMPP', nit: 'HT-MF-00123', pais_principal: 'HT', idioma_default: 'fr-HT', moneda_reporte: 'HTG', plan_clave: 'cmms_starter', tamano_clave: 'micro', admin_email: 'admin@ampp-haiti.demo', admin_nombre: 'Jean-Pierre Baptiste', ciudad: 'Port-au-Prince' },
  // #019 — Paraguay, Industrial Pro, PYME
  { razon_social: 'Metalúrgica Guaraní S.A.', nombre_comercial: 'MetalGuaraní', nit: '80012345-6', pais_principal: 'PY', idioma_default: 'es-PY', moneda_reporte: 'PYG', plan_clave: 'industrial_pro', tamano_clave: 'pyme', admin_email: 'admin@metalguarani.demo', admin_nombre: 'Carmen Benítez', ciudad: 'Asunción' },
  // #020 — Colombia, Enterprise+IA, PYME (third Colombian tenant)
  { razon_social: 'Automatización Industrial Cauca S.A.S.', nombre_comercial: 'AutoIndCauca', nit: '901234567-1', pais_principal: 'CO', idioma_default: 'es-CO', moneda_reporte: 'COP', plan_clave: 'enterprise_ia', tamano_clave: 'pyme', admin_email: 'admin@autoindcauca.demo', admin_nombre: 'Valentina Ortiz', ciudad: 'Cali' },
];

export async function seedDemoTenants(ds: DataSource) {
  const empresaRepo = ds.getRepository('empresas');
  const rolRepo = ds.getRepository('roles');
  const usuarioRepo = ds.getRepository('usuarios');
  const planRepo = ds.getRepository('planes');
  const suscRepo = ds.getRepository('suscripciones');

  const existing = await empresaRepo.count();
  if (existing > 1) {
    console.log(`  Skipping demo tenants — ${existing} empresas already exist`);
    return;
  }

  const hash = await bcrypt.hash('Demo2026*', 10);

  for (const t of DEMO_TENANTS) {
    const plan = await planRepo.findOne({ where: { clave: t.plan_clave } });
    if (!plan) {
      console.log(`  Plan ${t.plan_clave} not found, skipping ${t.nombre_comercial}`);
      continue;
    }

    const slug = t.nombre_comercial
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50);

    const empresa = await empresaRepo.save(empresaRepo.create({
      razon_social: t.razon_social,
      nombre_comercial: t.nombre_comercial,
      nit: t.nit,
      slug,
      subdominio: slug,
      pais_principal: t.pais_principal,
      idioma_default: t.idioma_default,
      moneda_reporte: t.moneda_reporte,
      ciudad: t.ciudad,
      estado_onboarding: 'completado',
      estado_licencia: 'trial',
      licencia_vence: new Date(Date.now() + 30 * 86400000),
      activa: true,
    }));

    const rolAdmin = await rolRepo.save(rolRepo.create({
      empresa_id: empresa.id,
      nombre: 'Administrador',
      descripcion: 'Acceso total',
      color: '#3b82f6',
      permisos: ['*'],
      es_predefinido: true,
    }));

    await rolRepo.save(rolRepo.create({
      empresa_id: empresa.id,
      nombre: 'Consulta',
      descripcion: 'Solo lectura',
      color: '#94a3b8',
      permisos: ['dashboard:ver', 'activos:ver', 'ot:ver', 'inventario:ver'],
      es_predefinido: true,
    }));

    await usuarioRepo.save(usuarioRepo.create({
      empresa_id: empresa.id,
      rol_id: rolAdmin.id,
      nombre: t.admin_nombre,
      email: t.admin_email,
      password_hash: hash,
      cargo: 'Administrador',
      activo: true,
    }));

    const ahora = new Date();
    await suscRepo.save(suscRepo.create({
      empresa_id: empresa.id,
      plan_id: plan.id,
      estado: 'trial',
      fecha_inicio: ahora,
      fecha_fin: new Date(Date.now() + 30 * 86400000),
      monto_mensual: plan.precio_suscripcion_mensual,
      tamano_clave: t.tamano_clave,
      modulos_adicionales: [],
    }));

    console.log(`  Tenant #${String(DEMO_TENANTS.indexOf(t) + 2).padStart(3, '0')} ${t.nombre_comercial} (${t.pais_principal}/${t.plan_clave}/${t.tamano_clave})`);
  }
}
