-- Phase 1: RLS, Subscriptions, Feature Flags
-- Apeiron Suite — Multi-tenant security hardening

-- 1. Add es_demo flag to relevant tables for demo data cleanup
ALTER TABLE clientes ADD COLUMN IF NOT EXISTS es_demo BOOLEAN DEFAULT false;
ALTER TABLE activos_cmms ADD COLUMN IF NOT EXISTS es_demo BOOLEAN DEFAULT false;
ALTER TABLE productos ADD COLUMN IF NOT EXISTS es_demo BOOLEAN DEFAULT false;
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS es_demo BOOLEAN DEFAULT false;

-- 2. Feature flags table
CREATE TABLE IF NOT EXISTS feature_flags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(100) NOT NULL,
  empresa_id UUID REFERENCES empresas(id),
  activo BOOLEAN DEFAULT false,
  desde TIMESTAMP,
  hasta TIMESTAMP,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(clave, empresa_id)
);

CREATE INDEX IF NOT EXISTS idx_feature_flags_empresa ON feature_flags(empresa_id);

-- 3. Empresa modules materialized view (for fast module check)
CREATE MATERIALIZED VIEW IF NOT EXISTS empresa_modulos_mv AS
  SELECT
    s.empresa_id,
    pm.modulo_clave,
    p.clave AS plan_clave,
    s.estado AS suscripcion_estado,
    'plan' AS origen
  FROM suscripciones s
  JOIN planes p ON s.plan_id = p.id
  JOIN plan_modulos pm ON pm.plan_clave = p.clave
  WHERE s.estado IN ('activa', 'gracia')
  UNION ALL
  SELECT
    s.empresa_id,
    se.modulo_clave,
    p.clave AS plan_clave,
    s.estado AS suscripcion_estado,
    se.origen
  FROM suscripciones s
  JOIN planes p ON s.plan_id = p.id
  JOIN suscripcion_extras se ON se.suscripcion_id = s.id
  WHERE s.estado IN ('activa', 'gracia')
    AND (se.hasta IS NULL OR se.hasta >= CURRENT_DATE);

CREATE UNIQUE INDEX IF NOT EXISTS idx_empresa_modulos_mv_uniq
  ON empresa_modulos_mv(empresa_id, modulo_clave);

-- Refresh function (call after subscription changes)
CREATE OR REPLACE FUNCTION refresh_empresa_modulos()
RETURNS void AS $$
BEGIN
  REFRESH MATERIALIZED VIEW CONCURRENTLY empresa_modulos_mv;
END;
$$ LANGUAGE plpgsql;

-- 4. RLS policy on key tables (enable in production)
-- These are CREATE POLICY statements that should be enabled when RLS is activated.
-- For now, they are defined but RLS is not forced (ALTER TABLE ... ENABLE ROW LEVEL SECURITY)
-- to avoid breaking existing queries. Enable after thorough testing.

-- Example RLS policies (activate when ready):
-- ALTER TABLE ordenes_trabajo ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY tenant_isolation_ot ON ordenes_trabajo
--   USING (empresa_id = current_setting('app.empresa_id')::uuid);

-- 5. Seed default feature flags for future use
INSERT INTO feature_flags (clave, activo, metadata)
VALUES
  ('beta.ia_predictiva', false, '{"descripcion": "Módulo IA de mantenimiento predictivo"}'),
  ('beta.confiabilidad', false, '{"descripcion": "Módulos de confiabilidad (RCM, FMEA, etc.)"}'),
  ('beta.multi_idioma', false, '{"descripcion": "Interfaz multi-idioma"}'),
  ('beta.multi_moneda', false, '{"descripcion": "Operaciones multi-moneda"}')
ON CONFLICT (clave, empresa_id) DO NOTHING;
