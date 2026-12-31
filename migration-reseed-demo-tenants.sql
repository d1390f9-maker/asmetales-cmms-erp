-- ============================================================
-- Apeiron Suite — Re-seed demo tenants + fix Asmetales empresa
-- Run: docker exec -i asmetales-cmms-erp-postgres-1 psql -U asmetales -d asmetales_prod < migration-reseed-demo-tenants.sql
-- ============================================================

BEGIN;

-- ── 1) Update Asmetales empresa with SaaS fields ────────────
UPDATE empresas SET
  slug = 'asmetales',
  subdominio = 'asmetales',
  pais_principal = COALESCE(pais_principal, 'CO'),
  idioma_default = COALESCE(idioma_default, 'es-CO'),
  moneda_reporte = COALESCE(moneda_reporte, 'COP'),
  estado_onboarding = COALESCE(estado_onboarding, 'completado'),
  estado_licencia = COALESCE(estado_licencia, 'activa'),
  activa = COALESCE(activa, true),
  licencia_vence = COALESCE(licencia_vence, '2027-12-31')
WHERE nit = '900123456-1';

-- ── 2) Create suscripcion for Asmetales if missing ──────────
INSERT INTO suscripciones (id, empresa_id, plan_id, estado, fecha_inicio, fecha_fin, monto_mensual, tamano_clave, modulos_adicionales)
SELECT
  gen_random_uuid(),
  e.id,
  p.id,
  'activa',
  CURRENT_DATE,
  '2027-12-31',
  p.precio_suscripcion_mensual,
  'pyme',
  '[]'::jsonb
FROM empresas e
CROSS JOIN planes p
WHERE e.nit = '900123456-1'
  AND p.clave = 'enterprise_ia'
  AND NOT EXISTS (SELECT 1 FROM suscripciones s WHERE s.empresa_id = e.id)
;

-- ── 3) Skip if demo tenants already exist ───────────────────
DO $$
BEGIN
  IF (SELECT count(*) FROM empresas) > 1 THEN
    RAISE NOTICE 'Demo tenants already exist (% empresas), skipping re-seed', (SELECT count(*) FROM empresas);
    RETURN;
  END IF;

  RAISE NOTICE 'Creating 19 demo tenants...';

  -- bcrypt hash for 'Demo2026*'
  -- $2b$10$ma501kk.FfnVj.hVD0ze9etaaJQvQ4IXIBskx0ixtIzFhLjbbswHC

  -- Helper: create_demo_tenant(razon, comercial, nit, pais, idioma, moneda, plan_clave, tamano, email, nombre_admin, ciudad, slug)
  -- We use a temporary function for cleaner SQL
END $$;

-- ── Create demo tenants one by one ──────────────────────────
-- Only runs if empresas count = 1

-- #002 — Mexico, CMMS Starter, Mediana
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Empacadora Ejemplo del Bajío S.A. de C.V.', 'Empacadora Bajío', 'EEB040101XY0', 'empacadora-bajio', 'empacadora-bajio', 'MX', 'es-MX', 'MXN', 'León', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = 'EEB040101XY0');

-- #003 — Ecuador, ERP Core, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Plásticos Amazonas Cía. Ltda.', 'Plásticos Amazonas', '1791234567001', 'plasticos-amazonas', 'plasticos-amazonas', 'EC', 'es-EC', 'USD', 'Quito', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '1791234567001');

-- #004 — Uruguay, Industrial Pro, Micro
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Frigorifico Rioplatense S.A.', 'Frigo Rioplatense', '210012340018', 'frigo-rioplatense', 'frigo-rioplatense', 'UY', 'es-UY', 'UYU', 'Montevideo', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '210012340018');

-- #005 — Brasil, Enterprise+IA, Grande
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Siderúrgica Atlântica Ltda.', 'Siderúrgica Atlântica', '12345678000190', 'siderurgica-atlantica', 'siderurgica-atlantica', 'BR', 'pt-BR', 'BRL', 'São Paulo', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '12345678000190');

-- #006 — Guatemala, CMMS Starter, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Textiles Quetzal S.A.', 'Textiles Quetzal', '1234567-K', 'textiles-quetzal', 'textiles-quetzal', 'GT', 'es-GT', 'GTQ', 'Ciudad de Guatemala', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '1234567-K');

-- #007 — Surinam, ERP Core, Micro
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Paramaribo Wood Products N.V.', 'PWP Suriname', 'SR-98765', 'pwp-suriname', 'pwp-suriname', 'SR', 'nl-SR', 'SRD', 'Paramaribo', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = 'SR-98765');

-- #008 — Chile, Industrial Pro, Mediana
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Minera Aconcagua SpA', 'Minera Aconcagua', '76543210-9', 'minera-aconcagua', 'minera-aconcagua', 'CL', 'es-CL', 'CLP', 'Santiago', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '76543210-9');

