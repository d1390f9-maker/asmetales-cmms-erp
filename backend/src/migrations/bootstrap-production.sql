-- Bootstrap: Register the initial migration as already executed in production
-- Run this ONCE on production BEFORE deploying the migration-enabled backend
-- This tells TypeORM "the initial schema already exists, skip it"

CREATE TABLE IF NOT EXISTS typeorm_migrations (
  id SERIAL PRIMARY KEY,
  "timestamp" bigint NOT NULL,
  name varchar NOT NULL
);

-- Only insert if not already registered
INSERT INTO typeorm_migrations ("timestamp", name)
SELECT 1798693342447, 'InitialSchema1798693342447'
WHERE NOT EXISTS (
  SELECT 1 FROM typeorm_migrations WHERE name = 'InitialSchema1798693342447'
);

-- Now create any tables that exist in code but are MISSING from production.
-- These are the tables from Fase 0-2 that TypeORM synchronize created in dev
-- but were never migrated to production.

-- Config 7-layer system (Fase 0)
CREATE TABLE IF NOT EXISTS config_claves (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  clave varchar(100) NOT NULL UNIQUE,
  tipo varchar(20) NOT NULL DEFAULT 'string',
  descripcion text,
  capas_permitidas jsonb NOT NULL DEFAULT '["plataforma"]',
  bloqueable boolean NOT NULL DEFAULT false,
  default_valor jsonb,
  validacion jsonb,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS config_valores (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  clave varchar(100) NOT NULL,
  capa varchar(30) NOT NULL,
  ref_id uuid,
  valor jsonb NOT NULL,
  bloqueado boolean NOT NULL DEFAULT false,
  actualizado_por uuid,
  actualizado_en timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_03837513f1860e2c1bd814c89a"
  ON config_valores (clave, capa, ref_id);

CREATE TABLE IF NOT EXISTS tamanos_empresa (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  clave varchar(30) NOT NULL UNIQUE,
  nombre varchar(50) NOT NULL,
  empleados_min int NOT NULL DEFAULT 0,
  empleados_max int NOT NULL DEFAULT 0,
  multiplicador numeric(4,2) NOT NULL DEFAULT 1,
  orden int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS plantillas_sector (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  clave varchar(50) NOT NULL UNIQUE,
  nombre varchar(100) NOT NULL,
  descripcion text,
  modulos_recomendados jsonb NOT NULL DEFAULT '[]',
  config_defaults jsonb NOT NULL DEFAULT '{}',
  paises_comunes jsonb NOT NULL DEFAULT '[]',
  estado varchar(20) NOT NULL DEFAULT 'activo',
  orden int NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS plan_modulos (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  plan_clave varchar(50) NOT NULL,
  modulo_clave varchar(50) NOT NULL
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_51997de5033bf0d73e1309e46e"
  ON plan_modulos (plan_clave, modulo_clave);

CREATE TABLE IF NOT EXISTS suscripcion_extras (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  suscripcion_id uuid NOT NULL,
  modulo_clave varchar(50) NOT NULL,
  desde date NOT NULL,
  hasta date,
  origen varchar(20) NOT NULL DEFAULT 'compra',
  created_at timestamp NOT NULL DEFAULT now()
);

-- Feature flags (Fase 1)
CREATE TABLE IF NOT EXISTS feature_flags (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  clave varchar(100) NOT NULL,
  empresa_id uuid,
  activo boolean NOT NULL DEFAULT false,
  desde timestamp,
  hasta timestamp,
  metadata jsonb NOT NULL DEFAULT '{}',
  created_at timestamp NOT NULL DEFAULT now(),
  UNIQUE (clave, empresa_id)
);

-- Campos extra dinámicos (Fase 2)
CREATE TABLE IF NOT EXISTS campos_extra_definicion (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad varchar(50) NOT NULL,
  clave varchar(100) NOT NULL,
  etiqueta varchar(150) NOT NULL,
  tipo varchar(20) NOT NULL DEFAULT 'texto',
  opciones jsonb,
  requerido boolean NOT NULL DEFAULT false,
  orden int NOT NULL DEFAULT 0,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_73dc093b3745d81e1ee158161c"
  ON campos_extra_definicion (empresa_id, entidad, clave);

CREATE TABLE IF NOT EXISTS campos_extra_valores (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad varchar(50) NOT NULL,
  entidad_id uuid NOT NULL,
  campo_id uuid NOT NULL,
  valor jsonb,
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_16036a67dbdcfb6465802585d2"
  ON campos_extra_valores (empresa_id, entidad, entidad_id, campo_id);

-- Flujos de aprobación (Fase 2)
CREATE TABLE IF NOT EXISTS flujos_aprobacion (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad varchar(50) NOT NULL,
  activo boolean NOT NULL DEFAULT true,
  pasos jsonb NOT NULL DEFAULT '[]',
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_9442e747f33d93ea8e971e4108"
  ON flujos_aprobacion (empresa_id, entidad);

CREATE TABLE IF NOT EXISTS solicitudes_aprobacion (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad varchar(50) NOT NULL,
  entidad_id uuid NOT NULL,
  solicitante_id uuid NOT NULL,
  paso_actual int NOT NULL DEFAULT 0,
  estado varchar(20) NOT NULL DEFAULT 'pendiente',
  monto numeric(15,2),
  historial jsonb NOT NULL DEFAULT '[]',
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

-- Geografía (Fase 2 multi-país)
CREATE TABLE IF NOT EXISTS paises (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  codigo varchar(5) NOT NULL UNIQUE,
  nombre varchar(100) NOT NULL,
  nombre_local varchar(100) NOT NULL,
  moneda_default varchar(5) NOT NULL,
  locale_default varchar(10) NOT NULL,
  sistema_fiscal varchar(50),
  codigo_telefonico varchar(50),
  formato_nit varchar(10),
  config_fiscal jsonb NOT NULL DEFAULT '{}',
  activo boolean NOT NULL DEFAULT true,
  orden int NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS subdivisiones (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  pais_codigo varchar(5) NOT NULL,
  codigo varchar(10) NOT NULL,
  nombre varchar(100) NOT NULL,
  tipo varchar(50) NOT NULL DEFAULT 'departamento',
  activo boolean NOT NULL DEFAULT true
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_09bc5b42b705b24a3e9e743047"
  ON subdivisiones (pais_codigo, codigo);

CREATE TABLE IF NOT EXISTS ciudades (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  pais_codigo varchar(5) NOT NULL,
  subdivision_codigo varchar(10),
  nombre varchar(100) NOT NULL,
  codigo_dane varchar(20),
  activo boolean NOT NULL DEFAULT true
);
CREATE INDEX IF NOT EXISTS "IDX_f56f03c35505da79476620fec1"
  ON ciudades (pais_codigo, subdivision_codigo, nombre);

CREATE TABLE IF NOT EXISTS monedas (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  codigo varchar(5) NOT NULL UNIQUE,
  nombre varchar(50) NOT NULL,
  simbolo varchar(5) NOT NULL,
  decimales int NOT NULL DEFAULT 2,
  activo boolean NOT NULL DEFAULT true
);

CREATE TABLE IF NOT EXISTS tasas_cambio (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  moneda_origen varchar(5) NOT NULL,
  moneda_destino varchar(5) NOT NULL,
  tasa numeric(18,6) NOT NULL,
  fecha date NOT NULL,
  fuente varchar(50) NOT NULL DEFAULT 'manual',
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS "IDX_a04f1c5e162064d73f6b0ad1a6"
  ON tasas_cambio (moneda_origen, moneda_destino, fecha);

CREATE TABLE IF NOT EXISTS entidades_legales (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  empresa_id uuid NOT NULL,
  pais_codigo varchar(5) NOT NULL,
  razon_social varchar(200) NOT NULL,
  documento_fiscal varchar(50) NOT NULL,
  tipo_documento_fiscal varchar(50) NOT NULL,
  direccion varchar(300),
  ciudad varchar(100),
  subdivision_codigo varchar(10),
  tipo_contribuyente varchar(50),
  regimen_fiscal varchar(50),
  config_fiscal jsonb NOT NULL DEFAULT '{}',
  activa boolean NOT NULL DEFAULT true,
  es_principal boolean NOT NULL DEFAULT false,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_37fa054dfad63b37d47bde63b8"
  ON entidades_legales (empresa_id, pais_codigo);

CREATE TABLE IF NOT EXISTS paquetes_pais (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  pais_codigo varchar(5) NOT NULL,
  version varchar(20) NOT NULL,
  impuestos jsonb NOT NULL DEFAULT '{}',
  retenciones jsonb NOT NULL DEFAULT '{}',
  facturacion_electronica jsonb NOT NULL DEFAULT '{}',
  plan_cuentas_template jsonb NOT NULL DEFAULT '[]',
  regulaciones jsonb NOT NULL DEFAULT '{}',
  activo boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS "IDX_37ec385633a4ee0fdb3807995b"
  ON paquetes_pais (pais_codigo, version);

-- SaaS platform tables (various phases)
CREATE TABLE IF NOT EXISTS api_keys (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  nombre varchar(100) NOT NULL,
  key_hash varchar(255) NOT NULL,
  prefijo varchar(10) NOT NULL,
  permisos jsonb NOT NULL DEFAULT '["read"]',
  activa boolean NOT NULL DEFAULT true,
  ultimo_uso timestamp,
  usos_totales int NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS webhooks (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  url varchar(500) NOT NULL,
  eventos text NOT NULL,
  activo boolean NOT NULL DEFAULT true,
  secret varchar(64),
  entregas_exitosas int NOT NULL DEFAULT 0,
  entregas_fallidas int NOT NULL DEFAULT 0,
  ultimo_envio timestamp,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS email_templates (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  tipo varchar(50) NOT NULL,
  asunto varchar(200) NOT NULL,
  cuerpo_html text NOT NULL,
  activo boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS user_sessions (
  id SERIAL PRIMARY KEY,
  usuario_id int NOT NULL,
  empresa_id uuid NOT NULL,
  ip_address varchar(45) NOT NULL,
  user_agent varchar(500),
  dispositivo varchar(50),
  ubicacion varchar(100),
  activa boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now(),
  last_activity timestamp
);

CREATE TABLE IF NOT EXISTS user_preferences (
  id SERIAL PRIMARY KEY,
  usuario_id varchar NOT NULL,
  idioma varchar(10) NOT NULL DEFAULT 'es',
  tema varchar(10) NOT NULL DEFAULT 'light',
  timezone varchar(50) NOT NULL DEFAULT 'America/Bogota',
  notif_email boolean NOT NULL DEFAULT true,
  notif_push boolean NOT NULL DEFAULT true,
  notif_ot_asignada boolean NOT NULL DEFAULT true,
  notif_pm_vencido boolean NOT NULL DEFAULT true,
  notif_stock_bajo boolean NOT NULL DEFAULT true,
  notif_factura_vencer boolean NOT NULL DEFAULT true,
  formato_fecha varchar(20) NOT NULL DEFAULT 'DD/MM/YYYY',
  pagina_inicio varchar(100) NOT NULL DEFAULT '/dashboard',
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS attachments (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad_tipo varchar(50) NOT NULL,
  entidad_id int NOT NULL,
  nombre_original varchar(255) NOT NULL,
  nombre_archivo varchar(255) NOT NULL,
  mime_type varchar(100) NOT NULL,
  tamano int NOT NULL,
  ruta varchar(500) NOT NULL,
  subido_por varchar(200),
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad_tipo varchar(50) NOT NULL,
  entidad_id int NOT NULL,
  contenido text NOT NULL,
  autor varchar(200) NOT NULL,
  autor_id int,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS activity_timeline (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad_tipo varchar(50) NOT NULL,
  entidad_id int NOT NULL,
  accion varchar(20) NOT NULL,
  descripcion varchar(200) NOT NULL,
  cambios jsonb,
  usuario varchar(200) NOT NULL,
  usuario_id int,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS changelog (
  id SERIAL PRIMARY KEY,
  version varchar(20) NOT NULL,
  titulo varchar(200) NOT NULL,
  descripcion text NOT NULL,
  tipo varchar(20) NOT NULL DEFAULT 'feature',
  fecha date NOT NULL,
  publicado boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS usage_records (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  metrica varchar(50) NOT NULL,
  valor numeric(12,2) NOT NULL,
  unidad varchar(20) NOT NULL DEFAULT 'unidad',
  periodo date NOT NULL,
  created_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS data_retention_policies (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  entidad varchar(50) NOT NULL,
  dias_retencion int NOT NULL,
  auto_eliminar boolean NOT NULL DEFAULT false,
  archivar_antes boolean NOT NULL DEFAULT false,
  activa boolean NOT NULL DEFAULT true,
  ultima_limpieza timestamp,
  registros_eliminados int NOT NULL DEFAULT 0,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS ip_whitelist (
  id SERIAL PRIMARY KEY,
  empresa_id uuid NOT NULL,
  ip_address varchar(45) NOT NULL,
  descripcion varchar(100),
  activa boolean NOT NULL DEFAULT true,
  creado_por varchar,
  created_at timestamp NOT NULL DEFAULT now()
);

-- Seed config claves if table is empty
INSERT INTO config_claves (clave, tipo, descripcion, capas_permitidas, default_valor)
SELECT v.clave, v.tipo, v.desc, v.capas::jsonb, v.defval::jsonb
FROM (VALUES
  ('moneda', 'string', 'Moneda de reporte', '["plataforma","pais","empresa"]', '"COP"'),
  ('idioma', 'string', 'Idioma de la interfaz', '["plataforma","idioma","empresa"]', '"es"'),
  ('zona_horaria', 'string', 'Zona horaria', '["plataforma","pais","empresa","sede"]', '"America/Bogota"'),
  ('formato_fecha', 'string', 'Formato de fecha', '["plataforma","pais","empresa"]', '"DD/MM/YYYY"'),
  ('iva_default', 'number', 'IVA por defecto', '["plataforma","pais","empresa"]', '19'),
  ('decimales_moneda', 'number', 'Decimales para moneda', '["plataforma","pais","empresa"]', '2'),
  ('facturacion_electronica', 'boolean', 'Facturación electrónica habilitada', '["pais","empresa"]', 'false'),
  ('prefijo_factura', 'string', 'Prefijo de facturación', '["empresa"]', '"FV"'),
  ('dias_credito_default', 'number', 'Días de crédito por defecto', '["empresa"]', '30'),
  ('smmlv', 'number', 'Salario mínimo mensual', '["pais"]', '1300000'),
  ('auxilio_transporte', 'number', 'Auxilio de transporte', '["pais"]', '162000'),
  ('salud_pct_empleado', 'number', 'Porcentaje salud empleado', '["pais"]', '4'),
  ('pension_pct_empleado', 'number', 'Porcentaje pensión empleado', '["pais"]', '4'),
  ('backup_hora', 'string', 'Hora de backup automático', '["plataforma","empresa"]', '"02:00"'),
  ('backup_retencion_dias', 'number', 'Días de retención de backups', '["plataforma","empresa"]', '30'),
  ('max_upload_mb', 'number', 'Tamaño máximo de upload', '["plataforma","plan","empresa"]', '10'),
  ('notificaciones_email', 'boolean', 'Notificaciones por email', '["plataforma","empresa"]', 'true'),
  ('theme_color', 'string', 'Color primario del tema', '["empresa"]', '"#6366f1"'),
  ('logo_url', 'string', 'URL del logo', '["empresa"]', 'null'),
  ('nombre_app', 'string', 'Nombre de la aplicación', '["empresa"]', '"Apeiron Suite"')
) AS v(clave, tipo, desc, capas, defval)
WHERE NOT EXISTS (SELECT 1 FROM config_claves LIMIT 1);

-- Seed tamaños de empresa
INSERT INTO tamanos_empresa (clave, nombre, empleados_min, empleados_max, multiplicador, orden)
SELECT v.clave, v.nombre, v.emin, v.emax, v.mult, v.ord
FROM (VALUES
  ('micro', 'Micro', 1, 10, 0.65, 1),
  ('pyme', 'PYME', 11, 50, 1.00, 2),
  ('mediana', 'Mediana', 51, 200, 1.55, 3),
  ('grande', 'Grande', 201, 10000, 2.20, 4)
) AS v(clave, nombre, emin, emax, mult, ord)
WHERE NOT EXISTS (SELECT 1 FROM tamanos_empresa LIMIT 1);

-- Seed plantillas de sector
INSERT INTO plantillas_sector (clave, nombre, descripcion, modulos_recomendados, paises_comunes, orden)
SELECT v.clave, v.nombre, v.desc, v.mods::jsonb, v.paises::jsonb, v.ord
FROM (VALUES
  ('metalmecanica', 'Metalmecánica', 'Manufactura y servicios metalmecánicos', '["activos","ot","pm","inventario","cotizaciones","inspecciones","horometro"]', '["CO","MX","PE","EC"]', 1),
  ('alimentos', 'Alimentos y Bebidas', 'Producción y procesamiento de alimentos', '["activos","ot","pm","inventario","produccion","pos","nomina"]', '["CO","MX","BR","AR"]', 2),
  ('energia', 'Energía y Utilities', 'Generación y distribución de energía', '["activos","ot","pm","inventario","horometro","inspecciones"]', '["CO","MX","CL","BR"]', 3),
  ('mineria', 'Minería', 'Operaciones mineras y de extracción', '["activos","ot","pm","inventario","horometro","inspecciones","nomina"]', '["CO","PE","CL","MX"]', 4),
  ('logistica', 'Logística y Transporte', 'Flotas y cadena de suministro', '["activos","ot","pm","inventario","horometro"]', '["CO","MX","BR","CL"]', 5),
  ('construccion', 'Construcción', 'Obras civiles e infraestructura', '["activos","ot","pm","inventario","proyectos","nomina"]', '["CO","MX","PE","EC"]', 6),
  ('salud', 'Salud', 'Hospitales y clínicas', '["activos","ot","pm","inventario"]', '["CO","MX","BR","AR"]', 7),
  ('hoteleria', 'Hotelería y Turismo', 'Hoteles, restaurantes, servicios', '["activos","ot","pm","inventario","pos"]', '["CO","MX","DO","CR"]', 8),
  ('educacion', 'Educación', 'Instituciones educativas', '["activos","ot","pm","inventario"]', '["CO","MX","EC","PE"]', 9),
  ('ambiental', 'Ambiental', 'Gestión de residuos y compostaje', '["activos","ot","pm","inventario","horometro","inspecciones"]', '["CO","MX","BR","CL"]', 10)
) AS v(clave, nombre, desc, mods, paises, ord)
WHERE NOT EXISTS (SELECT 1 FROM plantillas_sector LIMIT 1);

SELECT 'Bootstrap complete. Tables: ' || count(*)::text || ', Migrations registered: ' || (SELECT count(*) FROM typeorm_migrations)::text
FROM pg_tables WHERE schemaname = 'public';
