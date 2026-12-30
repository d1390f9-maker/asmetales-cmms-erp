-- =================================================================
-- MIGRACIÓN: Fase 2 (configuración avanzada) + Fase 3 (geografía, i18n)
-- Apeiron Suite — Ejecutar en producción ANTES de reiniciar containers
-- Fecha: 2026-12-30
-- =================================================================

BEGIN;

-- ══════════════════════════════════════════════════════════════════
-- FASE 2: Plantillas sectoriales, campos extra, flujos aprobación
-- ══════════════════════════════════════════════════════════════════

-- ── Plantillas sectoriales ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS plantillas_sector (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  modulos_recomendados JSONB DEFAULT '[]',
  config_defaults JSONB DEFAULT '{}',
  paises_comunes JSONB DEFAULT '[]',
  estado VARCHAR(20) DEFAULT 'activo',
  orden INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ── Campos extra dinámicos ──────────────────────────────────────
CREATE TABLE IF NOT EXISTS campos_extra_definicion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50) NOT NULL,
  clave VARCHAR(100) NOT NULL,
  etiqueta VARCHAR(150) NOT NULL,
  tipo VARCHAR(20) DEFAULT 'texto',
  opciones JSONB,
  requerido BOOLEAN DEFAULT FALSE,
  orden INTEGER DEFAULT 0,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_campos_extra_def_uniq
  ON campos_extra_definicion (empresa_id, entidad, clave);

CREATE TABLE IF NOT EXISTS campos_extra_valores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50) NOT NULL,
  entidad_id UUID NOT NULL,
  campo_id UUID NOT NULL,
  valor JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_campos_extra_val_uniq
  ON campos_extra_valores (empresa_id, entidad, entidad_id, campo_id);

-- ── Flujos de aprobación ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS flujos_aprobacion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50) NOT NULL,
  activo BOOLEAN DEFAULT TRUE,
  pasos JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_flujos_aprob_uniq
  ON flujos_aprobacion (empresa_id, entidad);

CREATE TABLE IF NOT EXISTS solicitudes_aprobacion (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50) NOT NULL,
  entidad_id UUID NOT NULL,
  solicitante_id UUID NOT NULL,
  paso_actual INTEGER DEFAULT 0,
  estado VARCHAR(20) DEFAULT 'pendiente',
  monto DECIMAL(15,2),
  historial JSONB DEFAULT '[]',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ══════════════════════════════════════════════════════════════════
-- FASE 3: Geografía, monedas, entidades legales, paquetes país
-- ══════════════════════════════════════════════════════════════════

-- ── Países ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS paises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo VARCHAR(5) UNIQUE NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  nombre_local VARCHAR(100) NOT NULL,
  moneda_default VARCHAR(5) NOT NULL,
  locale_default VARCHAR(10) NOT NULL,
  sistema_fiscal VARCHAR(50),
  codigo_telefonico VARCHAR(50),
  formato_nit VARCHAR(10),
  config_fiscal JSONB DEFAULT '{}',
  activo BOOLEAN DEFAULT TRUE,
  orden INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- ── Subdivisiones (departamentos, estados, provincias) ──────────
CREATE TABLE IF NOT EXISTS subdivisiones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pais_codigo VARCHAR(5) NOT NULL,
  codigo VARCHAR(10) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  tipo VARCHAR(50) DEFAULT 'departamento',
  activo BOOLEAN DEFAULT TRUE
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_subdivisiones_pais_codigo
  ON subdivisiones (pais_codigo, codigo);

-- ── Ciudades ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS ciudades (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pais_codigo VARCHAR(5) NOT NULL,
  subdivision_codigo VARCHAR(10),
  nombre VARCHAR(100) NOT NULL,
  codigo_dane VARCHAR(20),
  activo BOOLEAN DEFAULT TRUE
);
CREATE INDEX IF NOT EXISTS idx_ciudades_pais_subdiv
  ON ciudades (pais_codigo, subdivision_codigo, nombre);

-- ── Monedas ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS monedas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo VARCHAR(5) UNIQUE NOT NULL,
  nombre VARCHAR(50) NOT NULL,
  simbolo VARCHAR(5) NOT NULL,
  decimales INTEGER DEFAULT 2,
  activo BOOLEAN DEFAULT TRUE
);

-- ── Tasas de cambio ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS tasas_cambio (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  moneda_origen VARCHAR(5) NOT NULL,
  moneda_destino VARCHAR(5) NOT NULL,
  tasa DECIMAL(18,6) NOT NULL,
  fecha DATE NOT NULL,
  fuente VARCHAR(50) DEFAULT 'manual',
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_tasas_cambio_lookup
  ON tasas_cambio (moneda_origen, moneda_destino, fecha);

-- ── Entidades legales (registro fiscal por país por tenant) ─────
CREATE TABLE IF NOT EXISTS entidades_legales (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  pais_codigo VARCHAR(5) NOT NULL,
  razon_social VARCHAR(200) NOT NULL,
  documento_fiscal VARCHAR(50) NOT NULL,
  tipo_documento_fiscal VARCHAR(50) NOT NULL,
  direccion VARCHAR(300),
  ciudad VARCHAR(100),
  subdivision_codigo VARCHAR(10),
  tipo_contribuyente VARCHAR(50),
  regimen_fiscal VARCHAR(50),
  config_fiscal JSONB DEFAULT '{}',
  activa BOOLEAN DEFAULT TRUE,
  es_principal BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_entidades_legales_empresa_pais
  ON entidades_legales (empresa_id, pais_codigo);

-- ── Paquetes país (configuración fiscal versionada) ─────────────
CREATE TABLE IF NOT EXISTS paquetes_pais (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pais_codigo VARCHAR(5) NOT NULL,
  version VARCHAR(20) NOT NULL,
  impuestos JSONB DEFAULT '{}',
  retenciones JSONB DEFAULT '{}',
  facturacion_electronica JSONB DEFAULT '{}',
  plan_cuentas_template JSONB DEFAULT '[]',
  regulaciones JSONB DEFAULT '{}',
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_paquetes_pais_version
  ON paquetes_pais (pais_codigo, version);

COMMIT;

-- ══════════════════════════════════════════════════════════════════
-- VERIFICACIÓN: ejecutar después del COMMIT
-- ══════════════════════════════════════════════════════════════════
-- Debe devolver 12 filas (las 12 tablas nuevas):
SELECT table_name FROM information_schema.tables
WHERE table_schema = 'public'
  AND table_name IN (
    'plantillas_sector',
    'campos_extra_definicion', 'campos_extra_valores',
    'flujos_aprobacion', 'solicitudes_aprobacion',
    'paises', 'subdivisiones', 'ciudades',
    'monedas', 'tasas_cambio',
    'entidades_legales', 'paquetes_pais'
  )
ORDER BY table_name;