-- #009 — Trinidad, CMMS Starter, Micro
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Caribbean Energy Services Ltd.', 'CES Trinidad', 'TT-20240001', 'ces-trinidad', 'ces-trinidad', 'TT', 'en-TT', 'TTD', 'Port of Spain', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = 'TT-20240001');

-- #010 — Costa Rica, ERP Core, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Cooperativa Agrícola Volcán Poás R.L.', 'CoopVolcán', '3101234567', 'coopvolcan', 'coopvolcan', 'CR', 'es-CR', 'CRC', 'San José', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '3101234567');

-- #011 — Perú, Industrial Pro, Grande
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Cementos del Pacífico S.A.C.', 'Cempac', '20123456789', 'cempac', 'cempac', 'PE', 'es-PE', 'PEN', 'Lima', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '20123456789');

-- #012 — Argentina, Enterprise+IA, Mediana
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Autopartista del Sur S.R.L.', 'Autopartista Sur', '30-71234567-8', 'autopartista-sur', 'autopartista-sur', 'AR', 'es-AR', 'ARS', 'Córdoba', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '30-71234567-8');

-- #013 — Rep. Dominicana, CMMS Starter, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Plásticos Caribeños SRL', 'Plásticos Caribeños', '130-12345-6', 'plasticos-caribenos', 'plasticos-caribenos', 'DO', 'es-DO', 'DOP', 'Santo Domingo', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '130-12345-6');

-- #014 — Panamá, ERP Core, Mediana
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Logística Canal S.A.', 'LogiCanal', '155612345-2-2024', 'logicanal', 'logicanal', 'PA', 'es-PA', 'USD', 'Ciudad de Panamá', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '155612345-2-2024');

-- #015 — Jamaica, Industrial Pro, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Kingston Manufacturing Co. Ltd.', 'KMC Jamaica', 'JM-TRN-54321', 'kmc-jamaica', 'kmc-jamaica', 'JM', 'en-JM', 'JMD', 'Kingston', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = 'JM-TRN-54321');

-- #016 — Bolivia, CMMS Starter, Micro
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Maquinaria Andina S.R.L.', 'MaqAndina', '1234567012', 'maqandina', 'maqandina', 'BO', 'es-BO', 'BOB', 'La Paz', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '1234567012');

-- #017 — Colombia, ERP Core, Grande
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Aceites del Magdalena S.A.S.', 'AceiMag', '900987654-3', 'aceimag', 'aceimag', 'CO', 'es-CO', 'COP', 'Barrancabermeja', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '900987654-3');

-- #018 — Haití, CMMS Starter, Micro
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Atelier Mécanique Port-au-Prince S.A.', 'AMPP', 'HT-MF-00123', 'ampp', 'ampp', 'HT', 'fr-HT', 'HTG', 'Port-au-Prince', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = 'HT-MF-00123');

-- #019 — Paraguay, Industrial Pro, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Metalúrgica Guaraní S.A.', 'MetalGuaraní', '80012345-6', 'metalguarani', 'metalguarani', 'PY', 'es-PY', 'PYG', 'Asunción', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '80012345-6');

-- #020 — Colombia, Enterprise+IA, PYME
INSERT INTO empresas (id, razon_social, nombre_comercial, nit, slug, subdominio, pais_principal, idioma_default, moneda_reporte, ciudad, estado_onboarding, estado_licencia, licencia_vence, activa)
SELECT gen_random_uuid(), 'Automatización Industrial Cauca S.A.S.', 'AutoIndCauca', '901234567-1', 'autoindcauca', 'autoindcauca', 'CO', 'es-CO', 'COP', 'Cali', 'completado', 'trial', CURRENT_DATE + 30, true
WHERE (SELECT count(*) FROM empresas) <= 1 AND NOT EXISTS (SELECT 1 FROM empresas WHERE nit = '901234567-1');

-- ── 4) Create roles + admin users + suscripciones for each demo tenant ──

DO $$
DECLARE
  r RECORD;
  v_hash TEXT := '$2b$10$ma501kk.FfnVj.hVD0ze9etaaJQvQ4IXIBskx0ixtIzFhLjbbswHC';
  v_admin_role_id UUID;
  v_plan_id UUID;
  v_admin_data RECORD;
