-- Phase 1: Seed Asmetales as Tenant #001
-- Uses existing empresas record, adds config layer values

-- 1. Update the existing empresa with multi-tenant fields
UPDATE empresas SET
  slug = 'asmetales',
  pais_principal = 'CO',
  idioma_default = 'es-CO',
  moneda_reporte = 'COP',
  plantilla_sector = 'servicios_ambientales',
  estado_onboarding = 'completado'
WHERE nit = '900123456-1'
  AND slug IS NULL;

-- 2. Ensure the empresa has a subscription to industrial_pro
-- (Asmetales currently has 42 modules which maps to Industrial Pro + extras)
-- First, get or create the plan
DO $$
DECLARE
  v_empresa_id UUID;
  v_plan_id UUID;
  v_suscripcion_id UUID;
BEGIN
  -- Get the empresa
  SELECT id INTO v_empresa_id FROM empresas WHERE nit = '900123456-1' LIMIT 1;
  IF v_empresa_id IS NULL THEN
    RAISE NOTICE 'Empresa not found, skipping tenant #001 seed';
    RETURN;
  END IF;

  -- Get the industrial_pro plan (or fallback to any plan)
  SELECT id INTO v_plan_id FROM planes WHERE clave = 'industrial_pro' LIMIT 1;
  IF v_plan_id IS NULL THEN
    SELECT id INTO v_plan_id FROM planes WHERE clave = 'industrial-pro' LIMIT 1;
  END IF;

  IF v_plan_id IS NULL THEN
    RAISE NOTICE 'Plan industrial_pro not found, skipping subscription seed';
    RETURN;
  END IF;

  -- Update existing subscription or create new one
  SELECT id INTO v_suscripcion_id FROM suscripciones WHERE empresa_id = v_empresa_id LIMIT 1;

  IF v_suscripcion_id IS NOT NULL THEN
    UPDATE suscripciones SET
      plan_id = v_plan_id,
      tamano_clave = 'micro',
      licencia_perpetua = false
    WHERE id = v_suscripcion_id;
  ELSE
    INSERT INTO suscripciones (empresa_id, plan_id, estado, fecha_inicio, fecha_fin, tamano_clave, licencia_perpetua)
    VALUES (v_empresa_id, v_plan_id, 'activa', '2026-12-01', '2027-12-01', 'micro', false);
  END IF;

  -- 3. Set empresa-level config values
  INSERT INTO config_valores (clave, capa, ref_id, valor)
  VALUES
    ('general.moneda_funcional', 'empresa', v_empresa_id, '"COP"'),
    ('general.idioma', 'empresa', v_empresa_id, '"es-CO"'),
    ('general.zona_horaria', 'empresa', v_empresa_id, '"America/Bogota"'),
    ('facturacion.ambiente', 'empresa', v_empresa_id, '"pruebas"'),
    ('portal.activo', 'empresa', v_empresa_id, 'true')
  ON CONFLICT (clave, capa, ref_id) DO NOTHING;

END $$;
