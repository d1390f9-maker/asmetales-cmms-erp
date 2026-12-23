-- =============================================================================
-- PHASE 3: Plan Maestro Backhus → Códigos de Servicio + Planes PM
-- Source: PLAN_MAESTRO_BACKHUS_TODOS_LOS_MODELOS_v1 (Google Sheets)
-- =============================================================================

BEGIN;

-- Get empresa_id
DO $$
DECLARE
  v_empresa_id UUID;
  v_cs_d01 UUID; v_cs_d02 UUID; v_cs_d03 UUID; v_cs_d04 UUID; v_cs_d05 UUID;
  v_cs_d06 UUID; v_cs_d07 UUID; v_cs_d08 UUID; v_cs_d09 UUID; v_cs_d10 UUID;
  v_cs_d11 UUID; v_cs_d12 UUID; v_cs_d13 UUID;
  v_cs_s01 UUID; v_cs_s02 UUID; v_cs_s03 UUID; v_cs_s04 UUID;
  v_cs_s05 UUID; v_cs_s06 UUID; v_cs_s07 UUID; v_cs_s08 UUID;
  v_cs_pm1_01 UUID; v_cs_pm1_02 UUID; v_cs_pm1_03 UUID; v_cs_pm1_04 UUID;
  v_cs_pm1_05 UUID; v_cs_pm1_06 UUID; v_cs_pm1_07 UUID; v_cs_pm1_08 UUID;
  v_cs_pm2_01 UUID; v_cs_pm2_02 UUID; v_cs_pm2_03 UUID; v_cs_pm2_04 UUID; v_cs_pm2_05 UUID;
  v_cs_pm3_01 UUID; v_cs_pm3_02 UUID; v_cs_pm3_03 UUID; v_cs_pm3_04 UUID; v_cs_pm3_05 UUID;
  v_cs_pm4_01 UUID; v_cs_pm4_02 UUID; v_cs_pm4_03 UUID; v_cs_pm4_04 UUID;
  v_cs_pm4_05 UUID; v_cs_pm4_06 UUID;
  v_cs_pm5_01 UUID; v_cs_pm5_02 UUID; v_cs_pm5_03 UUID; v_cs_pm5_04 UUID;
  v_activo_id UUID;
  v_count INT := 0;
