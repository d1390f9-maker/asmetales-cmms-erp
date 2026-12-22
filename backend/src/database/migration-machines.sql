-- ============================================================
-- ASM·360° Suite — Migración Fase 2: Máquinas SmartInspection
-- Fecha: 2026-12-22
-- Contenido:
--   74 máquinas (activos CMMS) con FK a clientes por nombre_corto
--   Modelos Backhus, FORUS, SEM resueltos
-- REQUIERE: migration-appsheet.sql ejecutado primero (clientes)
-- ============================================================

BEGIN;

DO $$
DECLARE
  v_empresa_id UUID;
  v_cliente_id UUID;
BEGIN
  SELECT id INTO v_empresa_id FROM empresas WHERE nombre ILIKE ''%asmetales%'' LIMIT 1;
  IF v_empresa_id IS NULL THEN
    RAISE EXCEPTION ''Empresa Asmetales not found'';
  END IF;

  -- Limpiar activos demo existentes
  DELETE FROM activos_cmms WHERE empresa_id = v_empresa_id;
  RAISE NOTICE ''Existing activos deleted'';

  -- BACKHUS 14 28 SN 14 28 EMCALI @ EMCALI
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''EMCALI'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-14 28 EMCALI'', ''BACKHUS 14 28 - SN 14 28 EMCALI'', ''BACKHUS'', ''14 28'', ''14 28 EMCALI'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''fuera_servicio'', false, NULL);

  -- BACKHUS 14 28 SN 14 28 GUADALUPE @ FRIGORIFICO GUADALUPE
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''FRIGORIFICO GUADALUPE'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-14 28 GUADALUPE'', ''BACKHUS 14 28 - SN 14 28 GUADALUPE'', ''BACKHUS'', ''14 28'', ''14 28 GUADALUPE'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS 15 30 SN 13798 @ EQUITEC
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''EQUITEC'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-13798'', ''BACKHUS 15 30 - SN 13798'', ''BACKHUS'', ''15 30'', ''13798'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS 15 50 SN 265 @ EVAS AMBIENTALES
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''EVAS AMBIENTALES'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-265'', ''BACKHUS 15 50 - SN 265'', ''BACKHUS'', ''15 50'', ''265'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 30 SN 894 @ GALAGRO
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''GALAGRO'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-894'', ''BACKHUS 16 30 - SN 894'', ''BACKHUS'', ''16 30'', ''894'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 30 SN 876 @ BIOAGRICOLA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''BIOAGRICOLA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-876'', ''BACKHUS 16 30 - SN 876'', ''BACKHUS'', ''16 30'', ''876'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 30 SN 848 @ SANTA ANITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''SANTA ANITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-848'', ''BACKHUS 16 30 - SN 848'', ''BACKHUS'', ''16 30'', ''848'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 30 SN 992 @ PRONACA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PRONACA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-992'', ''BACKHUS 16 30 - SN 992'', ''BACKHUS'', ''16 30'', ''992'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS 16 30 SN 996 @ PRONACA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PRONACA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-996'', ''BACKHUS 16 30 - SN 996'', ''BACKHUS'', ''16 30'', ''996'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS 16 30 SN 828 @ PRONACA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PRONACA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-828'', ''BACKHUS 16 30 - SN 828'', ''BACKHUS'', ''16 30'', ''828'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 36 SN 786 @ COFERTIL
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''COFERTIL'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-786'', ''BACKHUS 16 36 - SN 786'', ''BACKHUS'', ''16 36'', ''786'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', false, NULL);

  -- BACKHUS 16 55 SN 103280 @ INCAUCA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCAUCA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-103280'', ''BACKHUS 16 55 - SN 103280'', ''BACKHUS'', ''16 55'', ''103280'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, ''Cód. interno: 103280'');

  -- BACKHUS 16 55 SN 105980 @ INCAUCA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCAUCA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-105980'', ''BACKHUS 16 55 - SN 105980'', ''BACKHUS'', ''16 55'', ''105980'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 16 55 SN 410 @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-410'', ''BACKHUS 16 55 - SN 410'', ''BACKHUS'', ''16 55'', ''410'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, ''Cód. interno: 923858'');

  -- BACKHUS 17 55 SN R55 1 @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-R55 1'', ''BACKHUS 17 55 - SN R55 1'', ''BACKHUS'', ''17 55'', ''R55 1'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''dado_de_baja'', false, ''Cód. interno: 928300'');

  -- BACKHUS 16 55 SN 448 06 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-448 06'', ''BACKHUS 16 55 - SN 448 06'', ''BACKHUS'', ''16 55'', ''448 06'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''dado_de_baja'', false, NULL);

  -- BACKHUS 16 55 SN 442 @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-442'', ''BACKHUS 16 55 - SN 442'', ''BACKHUS'', ''16 55'', ''442'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''dado_de_baja'', false, NULL);

  -- BACKHUS 17 50 SN 515 @ ENTREPALMAS
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''ENTREPALMAS'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-515'', ''BACKHUS 17 50 - SN 515'', ''BACKHUS'', ''17 50'', ''515'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 17 50 SN 892 @ SAN SEBASTIANO
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''SAN SEBASTIANO'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-892'', ''BACKHUS 17 50 - SN 892'', ''BACKHUS'', ''17 50'', ''892'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 17 50 SN 915 @ INCUBADORA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCUBADORA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-915'', ''BACKHUS 17 50 - SN 915'', ''BACKHUS'', ''17 50'', ''915'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 17 55 SN 716 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-716'', ''BACKHUS 17 55 - SN 716'', ''BACKHUS'', ''17 55'', ''716'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''dado_de_baja'', false, NULL);

  -- BACKHUS 17 55 SN R55 2 @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-R55 2'', ''BACKHUS 17 55 - SN R55 2'', ''BACKHUS'', ''17 55'', ''R55 2'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, ''Cód. interno: 6902'');

  -- BACKHUS 21 43 SN 969 @ INTEGRATIVA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INTEGRATIVA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-969'', ''BACKHUS 21 43 - SN 969'', ''BACKHUS'', ''21 43'', ''969'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 21 55 SN 1000 @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1000'', ''BACKHUS 21 55 - SN 1000'', ''BACKHUS'', ''21 55'', ''1000'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, ''Cód. interno: 928597'');

  -- BACKHUS A 30 SN 1167 @ BIOSOIL
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''BIOSOIL'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1167'', ''BACKHUS A 30 - SN 1167'', ''BACKHUS'', ''A 30'', ''1167'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 38 SN 1468 @ XCARET
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''XCARET'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1468'', ''BACKHUS A 38 - SN 1468'', ''BACKHUS'', ''A 38'', ''1468'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 50 SN 1157 @ INCUBADORA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCUBADORA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1157'', ''BACKHUS A 50 - SN 1157'', ''BACKHUS'', ''A 50'', ''1157'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1105 @ INCAUCA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCAUCA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1105'', ''BACKHUS A 55 - SN 1105'', ''BACKHUS'', ''A 55'', ''1105'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, ''Cód. interno: 120758'');

  -- BACKHUS A 55 SN 1335 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1335'', ''BACKHUS A 55 - SN 1335'', ''BACKHUS'', ''A 55'', ''1335'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1556 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1556'', ''BACKHUS A 55 - SN 1556'', ''BACKHUS'', ''A 55'', ''1556'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1164 @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1164'', ''BACKHUS A 55 - SN 1164'', ''BACKHUS'', ''A 55'', ''1164'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 60 SN 1190 @ UUMBAL
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''UUMBAL'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1190'', ''BACKHUS A 60 - SN 1190'', ''BACKHUS'', ''A 60'', ''1190'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 75 SN 1200 @ AGROSUPER
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''AGROSUPER'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1200'', ''BACKHUS A 75 - SN 1200'', ''BACKHUS'', ''A 75'', ''1200'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS B 55 SN 1281 @ VEOLIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''VEOLIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1281'', ''BACKHUS B 55 - SN 1281'', ''BACKHUS'', ''B 55'', ''1281'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS B 55 SN 1282 @ VEOLIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''VEOLIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1282'', ''BACKHUS B 55 - SN 1282'', ''BACKHUS'', ''B 55'', ''1282'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS ECOFEB 36 SN 827 @ AGRICOL
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''AGRICOL'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-827'', ''BACKHUS ECOFEB 36 - SN 827'', ''BACKHUS'', ''ECOFEB 36'', ''827'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS ECOFEB 36 SN ECOFEB 36 EPACEM @ EPACEM
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''EPACEM'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-ECOFEB 36 EPACEM'', ''BACKHUS ECOFEB 36 - SN ECOFEB 36 EPACEM'', ''BACKHUS'', ''ECOFEB 36'', ''ECOFEB 36 EPACEM'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''inactivo'', false, NULL);

  -- BACKHUS HD 110 16S SN 937 @ ASMETALES
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''ASMETALES'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-937'', ''BACKHUS HD 110 16S - SN 937'', ''BACKHUS'', ''HD 110 16S'', ''937'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''fuera_servicio'', false, NULL);

  -- BACKHUS HD 90 15S SN 442 HD @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-442 HD'', ''BACKHUS HD 90 15S - SN 442 HD'', ''BACKHUS'', ''HD 90 15S'', ''442 HD'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS HD 90 15S SN 441 HD @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-441 HD'', ''BACKHUS HD 90 15S - SN 441 HD'', ''BACKHUS'', ''HD 90 15S'', ''441 HD'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS HD 90 20M SN 897 @ SAN SEBASTIANO
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''SAN SEBASTIANO'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-897'', ''BACKHUS HD 90 20M - SN 897'', ''BACKHUS'', ''HD 90 20M'', ''897'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''fuera_servicio'', false, NULL);

  -- BACKHUS HD 90 20S SN HD 90 20S 1 @ INCAUCA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCAUCA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-HD 90 20S 1'', ''BACKHUS HD 90 20S - SN HD 90 20S 1'', ''BACKHUS'', ''HD 90 20S'', ''HD 90 20S 1'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, ''Cód. interno: 103281'');

  -- BACKHUS HD 90 20S SN HD 90 20S 2 @ INCAUCA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''INCAUCA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-HD 90 20S 2'', ''BACKHUS HD 90 20S - SN HD 90 20S 2'', ''BACKHUS'', ''HD 90 20S'', ''HD 90 20S 2'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, ''Cód. interno: 108303'');

  -- BACKHUS HD 90 20S SN 410 HD @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-410 HD'', ''BACKHUS HD 90 20S - SN 410 HD'', ''BACKHUS'', ''HD 90 20S'', ''410 HD'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''fuera_servicio'', true, NULL);

  -- BACKHUS HD 90 20S SN 743 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-743'', ''BACKHUS HD 90 20S - SN 743'', ''BACKHUS'', ''HD 90 20S'', ''743'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS HD 90 20S SN 548 @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-548'', ''BACKHUS HD 90 20S - SN 548'', ''BACKHUS'', ''HD 90 20S'', ''548'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, ''Cód. interno: 921035'');

  -- BACKHUS HD 90 20S SN 1079 @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1079'', ''BACKHUS HD 90 20S - SN 1079'', ''BACKHUS'', ''HD 90 20S'', ''1079'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- FORUS SE 250 SN 686 @ GIPSA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''GIPSA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''FOR-686'', ''FORUS SE 250 - SN 686'', ''FORUS'', ''SE 250'', ''686'', ''equipo_industrial'', ''trituradora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1488 @ MANUELITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MANUELITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1488'', ''BACKHUS A 55 - SN 1488'', ''BACKHUS'', ''A 55'', ''1488'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS HD 90 20S SN 1512 @ MANUELITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MANUELITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1512'', ''BACKHUS HD 90 20S - SN 1512'', ''BACKHUS'', ''HD 90 20S'', ''1512'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS B 55 SN 1461 @ VOLTA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''VOLTA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1461'', ''BACKHUS B 55 - SN 1461'', ''BACKHUS'', ''B 55'', ''1461'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 30 SN 1506 @ CHISPITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''CHISPITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1506'', ''BACKHUS A 30 - SN 1506'', ''BACKHUS'', ''A 30'', ''1506'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 30 SN 1507 @ CASA LUMBRE
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''CASA LUMBRE'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1507'', ''BACKHUS A 30 - SN 1507'', ''BACKHUS'', ''A 30'', ''1507'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1612 @ PROVIDENCIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PROVIDENCIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1612'', ''BACKHUS A 55 - SN 1612'', ''BACKHUS'', ''A 55'', ''1612'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 40 SN 1537 @ BIOSKA SA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''BIOSKA SA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1537'', ''BACKHUS A 40 - SN 1537'', ''BACKHUS'', ''A 40'', ''1537'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 48 SN 1598 @ DACSA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''DACSA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1598'', ''BACKHUS A 48 - SN 1598'', ''BACKHUS'', ''A 48'', ''1598'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 38 SN 1634 @ SANTA ANITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''SANTA ANITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1634'', ''BACKHUS A 38 - SN 1634'', ''BACKHUS'', ''A 38'', ''1634'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 75 SN 1646 @ RILESUR
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RILESUR'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1646'', ''BACKHUS A 75 - SN 1646'', ''BACKHUS'', ''A 75'', ''1646'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 30 SN 1339 @ ALDEAVERDE
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''ALDEAVERDE'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1339'', ''BACKHUS A 30 - SN 1339'', ''BACKHUS'', ''A 30'', ''1339'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 38 SN 1657 @ XCARET
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''XCARET'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1657'', ''BACKHUS A 38 - SN 1657'', ''BACKHUS'', ''A 38'', ''1657'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 40 SN 1665 @ BIOTERRA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''BIOTERRA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1665'', ''BACKHUS A 40 - SN 1665'', ''BACKHUS'', ''A 40'', ''1665'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 30 SN 1566 @ VITATERRA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''VITATERRA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1566'', ''BACKHUS A 30 - SN 1566'', ''BACKHUS'', ''A 30'', ''1566'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''fuera_servicio'', false, NULL);

  -- BACKHUS A 30 SN 1571 @ PRODHIN
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PRODHIN'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1571'', ''BACKHUS A 30 - SN 1571'', ''BACKHUS'', ''A 30'', ''1571'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 50 SN 1659 @ PATRON
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''PATRON'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1659'', ''BACKHUS A 50 - SN 1659'', ''BACKHUS'', ''A 50'', ''1659'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- SEM SEM656D SN 00656CS5303320 @ VEOLIA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''VEOLIA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''SEM-00656CS5303320'', ''SEM SEM656D - SN 00656CS5303320'', ''SEM'', ''SEM656D'', ''00656CS5303320'', ''equipo_industrial'', ''cargador'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1673 @ RISARALDA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''RISARALDA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1673'', ''BACKHUS A 55 - SN 1673'', ''BACKHUS'', ''A 55'', ''1673'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 45 SN 1690 @ AVITRANS
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''AVITRANS'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1690'', ''BACKHUS A 45 - SN 1690'', ''BACKHUS'', ''A 45'', ''1690'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 38 SN 1684 @ GUAMITO
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''GUAMITO'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1684'', ''BACKHUS A 38 - SN 1684'', ''BACKHUS'', ''A 38'', ''1684'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 17 43 SN 810 @ HONDUPALMA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''HONDUPALMA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-810'', ''BACKHUS 17 43 - SN 810'', ''BACKHUS'', ''17 43'', ''810'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS 17 55 SN 814 @ AGROSUPER
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''AGROSUPER'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-814'', ''BACKHUS 17 55 - SN 814'', ''BACKHUS'', ''17 55'', ''814'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS HD 90 20S SN 1706 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1706'', ''BACKHUS HD 90 20S - SN 1706'', ''BACKHUS'', ''HD 90 20S'', ''1706'', ''equipo_industrial'', ''tambor_manguera'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 45 SN 1724 @ SANTA ANITA
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''SANTA ANITA'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1724'', ''BACKHUS A 45 - SN 1724'', ''BACKHUS'', ''A 45'', ''1724'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 75 SN 1719 @ AGROSUPER
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''AGROSUPER'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1719'', ''BACKHUS A 75 - SN 1719'', ''BACKHUS'', ''A 75'', ''1719'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  -- BACKHUS A 55 SN 1762 @ MAYAGÜEZ
  SELECT id INTO v_cliente_id FROM clientes WHERE empresa_id = v_empresa_id AND nombre_corto = ''MAYAGÜEZ'' LIMIT 1;
  INSERT INTO activos_cmms (id, empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, cliente_id, estado, activo, observaciones)
  VALUES (gen_random_uuid(), v_empresa_id, ''BK-1762'', ''BACKHUS A 55 - SN 1762'', ''BACKHUS'', ''A 55'', ''1762'', ''equipo_industrial'', ''volteadora'', v_cliente_id, ''operativo'', true, NULL);

  RAISE NOTICE ''Inserted 74 activos CMMS (máquinas SmartInspection)'';
  RAISE NOTICE ''=== Migración Fase 2 completada ==='';
END $$;

COMMIT;

-- Verificación
SELECT estado, COUNT(*) as total FROM activos_cmms GROUP BY estado ORDER BY total DESC;