BEGIN
  -- Map of NIT → (plan_clave, tamano_clave, admin_email, admin_nombre)
  FOR r IN
    SELECT e.id AS empresa_id, e.nit, e.nombre_comercial
    FROM empresas e
    WHERE e.nit != '900123456-1'  -- Skip Asmetales
      AND NOT EXISTS (SELECT 1 FROM roles WHERE empresa_id = e.id)
  LOOP
    -- Determine plan_clave and tamano_clave from NIT
    SELECT plan_clave, tamano_clave, admin_email, admin_nombre
    INTO v_admin_data
    FROM (VALUES
      ('EEB040101XY0',    'cmms_starter',   'mediana', 'admin@empacadora-bajio.demo',       'Carlos Mendoza'),
      ('1791234567001',   'erp_core',       'pyme',    'admin@plasticos-amazonas.demo',     'María Suárez'),
      ('210012340018',    'industrial_pro', 'micro',   'admin@frigo-rioplatense.demo',      'Martín Rodríguez'),
      ('12345678000190',  'enterprise_ia',  'grande',  'admin@siderurgica-atlantica.demo',  'Ricardo Silva'),
      ('1234567-K',       'cmms_starter',   'pyme',    'admin@textiles-quetzal.demo',       'Ana López'),
      ('SR-98765',        'erp_core',       'micro',   'admin@pwp-suriname.demo',           'Johan de Vries'),
      ('76543210-9',      'industrial_pro', 'mediana', 'admin@minera-aconcagua.demo',       'Francisca Muñoz'),
      ('TT-20240001',     'cmms_starter',   'micro',   'admin@ces-trinidad.demo',           'David Rampersad'),
      ('3101234567',      'erp_core',       'pyme',    'admin@coopvolcan.demo',             'Laura Vargas'),
      ('20123456789',     'industrial_pro', 'grande',  'admin@cempac.demo',                 'Jorge Huamán'),
      ('30-71234567-8',   'enterprise_ia',  'mediana', 'admin@autopartista-sur.demo',       'Lucía Fernández'),
      ('130-12345-6',     'cmms_starter',   'pyme',    'admin@plasticos-caribenos.demo',    'Rosa Hernández'),
      ('155612345-2-2024','erp_core',       'mediana', 'admin@logicanal.demo',              'Roberto Castillo'),
      ('JM-TRN-54321',   'industrial_pro', 'pyme',    'admin@kmc-jamaica.demo',            'Andrew Thompson'),
      ('1234567012',      'cmms_starter',   'micro',   'admin@maqandina.demo',              'Carla Mamani'),
      ('900987654-3',     'erp_core',       'grande',  'admin@aceimag.demo',                'Felipe Duarte'),
      ('HT-MF-00123',    'cmms_starter',   'micro',   'admin@ampp-haiti.demo',             'Jean-Pierre Baptiste'),
      ('80012345-6',      'industrial_pro', 'pyme',    'admin@metalguarani.demo',           'Carmen Benítez'),
      ('901234567-1',     'enterprise_ia',  'pyme',    'admin@autoindcauca.demo',           'Valentina Ortiz')
    ) AS t(nit, plan_clave, tamano_clave, admin_email, admin_nombre)
    WHERE t.nit = r.nit;

    IF v_admin_data IS NULL THEN
      RAISE NOTICE 'Skipping unknown NIT %', r.nit;
      CONTINUE;
    END IF;

    -- Create Administrador role
    INSERT INTO roles (id, empresa_id, nombre, descripcion, color, permisos, es_predefinido)
    VALUES (gen_random_uuid(), r.empresa_id, 'Administrador', 'Acceso total', '#3b82f6', '["*"]'::jsonb, true)
    RETURNING id INTO v_admin_role_id;

    -- Create Consulta role
    INSERT INTO roles (id, empresa_id, nombre, descripcion, color, permisos, es_predefinido)
    VALUES (gen_random_uuid(), r.empresa_id, 'Consulta', 'Solo lectura', '#94a3b8', '["dashboard:ver","activos:ver","ot:ver","inventario:ver"]'::jsonb, true);

    -- Create admin user
    INSERT INTO usuarios (id, empresa_id, rol_id, nombre, email, password_hash, cargo, activo)
    VALUES (gen_random_uuid(), r.empresa_id, v_admin_role_id, v_admin_data.admin_nombre, v_admin_data.admin_email, v_hash, 'Administrador', true);

    -- Get plan_id
    SELECT id INTO v_plan_id FROM planes WHERE clave = v_admin_data.plan_clave;

    IF v_plan_id IS NOT NULL THEN
      INSERT INTO suscripciones (id, empresa_id, plan_id, estado, fecha_inicio, fecha_fin, monto_mensual, tamano_clave, modulos_adicionales)
      SELECT gen_random_uuid(), r.empresa_id, v_plan_id, 'trial', CURRENT_DATE, CURRENT_DATE + 30,
             p.precio_suscripcion_mensual, v_admin_data.tamano_clave, '[]'::jsonb
      FROM planes p WHERE p.id = v_plan_id;
    END IF;

    RAISE NOTICE '  Tenant % (%) created with plan %, tamano %', r.nombre_comercial, r.nit, v_admin_data.plan_clave, v_admin_data.tamano_clave;
  END LOOP;
END $$;

-- ── 5) Verification ─────────────────────────────────────────
SELECT count(*) AS total_empresas FROM empresas;
SELECT count(*) AS total_usuarios FROM usuarios;
SELECT count(*) AS total_suscripciones FROM suscripciones;
SELECT count(*) AS total_roles FROM roles;
SELECT e.nombre_comercial, e.pais_principal, e.moneda_reporte, e.estado_licencia, e.activa
FROM empresas e ORDER BY e.created_at;

COMMIT;