BEGIN
  SELECT id INTO v_empresa_id FROM empresas LIMIT 1;
  IF v_empresa_id IS NULL THEN RAISE EXCEPTION 'No empresa found'; END IF;
  RAISE NOTICE 'Empresa: %', v_empresa_id;

  -- =========================================================================
  -- PART 1: CÓDIGOS DE SERVICIO (49 activities from Plan Maestro)
  -- =========================================================================
  RAISE NOTICE 'Creating Códigos de Servicio...';

  -- Clear existing codes from Plan Maestro (if re-running)
  DELETE FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'PM-D%';
  DELETE FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'PM-S%';
  DELETE FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'PM-PM%';

  -- === DIARIA (D) — 13 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D01', 'Aislamiento previo LOTO', 'preventivo', 'Rotor apoyado, motor apagado, llave retirada y corte de batería con tarjeta. Energía cero verificada; presión hidráulica residual liberada. Perfil: OP. 3 min.', true, false, true) RETURNING id INTO v_cs_d01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D02', 'Inspección 360°', 'inspeccion', 'Fugas, grietas, piezas sueltas, guardas y capós. Sin goteo activo ni fisuras; guardas completas. Perfil: OP. 5 min.', true, false, true) RETURNING id INTO v_cs_d02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D03', 'Nivel aceite motor', 'preventivo', 'Entre MIN y MAX; registrar reposición en litros. Insumo: Aceite motor 15W-40 (0.5 L). Perfil: OP. 2 min.', true, true, true) RETURNING id INTO v_cs_d03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D04', 'Nivel refrigerante', 'preventivo', 'En rango; sin contaminación con aceite (motor frío). Insumo: Refrigerante OAT 50/50 (0.05 L). Perfil: OP. 2 min.', true, true, true) RETURNING id INTO v_cs_d04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D05', 'Limpieza radiadores y prueba ventiladores', 'preventivo', 'Panal libre de material; inversión automática y manual operativa. Herr: Aire comprimido ≤6 bar. Perfil: OP. 15 min.', true, false, true) RETURNING id INTO v_cs_d05;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D06', 'Limpieza compartimento motor (prevención incendio)', 'preventivo', 'Sin material combustible sobre partes calientes; extintor cargado. Perfil: OP. 10 min.', true, false, true) RETURNING id INTO v_cs_d06;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D07', 'Drenaje separador de agua', 'preventivo', 'Combustible limpio, sin agua. Perfil: OP. 3 min.', true, false, true) RETURNING id INTO v_cs_d07;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D08', 'Indicador restricción y prefiltro aire', 'inspeccion', 'Indicador fuera de zona roja. Perfil: OP. 3 min.', true, false, true) RETURNING id INTO v_cs_d08;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D09', 'Nivel aceite hidráulico e inspección mangueras', 'inspeccion', 'Nivel en visor; sin abombamiento ni roce. Insumo: Aceite hidráulico (0.1 L). Perfil: OP. 4 min.', true, true, true) RETURNING id INTO v_cs_d09;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D10', 'Inspección herramientas de volteo y retiro enredos', 'inspeccion', 'Sin herramientas faltantes, sueltas o rotas; rotor libre. Herr: Llave de impacto, cizalla. Perfil: OP. 12 min.', true, true, true) RETURNING id INTO v_cs_d10;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D11', 'Inspección orugas y raspadores', 'inspeccion', 'Sin piedras atrapadas; raspadores completos. Perfil: OP. 5 min.', true, false, true) RETURNING id INTO v_cs_d11;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D12', 'Verificación alarmas, paradas emergencia, luces y cámaras', 'inspeccion', 'Sin alarmas activas; paradas de emergencia cortan la función. Perfil: OP. 4 min.', true, false, true) RETURNING id INTO v_cs_d12;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-D13', 'Engrase rodamientos rotor (diario)', 'preventivo', 'Grasa limpia en sello; no sobreengrasar. Insumo: Grasa NLGI 2 EP (0.2 kg). Perfil: OP. 8 min.', true, true, true) RETURNING id INTO v_cs_d13;

  -- === SEMANAL (S) — 8 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S01', 'Engrase general cilindros y articulaciones', 'preventivo', 'Todos los puntos de la placa; reportar graseras tapadas. Insumo: Grasa NLGI 2 EP (0.8 kg). Perfil: T1. 30 min.', true, true, true) RETURNING id INTO v_cs_s01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S02', 'Reapriete tornillería herramientas y medición desgaste', 'inspeccion', 'Par según manual; registrar desgaste en mm. Herr: Torquímetro, calibrador. Perfil: T2. 30 min.', true, true, true) RETURNING id INTO v_cs_s02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S03', 'Tensión de orugas y estado tren de rodaje', 'inspeccion', 'Flecha según manual; sin fugas en tensor. Perfil: T2. 25 min.', true, false, true) RETURNING id INTO v_cs_s03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S04', 'Baterías, bornes y corte general', 'inspeccion', '≥12.4V en reposo; bornes sin sulfato. Herr: Multímetro. Perfil: T4. 10 min.', true, false, true) RETURNING id INTO v_cs_s04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S05', 'Correas, mangueras admisión y abrazaderas', 'inspeccion', 'Sin grietas ni holgura. Herr: Galga de tensión. Perfil: T2. 10 min.', true, false, true) RETURNING id INTO v_cs_s05;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S06', 'Nivel y fugas reductores/mandos rotor', 'inspeccion', 'Nivel en tapón; sin fugas en retenes. Insumo: Aceite engranajes (0.2 L). Perfil: T2. 15 min.', true, true, true) RETURNING id INTO v_cs_s06;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S07', 'Presión y estado ruedas (versión sobre ruedas)', 'inspeccion', 'Presión y par según placa/manual. Perfil: T2. 15 min. Aplica solo versión sobre ruedas.', true, false, true) RETURNING id INTO v_cs_s07;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-S08', 'Sistema de riego/inoculación', 'inspeccion', 'Aspersión uniforme; filtro limpio. Perfil: OP. 15 min. Aplica si equipado.', true, false, true) RETURNING id INTO v_cs_s08;

  -- === PM1 (250h) — 8 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-01', 'Lavado técnico general', 'preventivo', 'Máquina libre de material; conectores protegidos. Insumo: Desengrasante biodegradable (1 L). Perfil: OP. 45 min.', true, true, true) RETURNING id INTO v_cs_pm1_01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-02', 'Lectura códigos motor/máquina y descarga horas', 'inspeccion', 'Sin códigos activos sin OT. Herr: Software diagnóstico. Perfil: T4. 20 min.', true, false, true) RETURNING id INTO v_cs_pm1_02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-03', 'Cambio aceite motor', 'preventivo', 'API CI-4 o superior según placa. Insumo: Aceite motor 15W-40 (27 L). Perfil: T1. 30 min.', true, true, true) RETURNING id INTO v_cs_pm1_03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-04', 'Cambio filtro(s) aceite motor', 'preventivo', 'Referencia por serie de motor. Insumo: Filtro aceite motor (1 und). Perfil: T1. 15 min.', true, true, true) RETURNING id INTO v_cs_pm1_04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-05', 'Toma muestra aceite motor', 'inspeccion', 'Muestra en caliente; informe antes del siguiente PM. Insumo: Kit análisis aceite. Perfil: T1. 10 min.', true, true, true) RETURNING id INTO v_cs_pm1_05;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-06', 'Cambio prefiltro/separador de agua', 'preventivo', 'Sin aire ni fugas. Insumo: Filtro combustible primario (1 und). Perfil: T2. 20 min.', true, true, true) RETURNING id INTO v_cs_pm1_06;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-07', 'Cambio/soplado filtro aire primario', 'preventivo', 'Reemplazar si rasgado o si persiste alarma. Herr: Aire ≤2 bar. Perfil: T2. 15 min.', true, true, true) RETURNING id INTO v_cs_pm1_07;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM1-08', 'Inspección completa tambor, soldaduras y rodamientos', 'inspeccion', 'Sin fisuras; diferencia térmica entre lados <15°C. Herr: Termómetro IR, tintas penetrantes. Perfil: T2. 30 min.', true, false, true) RETURNING id INTO v_cs_pm1_08;

  -- === PM2 (500h) — 5 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM2-01', 'Cambio filtro combustible secundario', 'preventivo', 'Sin fugas; presión de baja en rango. Insumo: Filtro combustible secundario (1 und). Perfil: T2. 20 min.', true, true, true) RETURNING id INTO v_cs_pm2_01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM2-02', 'Cambio filtro aire primario', 'preventivo', 'Sello asentado; carcasa limpia. Insumo: Filtro aire primario (1 und). Perfil: T2. 15 min.', true, true, true) RETURNING id INTO v_cs_pm2_02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM2-03', 'Inspección hidráulico detallada + muestra aceite', 'inspeccion', 'ISO 4406 según límite fabricante; sin fugas. Insumo: Kit análisis aceite. Perfil: T3. 45 min.', true, true, true) RETURNING id INTO v_cs_pm2_03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM2-04', 'Filtros cabina (recirculación y presurización)', 'preventivo', 'Cabina presurizada: barrera contra bioaerosoles. Insumo: Filtro cabina (2 und). Perfil: T4. 20 min.', true, true, true) RETURNING id INTO v_cs_pm2_04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM2-05', 'Torque pernos rotor, rodamientos, orugas y motor', 'preventivo', 'Par según manual; marcar con pintura testigo. Herr: Torquímetro alto par. Perfil: T2. 45 min.', true, false, true) RETURNING id INTO v_cs_pm2_05;

  -- === PM3 (1000h) — 5 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM3-01', 'Cambio filtros retorno, presión y respiradero', 'preventivo', 'Referencias por serie. Insumo: Juego filtros hidráulicos (1 jgo). Perfil: T3. 45 min.', true, true, true) RETURNING id INTO v_cs_pm3_01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM3-02', 'Cambio filtro aire de seguridad (secundario)', 'preventivo', 'No se limpia ni reutiliza. Insumo: Filtro aire secundario (1 und). Perfil: T2. 10 min.', true, true, true) RETURNING id INTO v_cs_pm3_02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM3-03', 'Cambio aceite reductores/mandos', 'preventivo', 'Tipo y cantidad según manual; revisar limalla. Insumo: Aceite engranajes 80W-90/85W-140 (12 L). Perfil: T2. 60 min.', true, true, true) RETURNING id INTO v_cs_pm3_03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM3-04', 'Medición presiones: rotor, traslación, altura, ventiladores', 'inspeccion', 'Dentro de tabla fábrica; registrar tendencia. Herr: Manómetros 0-600 bar. Perfil: T3. 60 min.', true, false, true) RETURNING id INTO v_cs_pm3_04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM3-05', 'Revisión holgura de válvulas', 'preventivo', 'Valores placa/manual motor. Solo primera vez a 1000h; luego según manual. Insumo: Empaque tapa válvulas (1 jgo). Perfil: T2. 120 min.', true, true, true) RETURNING id INTO v_cs_pm3_05;

  -- === PM4 (2000h) — 6 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-01', 'Cambio total aceite hidráulico + limpieza tanque', 'overhaul', 'Llenado con carro filtrante; viscosidad según manual. Insumo: Aceite hidráulico completo (según placa). Perfil: T3. 180 min.', true, true, true) RETURNING id INTO v_cs_pm4_01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-02', 'Cambio refrigerante + prueba tapa y termostato', 'preventivo', 'Sin fugas; concentración verificada. Insumo: Refrigerante OAT 50/50 (50 L). Perfil: T2. 90 min.', true, true, true) RETURNING id INTO v_cs_pm4_02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-03', 'Prueba carga baterías, alternador y arranque', 'inspeccion', 'Carga 27-28.5V; sensores calibrados. Herr: Probador baterías. Perfil: T4. 60 min.', true, false, true) RETURNING id INTO v_cs_pm4_03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-04', 'Medición desgaste tren de rodaje + aceite mandos finales', 'inspeccion', '% desgaste registrado; plan de reemplazo. Insumo: Aceite mandos finales (8 L). Perfil: T2. 75 min.', true, true, true) RETURNING id INTO v_cs_pm4_04;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-05', 'Turbo, sistema admisión y enfriador de carga', 'inspeccion', 'Sin juego anormal ni fugas; límites manual motor. Herr: Reloj comparador. Perfil: T2. 45 min.', true, false, true) RETURNING id INTO v_cs_pm4_05;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM4-06', 'Verificación TRACK Control, rotor reversible y calibración', 'calibracion', 'Avance se ajusta a carga; sin códigos. Herr: Equipo de fábrica. Perfil: T5. 90 min.', true, false, true) RETURNING id INTO v_cs_pm4_06;

  -- === PM5 (4000h) — 4 activities ===
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM5-01', 'Cambio correas, tensor y mangueras refrigeración', 'overhaul', 'Componentes nuevos por condición y antigüedad. Insumo: Kit correas y mangueras (1 jgo). Perfil: T2. 120 min.', true, true, true) RETURNING id INTO v_cs_pm5_01;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM5-02', 'Evaluación inyectores, compresión y ajuste válvulas', 'overhaul', 'Según manual motor. Insumo: Juego sellos motor (1 jgo). Herr: Software diagnóstico. Perfil: T4. 180 min.', true, true, true) RETURNING id INTO v_cs_pm5_02;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM5-03', 'Desmontaje inspección rotor: rodamientos, sellos, acople', 'overhaul', 'Decisión de reemplazo con evidencia medida. Insumo: Kit rodamientos y sellos rotor (1 jgo). Perfil: T5. 480 min.', true, true, true) RETURNING id INTO v_cs_pm5_03;
  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, categoria, descripcion, aplica_cmms, aplica_erp, activo) VALUES
  (gen_random_uuid(), v_empresa_id, 'PM-PM5-04', 'Ensayo no destructivo soldaduras + protección anticorrosiva', 'inspeccion', 'Sin fisuras; recubrimiento restaurado. Insumo: Pintura anticorrosiva (2 gal). Herr: Tintas penetrantes. Perfil: T2. 180 min.', true, true, true) RETURNING id INTO v_cs_pm5_04;

  SELECT COUNT(*) INTO v_count FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'PM-%';
  RAISE NOTICE 'Códigos de servicio creados: %', v_count;

  -- =========================================================================
  -- PART 2: PLANES DE MANTENIMIENTO (per frequency level, per A55 activo)
  -- =========================================================================
  RAISE NOTICE 'Creating Planes de Mantenimiento...';

  -- Clear existing PM plans from Plan Maestro (if re-running)
  DELETE FROM planes_mantenimiento WHERE empresa_id = v_empresa_id AND nombre LIKE 'Backhus A55%';

  -- Create PM plans for each A55 machine found
  FOR v_activo_id IN
    SELECT id FROM activos_cmms WHERE empresa_id = v_empresa_id AND (nombre ILIKE '%A 55%' OR nombre ILIKE '%A55%' OR modelo ILIKE '%A 55%' OR modelo ILIKE '%A55%')
  LOOP
    -- Diaria (D) — 10h interval, ~200 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — Diaria (D)', 'preventivo', 1, 'dias', 10, 25000,
     'Inspección diaria de pre-arranque. 13 actividades, 1.3 HH, 1 persona (Operador). Incluye aislamiento LOTO, inspección 360°, niveles, limpieza radiadores, drenaje agua, engrase rodamientos rotor.',
     '[{"n":1,"codigo":"PM-D01","nombre":"Aislamiento previo LOTO","sistema":"SEGURIDAD","min":3,"perfil":"OP"},{"n":2,"codigo":"PM-D02","nombre":"Inspección 360°","sistema":"GENERAL","min":5,"perfil":"OP"},{"n":3,"codigo":"PM-D03","nombre":"Nivel aceite motor","sistema":"MOTOR","min":2,"perfil":"OP","insumo":"Aceite motor 15W-40","cant":0.5,"und":"L"},{"n":4,"codigo":"PM-D04","nombre":"Nivel refrigerante","sistema":"REFRIGERACIÓN","min":2,"perfil":"OP","insumo":"Refrigerante OAT 50/50","cant":0.05,"und":"L"},{"n":5,"codigo":"PM-D05","nombre":"Limpieza radiadores","sistema":"REFRIGERACIÓN","min":15,"perfil":"OP"},{"n":6,"codigo":"PM-D06","nombre":"Limpieza compartimento motor","sistema":"INCENDIO","min":10,"perfil":"OP"},{"n":7,"codigo":"PM-D07","nombre":"Drenaje separador agua","sistema":"COMBUSTIBLE","min":3,"perfil":"OP"},{"n":8,"codigo":"PM-D08","nombre":"Indicador restricción aire","sistema":"ADMISIÓN","min":3,"perfil":"OP"},{"n":9,"codigo":"PM-D09","nombre":"Nivel aceite hidráulico","sistema":"HIDRÁULICO","min":4,"perfil":"OP","insumo":"Aceite hidráulico","cant":0.1,"und":"L"},{"n":10,"codigo":"PM-D10","nombre":"Herramientas de volteo","sistema":"ROTOR","min":12,"perfil":"OP"},{"n":11,"codigo":"PM-D11","nombre":"Orugas y raspadores","sistema":"ORUGAS","min":5,"perfil":"OP"},{"n":12,"codigo":"PM-D12","nombre":"Alarmas y paradas emergencia","sistema":"CABINA / ELÉCTRICO","min":4,"perfil":"OP"},{"n":13,"codigo":"PM-D13","nombre":"Engrase rodamientos rotor","sistema":"LUBRICACIÓN","min":8,"perfil":"OP","insumo":"Grasa NLGI 2 EP","cant":0.2,"und":"kg"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '1 day');

    -- Semanal (S) — 50h interval, ~40 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — Semanal (S)', 'preventivo', 7, 'dias', 50, 85000,
     'Mantenimiento semanal. 8 actividades, 2.5 HH, 1 persona. Incluye engrase general, reapriete, tensión orugas, baterías, correas, reductores.',
     '[{"n":14,"codigo":"PM-S01","nombre":"Engrase general","sistema":"LUBRICACIÓN","min":30,"perfil":"T1","insumo":"Grasa NLGI 2 EP","cant":0.8,"und":"kg"},{"n":15,"codigo":"PM-S02","nombre":"Reapriete tornillería","sistema":"ROTOR","min":30,"perfil":"T2"},{"n":16,"codigo":"PM-S03","nombre":"Tensión orugas","sistema":"ORUGAS","min":25,"perfil":"T2"},{"n":17,"codigo":"PM-S04","nombre":"Baterías y bornes","sistema":"ELÉCTRICO","min":10,"perfil":"T4"},{"n":18,"codigo":"PM-S05","nombre":"Correas y mangueras","sistema":"MOTOR","min":10,"perfil":"T2"},{"n":19,"codigo":"PM-S06","nombre":"Nivel reductores","sistema":"TRANSMISIÓN ROTOR","min":15,"perfil":"T2","insumo":"Aceite engranajes","cant":0.2,"und":"L"},{"n":20,"codigo":"PM-S07","nombre":"Presión ruedas","sistema":"RUEDAS","min":15,"perfil":"T2"},{"n":21,"codigo":"PM-S08","nombre":"Sistema riego","sistema":"RIEGO","min":15,"perfil":"OP"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '7 days');

    -- PM1 (250h) — ~4 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — PM1 (250h)', 'preventivo', 90, 'dias', 250, 650000,
     'PM nivel 1 cada 250 horas. 8 actividades, 3.1 HH, 2 personas. Incluye lavado técnico, lectura códigos, cambio aceite motor+filtro, muestra aceite, prefiltro, filtro aire, inspección rotor.',
     '[{"n":22,"codigo":"PM-PM1-01","nombre":"Lavado técnico","sistema":"PREPARACIÓN","min":45,"perfil":"OP","insumo":"Desengrasante biodegradable","cant":1,"und":"L"},{"n":23,"codigo":"PM-PM1-02","nombre":"Lectura códigos","sistema":"DIAGNÓSTICO","min":20,"perfil":"T4"},{"n":24,"codigo":"PM-PM1-03","nombre":"Cambio aceite motor","sistema":"MOTOR","min":30,"perfil":"T1","insumo":"Aceite motor 15W-40","cant":27,"und":"L"},{"n":25,"codigo":"PM-PM1-04","nombre":"Cambio filtro aceite","sistema":"MOTOR","min":15,"perfil":"T1","insumo":"Filtro aceite motor","cant":1,"und":"und"},{"n":26,"codigo":"PM-PM1-05","nombre":"Muestra aceite","sistema":"MOTOR","min":10,"perfil":"T1","insumo":"Kit análisis aceite","cant":1,"und":"und"},{"n":27,"codigo":"PM-PM1-06","nombre":"Cambio prefiltro","sistema":"COMBUSTIBLE","min":20,"perfil":"T2","insumo":"Filtro combustible primario","cant":1,"und":"und"},{"n":28,"codigo":"PM-PM1-07","nombre":"Filtro aire primario","sistema":"ADMISIÓN","min":15,"perfil":"T2"},{"n":29,"codigo":"PM-PM1-08","nombre":"Inspección tambor y rotor","sistema":"ROTOR","min":30,"perfil":"T2"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '90 days');

    -- PM2 (500h) — ~2 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — PM2 (500h)', 'preventivo', 180, 'dias', 500, 950000,
     'PM nivel 2 cada 500 horas. Acumula PM1 + 5 actividades adicionales, 5.5 HH, 2 personas. Incluye filtro combustible secundario, filtro aire primario, inspección hidráulica, filtros cabina, torque pernos.',
     '[{"n":30,"codigo":"PM-PM2-01","nombre":"Filtro combustible secundario","sistema":"COMBUSTIBLE","min":20,"perfil":"T2","insumo":"Filtro combustible secundario","cant":1,"und":"und"},{"n":31,"codigo":"PM-PM2-02","nombre":"Cambio filtro aire primario","sistema":"ADMISIÓN","min":15,"perfil":"T2","insumo":"Filtro aire primario","cant":1,"und":"und"},{"n":32,"codigo":"PM-PM2-03","nombre":"Inspección hidráulica + muestra","sistema":"HIDRÁULICO","min":45,"perfil":"T3","insumo":"Kit análisis aceite","cant":1,"und":"und"},{"n":33,"codigo":"PM-PM2-04","nombre":"Filtros cabina","sistema":"CABINA","min":20,"perfil":"T4","insumo":"Filtro cabina","cant":2,"und":"und"},{"n":34,"codigo":"PM-PM2-05","nombre":"Torque pernos estructurales","sistema":"ESTRUCTURA","min":45,"perfil":"T2"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '180 days');

    -- PM3 (1000h) — 1 event/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — PM3 (1000h)', 'preventivo', 365, 'dias', 1000, 2800000,
     'PM nivel 3 cada 1000 horas. Acumula PM1+PM2 + 5 actividades adicionales, 10.4 HH, 2 personas. Incluye cambio filtros hidráulicos, filtro aire seguridad, aceite reductores, medición presiones, holgura válvulas.',
     '[{"n":35,"codigo":"PM-PM3-01","nombre":"Cambio filtros hidráulicos","sistema":"HIDRÁULICO","min":45,"perfil":"T3","insumo":"Juego filtros hidráulicos","cant":1,"und":"jgo"},{"n":36,"codigo":"PM-PM3-02","nombre":"Filtro aire seguridad","sistema":"ADMISIÓN","min":10,"perfil":"T2","insumo":"Filtro aire secundario","cant":1,"und":"und"},{"n":37,"codigo":"PM-PM3-03","nombre":"Cambio aceite reductores","sistema":"TRANSMISIÓN ROTOR","min":60,"perfil":"T2","insumo":"Aceite engranajes 80W-90","cant":12,"und":"L"},{"n":38,"codigo":"PM-PM3-04","nombre":"Medición presiones","sistema":"HIDRÁULICO","min":60,"perfil":"T3"},{"n":39,"codigo":"PM-PM3-05","nombre":"Holgura de válvulas","sistema":"MOTOR","min":120,"perfil":"T2","insumo":"Empaque tapa válvulas","cant":1,"und":"jgo"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '365 days');

    -- PM4 (2000h) — 0.5 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — PM4 (2000h)', 'preventivo', 730, 'dias', 2000, 8500000,
     'PM nivel 4 cada 2000 horas. Acumula PM1+PM2+PM3 + 6 actividades adicionales, 19.4 HH, 2 personas. Cambio total hidráulico, refrigerante, prueba baterías, desgaste rodaje, turbo, TRACK Control.',
     '[{"n":40,"codigo":"PM-PM4-01","nombre":"Cambio total aceite hidráulico","sistema":"HIDRÁULICO","min":180,"perfil":"T3","insumo":"Aceite hidráulico completo","cant":1,"und":"según placa"},{"n":41,"codigo":"PM-PM4-02","nombre":"Cambio refrigerante","sistema":"REFRIGERACIÓN","min":90,"perfil":"T2","insumo":"Refrigerante OAT 50/50","cant":50,"und":"L"},{"n":42,"codigo":"PM-PM4-03","nombre":"Prueba carga baterías","sistema":"ELÉCTRICO","min":60,"perfil":"T4"},{"n":43,"codigo":"PM-PM4-04","nombre":"Desgaste tren de rodaje","sistema":"ORUGAS","min":75,"perfil":"T2","insumo":"Aceite mandos finales","cant":8,"und":"L"},{"n":44,"codigo":"PM-PM4-05","nombre":"Turbo y admisión","sistema":"MOTOR","min":45,"perfil":"T2"},{"n":45,"codigo":"PM-PM4-06","nombre":"TRACK Control y calibración","sistema":"CONTROL","min":90,"perfil":"T5"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '730 days');

    -- PM5 (4000h) — 0.5 events/year
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus A55 — PM5 (4000h)', 'overhaul', 1460, 'dias', 4000, 25000000,
     'PM nivel 5 cada 4000 horas (overhaul). Acumula PM1+PM2+PM3+PM4 + 4 actividades adicionales, 35.4 HH, 3 personas. Cambio correas+mangueras, evaluación inyectores, desmontaje rotor, NDT soldaduras.',
     '[{"n":46,"codigo":"PM-PM5-01","nombre":"Cambio correas y mangueras","sistema":"MOTOR","min":120,"perfil":"T2","insumo":"Kit correas y mangueras","cant":1,"und":"jgo"},{"n":47,"codigo":"PM-PM5-02","nombre":"Evaluación inyectores y válvulas","sistema":"MOTOR","min":180,"perfil":"T4","insumo":"Juego sellos motor","cant":1,"und":"jgo"},{"n":48,"codigo":"PM-PM5-03","nombre":"Desmontaje inspección rotor","sistema":"ROTOR","min":480,"perfil":"T5","insumo":"Kit rodamientos y sellos rotor","cant":1,"und":"jgo"},{"n":49,"codigo":"PM-PM5-04","nombre":"NDT soldaduras críticas","sistema":"ESTRUCTURA","min":180,"perfil":"T2","insumo":"Pintura anticorrosiva","cant":2,"und":"gal"}]'::jsonb,
     'activo', CURRENT_DATE + INTERVAL '1460 days');

    v_count := v_count + 1;
    RAISE NOTICE 'Created 7 PM plans for activo %', v_activo_id;
  END LOOP;

  -- Also create for any Backhus machine (other models)
  FOR v_activo_id IN
    SELECT id FROM activos_cmms WHERE empresa_id = v_empresa_id AND nombre ILIKE '%backhus%' AND nombre NOT ILIKE '%A 55%' AND nombre NOT ILIKE '%A55%'
    AND id NOT IN (SELECT activo_id FROM planes_mantenimiento WHERE empresa_id = v_empresa_id AND nombre LIKE 'Backhus%')
  LOOP
    -- Create a simplified PM1 plan for other models
    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado, proxima_ejecucion) VALUES
    (gen_random_uuid(), v_empresa_id, v_activo_id, 'Backhus — PM1 (250h)', 'preventivo', 90, 'dias', 250, 500000,
     'PM nivel 1 genérico Backhus. Aplica matriz Plan Maestro según modelo específico.',
     '[]'::jsonb, 'activo', CURRENT_DATE + INTERVAL '90 days');
    v_count := v_count + 1;
  END LOOP;

  SELECT COUNT(*) INTO v_count FROM planes_mantenimiento WHERE empresa_id = v_empresa_id;
  RAISE NOTICE 'Total planes de mantenimiento: %', v_count;

  RAISE NOTICE 'Phase 3 migration completed successfully!';
END $$;

COMMIT;
