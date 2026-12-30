-- Phase 0: Configuration System Foundation
-- Apeiron Suite — Multi-tenant configuration model
-- Run AFTER deploy, BEFORE seed

-- 1. New columns on modulos_catalogo
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS grupo VARCHAR(20);
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS depende_de JSONB DEFAULT '[]';
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS es_admin BOOLEAN DEFAULT false;
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS estado VARCHAR(10) DEFAULT 'ga';
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS pais_requerido VARCHAR(10);
ALTER TABLE modulos_catalogo ADD COLUMN IF NOT EXISTS nombre_i18n JSONB;

-- 2. New columns on suscripciones
ALTER TABLE suscripciones ADD COLUMN IF NOT EXISTS tamano_clave VARCHAR(20);
ALTER TABLE suscripciones ADD COLUMN IF NOT EXISTS licencia_perpetua BOOLEAN DEFAULT false;
ALTER TABLE suscripciones ADD COLUMN IF NOT EXISTS gracia_hasta DATE;

-- 3. New columns on empresas
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS slug VARCHAR(50) UNIQUE;
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS subdominio VARCHAR(100) UNIQUE;
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS pais_principal VARCHAR(5) DEFAULT 'CO';
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS idioma_default VARCHAR(10) DEFAULT 'es-CO';
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS moneda_reporte VARCHAR(5) DEFAULT 'COP';
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS plantilla_sector VARCHAR(100);
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS estado_onboarding VARCHAR(20) DEFAULT 'completado';

-- 4. config_claves table
CREATE TABLE IF NOT EXISTS config_claves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(100) NOT NULL UNIQUE,
  tipo VARCHAR(20) DEFAULT 'string',
  descripcion TEXT,
  capas_permitidas JSONB DEFAULT '["plataforma"]',
  bloqueable BOOLEAN DEFAULT false,
  default_valor JSONB,
  validacion JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. config_valores table
CREATE TABLE IF NOT EXISTS config_valores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(100) NOT NULL,
  capa VARCHAR(30) NOT NULL,
  ref_id UUID,
  valor JSONB NOT NULL,
  bloqueado BOOLEAN DEFAULT false,
  actualizado_por UUID,
  actualizado_en TIMESTAMP DEFAULT NOW(),
  UNIQUE(clave, capa, ref_id)
);

CREATE INDEX IF NOT EXISTS idx_config_valores_clave ON config_valores(clave);
CREATE INDEX IF NOT EXISTS idx_config_valores_capa_ref ON config_valores(capa, ref_id);

-- 6. tamanos_empresa table
CREATE TABLE IF NOT EXISTS tamanos_empresa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(30) NOT NULL UNIQUE,
  nombre VARCHAR(50) NOT NULL,
  empleados_min INT DEFAULT 0,
  empleados_max INT DEFAULT 0,
  multiplicador DECIMAL(4,2) DEFAULT 1.00,
  orden INT DEFAULT 0
);

INSERT INTO tamanos_empresa (clave, nombre, empleados_min, empleados_max, multiplicador, orden)
VALUES
  ('micro', 'Micro (1-10 empleados)', 1, 10, 0.65, 1),
  ('pyme', 'PYME (11-50 empleados)', 11, 50, 1.00, 2),
  ('mediana', 'Mediana (51-200 empleados)', 51, 200, 1.55, 3),
  ('grande', 'Grande (201+ empleados)', 201, 99999, 2.20, 4)
ON CONFLICT (clave) DO NOTHING;

-- 7. plan_modulos junction table
CREATE TABLE IF NOT EXISTS plan_modulos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  plan_clave VARCHAR(50) NOT NULL,
  modulo_clave VARCHAR(50) NOT NULL,
  UNIQUE(plan_clave, modulo_clave)
);

-- 8. suscripcion_extras table
CREATE TABLE IF NOT EXISTS suscripcion_extras (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  suscripcion_id UUID NOT NULL REFERENCES suscripciones(id),
  modulo_clave VARCHAR(50) NOT NULL,
  desde DATE NOT NULL,
  hasta DATE,
  origen VARCHAR(20) DEFAULT 'compra',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 9. Seed initial config claves
INSERT INTO config_claves (clave, tipo, descripcion, capas_permitidas, bloqueable, default_valor)
VALUES
  ('general.moneda_funcional', 'string', 'Moneda funcional de la empresa', '["plataforma","pais","empresa"]', false, '"COP"'),
  ('general.idioma', 'string', 'Idioma de la interfaz', '["plataforma","pais","empresa","sede"]', false, '"es-CO"'),
  ('general.zona_horaria', 'string', 'Zona horaria', '["plataforma","pais","empresa","sede"]', false, '"America/Bogota"'),
  ('general.formato_fecha', 'string', 'Formato de fecha (DD/MM/YYYY o MM/DD/YYYY)', '["plataforma","pais","empresa"]', false, '"DD/MM/YYYY"'),
  ('general.separador_miles', 'string', 'Separador de miles', '["plataforma","pais","empresa"]', false, '"."'),
  ('general.separador_decimal', 'string', 'Separador decimal', '["plataforma","pais","empresa"]', false, '","'),
  ('general.decimales_moneda', 'number', 'Decimales en moneda', '["plataforma","pais","empresa"]', false, '2'),
  ('facturacion.ambiente', 'string', 'Ambiente de facturación electrónica', '["plataforma","empresa"]', false, '"pruebas"'),
  ('facturacion.proveedor_fe', 'string', 'Proveedor de facturación electrónica', '["plataforma","pais","empresa"]', false, 'null'),
  ('mantenimiento.unidades', 'string', 'Sistema de unidades (métrico o imperial)', '["plataforma","empresa","sede"]', false, '"metrico"'),
  ('portal.activo', 'boolean', 'Portal de clientes habilitado', '["plataforma","empresa"]', false, 'false'),
  ('seguridad.mfa_obligatorio', 'boolean', 'MFA obligatorio', '["plataforma","empresa"]', true, 'false'),
  ('seguridad.session_timeout_min', 'number', 'Timeout de sesión en minutos', '["plataforma","empresa"]', false, '480')
ON CONFLICT (clave) DO NOTHING;

-- 10. Set platform defaults
INSERT INTO config_valores (clave, capa, valor)
VALUES
  ('general.moneda_funcional', 'plataforma', '"COP"'),
  ('general.idioma', 'plataforma', '"es-CO"'),
  ('general.zona_horaria', 'plataforma', '"America/Bogota"'),
  ('general.formato_fecha', 'plataforma', '"DD/MM/YYYY"'),
  ('general.separador_miles', 'plataforma', '"."'),
  ('general.separador_decimal', 'plataforma', '","'),
  ('general.decimales_moneda', 'plataforma', '2'),
  ('facturacion.ambiente', 'plataforma', '"pruebas"'),
  ('mantenimiento.unidades', 'plataforma', '"metrico"'),
  ('portal.activo', 'plataforma', 'false'),
  ('seguridad.mfa_obligatorio', 'plataforma', 'false'),
  ('seguridad.session_timeout_min', 'plataforma', '480')
ON CONFLICT (clave, capa, ref_id) DO NOTHING;
