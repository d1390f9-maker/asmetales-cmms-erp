-- Phase 1 Migration: Partes → Productos
-- Generated 2026-12-23T03:58:55.709Z
-- 877 parts from AppSheet SuiteManager

BEGIN;

DO $$ DECLARE
  eid UUID;
BEGIN
  SELECT id INTO eid FROM empresas LIMIT 1;
  IF eid IS NULL THEN RAISE EXCEPTION 'No empresa found'; END IF;

  DELETE FROM productos WHERE empresa_id = eid;
  RAISE NOTICE 'Cleared existing products for empresa %', eid;

  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01M-1344', 'ACTUADOR SUBIR PALA-GUIA BACKHUS A5X', 'INCL. REF. 63.25.10M-1344 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1006');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22307251', 'TENSOR DE CORREA FEV. VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1014');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.027', 'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1015');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.936', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA BACKHUS B55', 'HYDAC', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1016');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.026', 'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1', 'BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1017');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.088', 'ORING DE NITRILO PARA FILTRO ARGO V3.0924-08K1', 'REF. 124*4.5 (ARGO E 158-168)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1018');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21538975', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO', 'REF. 31.19.768', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1020');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21746575', 'FILTRO DE COMBUSTIBLE VOLVO', 'REF. 31.06.012 (REF 22296415N)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1021');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.76P-E136', 'BOMBA DE ROTOR BACKHUS S90R250', 'REF. 62.01.058', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1023');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SC 30 ES', 'ROTULA PARA ACTUADORES', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1027');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.01.512.1', 'TORNILLO PARA RODILLO BACKHUS', 'TORNILLO M12 x 60 GRADO 8', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1029');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1038');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.064', 'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06', 'BACKHUS AXX (ARGO E 328-156)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1039');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.04.010', 'RODILLO DE APOYO PARA TREN DE RODAJE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1047');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.01M-1344', 'ACTUADOR GIRAR PALA-GUIA BACKHUS A5X', 'INCL. REF. 63.30.02M-1344 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1051');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.077', 'VALVULA REGULADORA DE PRESION (CONTRAPESO DE 3 PUERTOS ) BLOQUE ELEVACIÓN DE ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1056');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.81.01M-E137', 'APOYO DE ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1060');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.028', 'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1061');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.033', 'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1062');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.058', 'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1067');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.057', 'TUERCA PARA ZAPATA M12', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1068');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004', 'PASADOR PIN MASTER PARA CADENA B1', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1069');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030', 'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1072');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033', 'PLATINA DE REFUERZO PARA ZAPATA DE 250MM', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1077');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-E136', 'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1080');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM)', 'BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1083');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.53.014', 'MOTOR DE VENTILADOR SERIE 16', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1088');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2299006', 'ABRAZADERA PARA LAS PALAS HITACHI EX 3500', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1090');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1958438', 'PASADOR DEL SPROCKET USADO TALADRO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1097');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'S100-50-12-20', 'ACTUADOR ELECTRICO DE ACELERACION  MOTOR DIESEL 8300', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1098');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3819161', 'ELECTRO-VALVULA MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1100');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1472265', 'BARRA PERFORADA DE ACERO 4140', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1103');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033.300', 'PLATINA DE REFUERZO PARA ZAPATA DE 300MM', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1104');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.51.005', 'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN', 'REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1106');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.51.004', 'ELECTRO-VALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DIN', 'REF. ROX1-042D21 / 24V', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1107');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.91.042', 'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200', 'SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1108');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.98.003.272', 'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1110');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.02.11M-E75', 'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1115');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.11M-777_12MM', 'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1116');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.015', 'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO BIMETALICO 90°C', 'BACKHUS 16.XX - BACKHUS 17.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1117');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.089', 'ORING 100.0x4.00 BOMBA H1P250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1121');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.06.042K', 'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10', '2 FILTROS X CABINA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1122');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '121201-0001', 'CONECTOR PARA VALVULA DIN FORM A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1124');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'AT06-2S-SR01BLK', 'CONECTOR MACHO AT SR 2P', 'KIT (INCL. CUÑA & PINES)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1125');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.55.12S-E183', 'ROTOR BACKHUS A55 (INOX)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1133');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-MAT', 'RUEDA GUIA O RUEDA TENSORA MAT. XX.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1134');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.91.005', 'SELLOS PARA MANGUERA DE BLOQUE DE ROTOR', 'SF ORING 32 PU - POLIURETANO 93 SHORE A PARA FLANGE 1-1/4" -- (MANIFOLD ROTOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1139');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.026', 'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2043');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'YJC-6XC030-024', 'ANTENA RED CELULAR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1146');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '15W-40 (5 galUS)', 'ACEITE DE MOTOR 15W-40', 'REF. Mobil Delvac MODERN FP 15W-40 API CK-4', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1022');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.001', 'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR', 'REF. 19*3', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1376');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.002', 'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR', 'REF. 22*3', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1151');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.003', 'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR', 'REF. 26*3', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1152');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.02P-E136', 'SPROCKET DE TRASLACION B1 BACKHUS', 'Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1158');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1958354', 'PASADOR DE CILINDRO USADO TALADRO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1164');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.020', 'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS', 'BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1168');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SNP 3/38 D SC07', 'BOMBA DE RADIADOR ROTEKO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1169');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'PNR 38+19 D SC 37 G', 'BOMBA DE SERVICIOS TANDEM ROTEKO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1170');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1205921', 'PASADOR DEL BRAZO ESTABILIZADOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1175');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3901356', 'EMPAQUE DEL TURBO ISC', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1181');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296415', 'FILTRO DE COMBUSTIBLE VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1184');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3005139', 'POSIPIN CABLE CAL 2/0 TMÑ PIN 1/2" AGUJ 1/2"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1187');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3005097', 'POSIPIN CABLE CL 4/0 PIN 1/2"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1189');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3005089', 'POSIPIN CABLE CAL 4/0 PIN 5/8"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1191');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3421476', 'TAPA COMPRESOR - CUBIERTA PALAS HITACHI', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1198');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.10.943', 'NIPLE DE GRASA SERIE A', 'PEDIR CON ARANDELA DE COBRE REF. 68.06.002', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1199');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.30.300', 'ARANDELA', 'M8', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1203');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.18.008', 'ROTULA PARA PALA-GUIA/TAPA BASCULANTE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1204');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.21.026', 'REGULADOR DE FLUJO 2/2 PARA BLOQUE DE ROTOR A.XX (10 L/MIN)', 'MANIFOLD ROTOR', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1206');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.070', 'CONECTOR DIRECTO M12 4P (MACHO)', 'REF. 7000-12481-0000000', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1208');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.27.305', 'ACTUADOR ELECTRICO LINEAL BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1209');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.161', 'SENSOR DE NIVEL DE COMBUSTIBLE 21.XX', 'LONG: 1300 MM', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1210');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.02.032', 'SOPORTE DE CABINA/MOTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1213');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.056', 'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1218');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '72.90.048', 'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS 17.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1219');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1958982', 'POLEA PARA GUAYA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1231');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.16.02M-1544', 'SENSOR DE ALTURA DEL ROTOR (INCL. ESTRUCTURA)', 'REF. 46.02.169 - PEPPERL+FUCHS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1241');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.99.098', 'SOPORTE DE CABINA SERIE A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1256');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.99.099', 'SOPORTE DE CABINA SERIE A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1257');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1855568', 'PLACA USADO EN CAMION CATERPILLAR 793', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1267');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1958370', 'PASADOR USADO EN TALADRO INGERSOL RAND', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1269');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1959808', 'ARANDELA PRESION THRUST WASHER USADO TALADRO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1271');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2624781', 'BUJE PARA MESA DE PERFORACION DML', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1272');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '81.11.102-E54', 'JUNTA ROTATIVA', 'BACKHUS HD 90 20 S - BACKHUS 16.XX - BACKHUS 17.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1274');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.040', 'BOMBA DE SERVICIOS TANDEM BACKHUS 16.5X', 'REF. PRN 26+11 D SC 37 G', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1279');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.57.001', 'VALVULA DE PRESION ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX', 'REF. DPBA-LDN -- (MANIFOLD ROTOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1280');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.54.001', 'VALVULA ANTIRETORNO ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX', 'REF. CXDA-XFN -- (MANIFOLD ROTOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1281');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.40P-E136', 'BOMBA DE RADIADOR BACKHUS SERIE 21.XX', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1282');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2737096', 'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1286');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21717753', 'JUNTA DE CULATA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1287');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.054', 'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08', 'BACKHUS 16.30 (ARGO E084-277)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1292');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2814481', 'POSIPIN  AGUJERO 3/8" X PUNTA DE 3/8"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1298');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.05.042-1344', 'BOTONERA DE 4 SELECTORES BACKHUS A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1305');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.042', 'ORUGA DE CAUCHO BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1315');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.70P-E81', 'SPROCKET DE TRASLACION BACKHUS 16.30', 'ORUGA DE CAUCHO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1316');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '61.90.021', 'SWITCH DE NIVEL DE ACEITE HIDRAULICO (MIRILLA) BACKHUS 17.XX', 'REF. FSK-127-2.5/C/-/12', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1319');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.12P-1210-6000', 'BOMBA DE ROTOR BACKHUS A55 REF. H1P250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1322');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3005113', 'POSIPIN CABLE CAL 2/0 PIN 3/4"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1326');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.90.090', 'SOLENOIDE DE ACELERACION BACKHUS 16.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1357');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21717748', 'JUNTA CUBIERTA VALVULA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1358');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1468-9010', 'MOTOR DE ROTOR BACKHUS  A30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1359');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3521325', 'EJE DE RETORNO ARRASTRADORES', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1362');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.571.S', 'CABLE DE INSTRUMENTACION M12 4P RECTO 5M', 'REF. XS2F-M12PVC4S5M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1363');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'XS2F-D521-DG0-A', 'CABLE DE INSTRUMENTACION M12 5P RECTO 2M', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1364');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3438264', 'KIT DE INSTALACION DE PINES DE TOLVA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1372');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.059', 'TORNILLO PARA ZAPATA 1/2" UNF x 43,1 (FT694) SERIE 21', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1373');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.060', 'TUERCA PARA ZAPATA 1/2" (FT887) SERIE 21', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1374');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22307253', 'POLEA DE RUPTURA VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1383');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.05M-643', 'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS', 'BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1384');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '61.90.019', 'TAPA DE LLENADO DE ACEITE HIDRAULICO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1386');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.20M-1210', 'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS B55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1387');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.070', 'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07', 'BACKHUS AXX (ARGO E 328-156)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1388');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.42.01W-1361', 'CONTROL MANUAL TAMBOR DE MAGUERA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1389');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.171', 'SENSOR DE NIVEL DE COMBUSTIBLE BACKHUS A 5X', 'REF. BEDIA ITS60-1099-001V1 LONG: 1045 MM', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1390');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2394377', 'MALLA CON AGUJEROS DE 3/4", PARA MUESTRADORES JBL DE LA PLATA 1', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1391');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.694', 'TANQUE DE EXPANSION DE REFRIGERANTE BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1393');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.661', 'ELECTRO-VALVULA PASO DE COMBUSTIBLE MOTOR DIESEL BACKHU16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1394');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'W7N7302495', 'O''RING PARA TAPA DE MOTOR DE ROTOR P24', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1395');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'W7N7404120', 'ORING PARA MOTOR ROTOR 282D', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1396');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'W7N7571943', 'ORING PARA MOTOR ROTOR 368D', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1397');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.20M-444', 'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm)', 'NO SE COMERCIALIZA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1398');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.10M-444', 'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm)', 'NO SE COMERCIALIZA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1399');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.11P-E75', 'HERRAMIENTA PERIFERICA SENCILLA PARA ROTOR (12mm)', 'NO SE COMERCIALIZA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1400');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.01P-E138', 'HERRAMIENTA DOBLADA SENCILLA PARA ROTOR (12mm)', 'NO SE COMERCIALIZA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1403');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.02.11P-E138', 'HERRAMIENTA CENTRAL SENCILLA PARA ROTOR (12mm)', 'NO SE COMERCIALIZA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1404');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.003', 'RADIADOR DE REFRIGERANTE', 'BACKHUS 16.30 PARA MOTOR YANMAR', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1415');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'BCP 10.9 M20 - 2.5*70', 'TORNILLO TAPA BASCULANTE - LADO APOYO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1420');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.046 + 46.30.10W-1541', 'CONTROLADOR DE ALARMAS Y ESTADO DE MOTOR Y CABLEADO BACKHUS 16.30 828', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1421');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.101', 'BOMBA DE TRASLACION BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1425');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.35.005', 'TAPON PARA BLOQUE ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1426');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.12F-E75', 'TORNILLO PARA HERRAMIENTA DE ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1427');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.30.600', 'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1428');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.22.601', 'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1429');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.90.163', 'EVAPORADOR  A/C BACKHUS INCL. VÁLVULA DE EXPANSIÓN', 'BACKHUS 16.55 -- BACKHUS 21.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1430');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.00.03M-671-2', 'TAPA BASCULANTE DE ROTOR BACKHUS 17.5X (LADO MOTOR)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1431');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.00.03M-671-1', 'TAPA BASCULANTE DE ROTOR BACKHUS 17.5X (LADO APOYO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1432');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.59.056', 'ORING MOTOR TRASLACION', 'O''ring int 126 x 4 NBR 70', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1433');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.23.018', 'VALVULA RSDC-LAN 2DP0', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1434');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.23.023', 'VALVULA RVCD-LAN', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1435');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.24.026', 'VALVULA CHEQUE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1436');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.027', 'VALVULA VPP2-04S', '-16: 160 bar // -25: 250 bar // -32: 320 bar', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1437');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.029', 'VALVULA PPDB-LAN', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1438');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.017', 'SENSOR DE NIVEL DE REFRIGERANTE BACKHUS A 50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1439');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.092', 'BOMBA DE ROTOR  BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1442');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.23.031', 'PALANCA DE CONTROL DEL ROTOR BACHKUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1443');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '69.21.01M-E159-9010', 'BANCO HIDRÁULICO DEL MOTOR DEL ROTOR BACKHUS 21.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1444');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.150', 'SOLENOIDE PROPORCIONAL, 24V INCL. VALVULA - H1PXXX', 'H1P24VDT04-2P REF. 11012459 -- REF. 62.90.180', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1450');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.40.11P-1489-9005', 'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS', 'BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1458');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.02.708-1', 'TORNILLO PARA  REDUCTOR DE TRASLACION', 'REF. DIN 933 M16 *40 -10.9', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1459');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.39.700', 'ARANDELA PARA REDUCTOR DE TRASLACION', '17*254*34MM', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1460');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.07.021', 'CONECTOR XVR 06 HL (1/4)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1461');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '00365-057-P041', '00365-057-P041', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1466');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'QM10 - 8510155', 'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1470');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.240', 'SWITCH DE NIVEL DE REFRIGERANTE BACKHUS A XX', 'CUMMINS REF. 4383933', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1471');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.51.005', 'MOTOR DE TRASLACION BACKHUS 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1472');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.40.034', 'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.5X y 17.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1474');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'BF1259', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VEOLIA B55', 'REF. FS1000 -- P551000', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1477');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.10S-1210', 'ZAPATA DE 300MM REFORZADA PARA CADENA BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1478');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.41.015', 'DISPLAY HMI BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2089');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2938604', 'FUENTE TRANSFORMADOR 240VAC 1-PHASE 240W - 24VDC 10A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1480');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23958454', 'FILTRO DE ACEITE DE MOTOR VOLVO', 'REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1481');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '88550205', 'PISTON PARA MOTOR ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1482');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SMA2200E1108FSK', 'KIT DE SELLOS ROTARY POWER SMA2200', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1483');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '88609208', 'PISTON PAD PARA MOTOR ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1484');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.24.035', 'VALVULA REGULADORA DE PRESION DE FILTRO COMBUSTIBLE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1492');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.571', 'CABLE DE INSTRUMENTACION M12 4P 90° 5M', 'REF. 653-XS2F-M12PVC4A_5M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1494');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.445', 'FILTRO DE AIRE PRIMARIO PARA MOTOR', 'DONSSON REF. DA2728', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1508');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.446', 'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR', 'DONSSON REF. DA4728', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1509');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.51.027', 'VALVULA DE PYPASS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1511');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.51.025', 'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DEUTSCH', 'HYDRAFORCE REF. SV08-20-0-N-DR24', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1512');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Bomba de inyección de concentrado', 'BOMBA DE INYECCION DE CONCENTRADO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1513');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '88663202', 'BLOQUE DE CILINDRO PARA MOTOR ROTOR BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1514');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3020', 'BOMBA DE TRASLACION BACKHUS A55 1335', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1515');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23959555', 'ALTERNADOR DE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1529');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.573', 'CONECTOR DIRECTO M12 4P (HEMBRA)', 'REF. 7000-12601-0000000', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1530');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.374', 'ACOPLE BOMBA DE TRASLACION PTO', 'MOTOR CUMMINS BACKHUS A55 1335', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1531');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23552770', 'BOMBA DE REFRIGERANTE MOTOR VOLVO', 'SUST. A REF. 3801872 INCL. REF. 21795852', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1532');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '15060', 'TORNILLO HEX 8.8 DIN 933  2.0  14*70', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1533');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2913523', 'PASADOR BOMPER STOCK', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1538');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.068', 'PULSADOR ELEVADOR COMPUERTA BACKHUS', 'Elobau 145000AE01', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1539');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.46.002', 'CONECTOR DE MEDICION', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1540');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.22.003', 'CONECTOR T', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1541');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.052', 'TANQUE DE EXPANSION DE REFRIGERANTE BACKHUS A55', 'BACKHUS A55 1164 - A55 1105 REF. 3886263', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1542');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.015', 'ORUGA DE CAUCHO BACKHUS 16.36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1543');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '415483', 'SELLO RETENEDOR PARA MOTOR ROTOR A30', '(NATIONAL OIL SEALS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1549');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '88663204', 'ACOPLE OLDHAM', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1552');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.51.026', 'ELECTROVALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DEUTSCH', 'REF. SD2E-A3/H2D21M9', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1558');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.470', 'ALTERNADOR DELCOP REMY 24V/70A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1560');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3930236', 'VÁLVULA DE CORTE DE COMBUSTIBLEBACHKUS 17.XX (CUMMINS)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1561');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.11H-1344', 'ACTUADOR SUBIR TAPA TRASERA BACKHUS A5X', 'INCL. REF. 63.25.30P-1549 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1562');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.01.620', 'TORNILLO M14*100', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1564');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.10F-1549', 'ACTUADOR SUBIR ROTOR BACKHUS A5X', 'REF. 63.30.10F-1344 / REF. 63.30.10P-1549-9005', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1566');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.99.027', 'BRIDA PARTIDA MOTOR TRASLACIÓN SERIE A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1569');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.30.500', 'ARANDELA', 'M12', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1571');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.21M-1344', 'BLOQUE DE CONTROL PALA-GUIA BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1572');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.00M-1876', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4 ENSAMBLE', 'BACKHUS 21.55 - AXX (11.05.027 + ACCESORIOS) SUST. A REF. 11.05.00M-E174', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1573');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.03.114', 'TORNILLO M5*70', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1580');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.20.100', 'TUERCA M6  REF.98.20.100', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1581');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.30.100', 'ARANDELA', 'M5', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1582');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.08.022', 'COMPRESOR DE A/C', 'SANDEN', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1583');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1489-9010', 'MOTOR DE ROTOR BACKHUS SMA2200', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1584');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11068328', 'H1T045 POS. D070 BASCULANTE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1588');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11071912', 'H1T045 POS. C025 PLACA VALVULAS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1589');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11071901', 'H1T045 POS. C026 PLACA VALVULAS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1590');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '141631', 'H1T045 POS. C010 GRUPO DE PRESION', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1591');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11147472', 'H1P250 EDC KIT 24V CCO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1592');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11147965', 'H1T04 ENSAMBLE VÁLVULA SCR - PRESION 300 BAR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1593');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.11M-777_16MM', 'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1596');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.11P-E75_P001_16MM', 'HERRAMIENTA PERIFERICA SENCILLA (CORTA) PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1597');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.20M-444_16MM', 'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm)', '5 PERFORACIONES', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1598');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.10M-444_16MM', 'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1600');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.02.11M-E75_16MM', 'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm)', '8 PERFORACIONES', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1602');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.14.714-A019', 'BLOQUE DE CONTROL MOTORES DE TRASLACION DE TAMBOR DE MANGUERA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1604');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.010', 'DISPLAY XL R360 BASIC', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1605');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.03.130', 'SEGURO PARA PLACA DE ASIENTO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1606');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.388', 'TOMA DE FUERZA PARA BOMBA DE TRASLACIÓN BACKHUS A55 1164 INCL. 31.99.389', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1607');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.389', 'SELLO TOMA DE FUERZA A55 - 1164', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1608');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.20.011', 'ACOPLE CENTAFLEX PARA BOMBA ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1616');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.11P-E75_P002_16MM', 'HERRAMIENTA PERIFERICA SENCILLA (LARGA) PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1617');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.01P-E138_16MM DERECHA', 'HERRAMIENTA DOBLADA SENCILLA PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1618');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.01.01P-E138_16MM IZQUIERDA', 'HERRAMIENTA DOBLADA SENCILLA PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1619');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.02.11P-E138_16MM', 'HERRAMIENTA CENTRAL SENCILLA PARA ROTOR (16mm)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1620');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1061327', 'ELECTROVENTILADOR A/C 24V ROTEKO R55.2', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1630');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.571.10M', 'CABLE DE INSTRUMENTACION M12 4P 90° 10M', 'REF. 653-XS2F-M12PVC4A10M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1638');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.12M-1344', 'BOMBA DE RADIADOR BACKHUS A55 1164', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1639');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.11M-1344', 'BOMBA DE SERVICIOS TANDEM BACKHUS A55 (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1640');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.10M-1344', 'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1641');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1370-9005', 'MOTOR DE TRASLACION BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1642');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.99.008', 'S90R250 POS. M9 SERVOVALVULA ELECTRICA PCP MCV116G4201', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1644');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '152363', 'CUERPO DE FIJACION POSITIVO 5/8"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 3020106');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '386060', 'POSICLAMP A TIERRA,3/8" DIAME', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 3020107');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3005121', 'POSIPIN CABLE CALIB 2/0 TMÑ PIN 5/8"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 3020202');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '152439', 'CUERPO FIJACION DE 1/2"', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 3020206');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2822591', 'GUARDA PARA CARDAN', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1664');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2837656', 'BUJE DE LA PLATAFORMA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 6010210');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1953926', 'EYECTOR DE ROCA USADO CAMION', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 6010217');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1037076', 'EJE PARA RUEDA COND DEL RECL DE CARBON', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 7020207');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1119265', 'CABLE ÖLFLEX CLASSIC 110 - 65G1mm2', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 12080617');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.36.500', 'ARANDELA PARA RODILLO BACKHUS', 'ARANDELA DE SEGURIDAD M12', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1964');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.02.712.1', 'TORNILLO PARA SPROCKET DE TRASLACION BACKHUS', 'REF. M16 x 60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2010');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.02.713.1', 'TORNILLO PARA SPROCKET DE TRASLACION BACKHUS 21.55', 'REF. M16 x 60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.028', 'NIPLE DE GRASA SERIE 16 & 17', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1636');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'M4PV34K725AR6BB', 'BOMBA DE TRASLACION TANDEM BACKHUS 16.55', 'REF. 62.01.077', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020178');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.028', 'MOTOR DE VENTILADOR REFRIGERANTE', 'PARKER REF. M5BF 045 WN04 - REF. 62.03.002', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020209');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.159', 'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO BIMETALICO 90°C', 'BACKHUS A30', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020215');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.306', 'SWITCH PEDAL DE FRENO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020218');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.02.708.2', 'TORNILLO DIN 933 M16X40 10.9', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020230');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.03.202', 'TORNILO DIN 912 M6X128.8', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020245');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.011', 'VALVULA DE ALIVIO DE PRESION', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020262');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '519279', 'S90R250 POS. QC04 GRUPO ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020287');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '507346', 'PLACA DE VALVULAS 90P250 (RH) REF. 507346', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1743');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '504557', 'S90R250 POS. H05 BOMBA DE CARGA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 14020290');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.297', 'RELE (MICRO) 10A 24V CON DIODO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-122');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.05.808.1', 'TORNILLO AVELLANADO PARA APOYO DE ROTOR', 'DIN 7991 M20x40 10.9', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2011');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.11.713', 'VALVULA PUERTO 4/3', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-182');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.027', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4', 'BACKHUS 21.55 - AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1694');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.250', 'RELE 24V 70A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-202');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.06.005', 'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS 16.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-203');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.06.025', 'PALANCA ACELERADOR DEL ROTOR BACKHUS AXX', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-247');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.E5.810M-349', 'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS 17.5X', 'REF. 46.E5.810M-1316', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1665');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.01.109', 'VIDRIO FRONTAL PANORAMICO', 'BACKHUS 16.5X - BACKHUS 17.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-252');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.39.052', 'ELEMENTO ELÁSTICO DE ACOPLE CENTAFLEX PARA BOMBA ROTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1987');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23307414', 'SWITCH DE VACÍO DE AIRE', 'REF. 34.99.013', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-306');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23285701', 'SENSOR DE NIVEL DE ACEITE DE MOTOR VOLVO', 'REF. 31.99.020', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 140201-310');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.01M-1491', 'ACTUADOR GIRAR PALA-GUIA A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.04M-E136', 'ACTUADOR GIRAR PALA-GUIA BACKHUS 21.XX', 'INCL. REF. 63.30.40M-E136 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01M-E136', 'ACTUADOR SUBIR PALA-GUIA BACKHUS 21.XX', 'INCL. REF. 63.25.20M-E136 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01M-1491', 'ACTUADOR SUBIR PALA-GUIA BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.51M-E136', 'ACTUADOR SUBIR ROTOR BACKHUS 21.XX', 'CON SENSOR DE POSICIÓN REF. 63/30-400 EBL=690', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.30M-E136', 'ACTUADOR SUBIR TAPA TRASERA BACKHUS 21.XX', 'INCL. REF. 63.25.300 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.30F-1491', 'ACTUADOR SUBIR TAPA TRASERA BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23959557', 'ALTERNADOR DE MOTOR VOLVO (24V 130A)', 'SUST. A REF. 23959555', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23959557 (REMANUFATURADO)', 'ALTERNADOR DE MOTOR VOLVO (24V 130A) - REMANUFACTURADO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.06.016', 'ARANDELA DE COBRE 120 - 160 - 15', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '10P-16IN', 'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23343699', 'BLOQUE CORTO PARA MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.21M-363', 'BLOQUE DE CONTROL PALA-GUIA BACKHUS < 21.XX', 'SUST. A REF. 64.71.02M-715', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1842');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.73.05M-2324', 'BLOQUE DE CONTROL TRABAJO HD (CONECTOR DEUTSCH)', 'CONECTOR DIN: REF. 64.73.20M-410 -- REF. 64.73.20M-548', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2154');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.49.11M-1478-S90R250', 'BLOQUE DE ENFRIAMIENTO DE BOMBA DE ROTOR S90R250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.90.164', 'BLOWER PARA A/C BACKHUS 16.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1382');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.290', 'BOMBA DE REFRIGERANTE MOTOR VOLVO A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.604', 'BOMBA DE COMBUSTIBLE PARA PREFILTRO YANMAR BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.991', 'BOMBA DE TRANSFERENCIA DE COMBUSTIBLE EXTERNA BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1921');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3926776', 'BOMBA DE INYECCION MOTOR CUMMINS 6TA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.062', 'BOMBA DE REFRIGERANTE MOTOR YANMAR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11M-1460', 'BOMBA DE TRASLACION BACKHUS A5X', 'REF. H1T045 CCO (BACKHUS A50 1157 - A55 1105 - A55 1164)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'DIE-W008', 'CABLE =KKM+DIE (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ROT-W025', 'CABLE =KKM+HYT (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'AC-W003', 'CABLE =KKM+KTR (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'VER-W021', 'CABLE =KKM+MOT (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'DIE-W007', 'CABLE =KKM+MRL (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ROT-W009', 'CABLE =KKM+MRR (ADAPTACIÓN INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '408-B001', 'CABLEADO ADAPTACIÓN SENSOR DE PRESION', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'DIE-W003-256260262', 'CABLEADO MÓDULO DE MOTOR VOLVO (INCUBADORA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.06M-E161', 'CADENA D2 DE 39 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS', 'BACKHUS 21.55 1000 - A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.05M-E161', 'CADENA D2 DE 39 ESLABONES COMPLETA CON ZAPATAS DE CAUCHO PARA VOLTEADORA BACKHUS', 'BACKHUS 21.55 1000 - A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'WNEZ53 con zapatas reforzadas', 'CADENA WNEZ53 36SEC CON ZAPATAS 400MM (INCL. PLATINA METÁLICA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'WNEZ53 con zapatas sencillas', 'CADENA WNEZ53 36SEC CON ZAPATAS 400MM (SENCILLA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296405', 'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296416', 'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO (COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.070', 'BOMBA DE REFRIGERANTE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1649');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-370-9005', 'MOTOR DE TRASLACION BACKHUS 21.55 1000', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1854');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.820', 'BOMBA DE COMBUSTIBLE VOLVO', 'VOLVO D7E 290 (Y EQUIVALENTES, VERIFICAR CON VIN)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.023', 'MOTOR DE VENTILADOR BACKHUS A.5X (SIN ACOPLE)', 'BACKHUS A55 1105 / A55 1164 REF. 62.03.025', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Diferencial', 'DIFERENCIAL', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.027', 'SPROCKET DE TRASLACION B1 BACKHUS', 'Z=15 -- BACKHUS 14.28 - BACKHUS 15.3X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.028', 'SPROCKET DE TRASLACION B2 BACKHUS', 'Z=18 -- BACKHUS HD 90 - BACKHUS HD 110 (ORUGA METALICA)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.030', 'SPROCKET DE TRASLACION B3 BACKHUS 16.30', 'Z=21 -- BACKHUS 16.30 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.70P-E182', 'SPROCKET DE TRASLACION D2 BACKHUS 21.55 1000', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.047', 'BOMBA DE SERVICIOS TANDEM BACKHUS AXX', 'REF. PNR 32+16 D SC 25 G 1250 RAD', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.048', 'BOMBA DE RADIADOR BACKHUS AXX', 'REF. SNP 3/44 D SC 07 1050 RAD', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.025', 'MOTOR DE VENTILADOR BACKHUS A.5X (CON ACOPLE)', 'BACKHUS A55 1105 / A55 1164', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.110', 'MODULO I/O PARA DISTRIBUCION DE SEÑALES BECKHOFF', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.138', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A38', '(TECHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'KPakP30lP7xcSR28wQuYv5', 'TERMOSTATO PARA MOTOR ISD SS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 5');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.002', 'MOTOR DE VENTILADOR REFRIGERANTE BACKHUS 16.5X & 17.5X', 'PARKER REF. M5BF 045 WN04', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.016', 'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO RANGO AMPLIO', 'BACKHUS AXX - 21.XX - 16.5X - 17.5X - B55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Baterías', 'BATERIAS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Extractor', 'EXTRACTOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.077', 'BOMBA DE TRASLACION TANDEM BACKHUS 16.55 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Combustible', 'COMBUSTIBLE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Remolcadores', 'REMOLCADORES', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Rodillos', 'RODILLOS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Llantas', 'LLANTAS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.019', 'RADIADOR DE REFRIGERANTE BACKHUS B55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.016', 'RADIADOR DE REFRIGERANTE BACKHUS A5X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.023', 'RADIADOR DE REFRIGERANTE BACKHUS A5X - PAQUETE VOLVO', 'VOLVO D8M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1549-9010', 'MOTOR DE ROTOR BACKHUS A55 1335', 'PARKER REF. V14-160-RRE-THA-100-N000-D-0', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296416A', 'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296416B', 'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296416D', 'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'WNEZ53_SOLO_CADENA', 'CADENA WNEZ53 36SEC SIN ZAPATAS', 'REQUIERE ZAPATAS APARTE', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1870-9010', 'MOTOR DE ROTOR BACKHUS B55', 'REF. V14-160-RRS-THA-100-N000-D-0', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.142', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-400', 'ZAPATA DE 400MM SIN REFUERZO PARA CADENA BACKHUS', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-E161', 'ZAPATA DE 400MM REFORZADA PARA CADENA BACKHUS', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-400', 'PLATINA DE REFUERZO PARA ZAPATA DE 400MM', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.049', 'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,75', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1876-9010', 'MOTOR DE ROTOR BACKHUS 21.55 (REMAN)', 'PARKER REF. V14-160-RRE-THA-100-N000-D-0', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ZRXFL-2004-07', 'ORUGA DE CAUCHO PARA VOLTEADORA BACKHUS A.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ZRXFL-2612-05', 'ORUGA DE CAUCHO BACKHUS 17.55 / 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.049', 'BOMBA DE SERVICIOS TANDEM B55 (VOLVO D7E)', 'REF. PNR 38+19 D SC 37 G - REF. 62.02.021', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.050', 'BOMBA DE RADIADOR B55 (VOLVO D7E)', 'REF. SNP 3/38 D SC07 - REF. 62.02.020', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1870-9010', 'MOTOR DE ROTOR BACKHUS B55', 'PARKER CALZONI REF. MR2200(SMA2200)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.012', 'RADIADOR DE REFRIGERANTE BACKHUS 16.5X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.025', 'RADIADOR DE REFRIGERANTE BACKHUS 17.55 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1545-3020', 'BOMBA DE TRASLACION BACKHUS A55 (INCL. PTO)', 'REF. M4PV 34-34 (BOMBA SOLO: 62.01.11M-1460)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.027', 'RADIADOR DE REFRIGERANTE BACKHUS B55 (VOLVO D7E) (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-D2', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 21.55 1000', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ZRXFL-2612-07', 'ORUGA DE CAUCHO BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '72.90.049', 'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.014', 'RADIADOR DE REFRIGERANTE BACKHUS 17.50 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.069', 'TANQUE DE EXPANSION DE REFRIGERANTE A5X VOLVO D8M', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.51.11M-370', 'MOTOR DE TRASLACION BACKHUS 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1876-9005', 'MOTOR DE ROTOR BACKHUS 21.55', 'PARKER REF. V14-160-RRE-THA-100-N000-D-0', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.051', 'BOMBA DE SERVICIOS BACKHUS 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.021', 'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS 15.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.030', 'RADIADOR DE REFRIGERANTE BACKHUS HD 110-16S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ZRXFL-2004-06', 'ORUGA DE CAUCHO BACKHUS 16.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'ZRXFL-2004-05', 'ORUGA DE CAUCHO BACKHUS 17.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.047', 'CADENA D2 DE 39 ESLABONES PARA VOLTEADORA BACKHUS', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3010', 'BOMBA DE TRASLACION BACKHUS 21.55', 'PARKER M4PV 34-34 W.CASE-DRAIN-PORT', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.11M-E161', 'BOMBA DE SERVICIOS TANDEM BACKHUS 21.55 1000', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.12M-E161', 'BOMBA DE RADIADOR BACKHUS 21.55 1000', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.139', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A45', 'INCLUYE DISPLAY', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.140', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A48', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.145', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.031', 'RADIADOR DE REFRIGERANTE BACKHUS A60 (PAQ. COMPLETO)', 'VOLVO D7E', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.032', 'RADIADOR DE REFRIGERANTE BACKHUS A45 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.033', 'RADIADOR DE REFRIGERANTE BACKHUS A48 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.028', 'RADIADOR DE REFRIGERANTE BACKHUS 21.55-1000 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.029', 'RADIADOR DE REFRIGERANTE BACKHUS HD 90-15S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.034', 'RADIADOR DE REFRIGERANTE BACKHUS ECOFEB 36 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.10S-1210-400', 'ZAPATA DE 400MM REFORZADA PARA CADENA BACKHUS 21.55-1000', 'SUST. 11.01.20P-E161', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.035', 'RADIADOR DE REFRIGERANTE BACKHUS HD 90-20S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.036', 'RADIADOR DE REFRIGERANTE BACKHUS HD 90-20M (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-E136-9010', 'MOTOR DE ROTOR BACKHUS 21.55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.047-D2', 'TUERCA PARA ZAPATA M14*1,5', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.045-D2', 'TORNILLO PARA ZAPATA M14 * 44MM - PASO 1,5', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.11M-370', 'BOMBA DE SERVICIOS TANDEM BACKHUS 17.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.040', 'CADENA B1 DE 25 ESLABONES PARA VOLTEADORA BACKHUS', 'BACKHUS 14.28 - BACKHUS 15.30 - ECOFEB 36', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-B2', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS HD (METALICA)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.030', 'MOTOR DE VENTILADOR BACKHUS 16.5X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.031', 'MOTOR DE VENTILADOR BACKHUS 17.5X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.032', 'MOTOR DE VENTILADOR BACKHUS B55 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.033', 'MOTOR DE VENTILADOR BACKHUS A.5X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.034', 'MOTOR DE VENTILADOR BACKHUS 21.55 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.035', 'MOTOR DE VENTILADOR BACKHUS 21.55 1000 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.036', 'MOTOR DE VENTILADOR BACKHUS A60 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.037', 'MOTOR DE VENTILADOR BACKHUS A45 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.038', 'MOTOR DE VENTILADOR BACKHUS A48 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.039', 'MOTOR DE VENTILADOR BACKHUS ECOFEB 36 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.040', 'MOTOR DE VENTILADOR BACKHUS HD 90-15S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.041', 'MOTOR DE VENTILADOR BACKHUS HD 90-20S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.042', 'MOTOR DE VENTILADOR BACKHUS HD 90-20M (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.043', 'MOTOR DE VENTILADOR BACKHUS HD 110-16S (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.044', 'MOTOR DE VENTILADOR BACKHUS 16.30 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.045', 'MOTOR DE VENTILADOR BACKHUS 15.30 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.046', 'MOTOR DE VENTILADOR BACKHUS 14.28 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.047', 'MOTOR DE VENTILADOR BACKHUS A30 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.025', 'SPROCKET DE TRASLACION D2 BACKHUS 21.55', 'Z=18 -- (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-E161-3010', 'BOMBA DE TRASLACION BACKHUS 21.55 1000', 'PARKER M4PV 34-34 W.CASE-DRAIN-PORT', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1491-3010', 'BOMBA DE TRASLACION BACKHUS A60', 'PARKER M4PV 34-34 W.CASE-DRAIN-PORT', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-250-B2', 'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS HD (METALICA)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-E136-B2', 'ZAPATA DE 250MM REFORZADA PARA CADENA BACKHUS HD (METALICA)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-B2', 'PLATINA DE REFUERZO PARA ZAPATA DE 250MM HD (METALICA)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-B2', 'PASADOR PIN MASTER PARA CADENA B2', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-B2', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B2 (MM)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.057-B2', 'TUERCA PARA ZAPATA M12 (B2)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.058-B2', 'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0 (B2)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-B3', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 16.30 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-B3', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B3 (MM)', 'BACKHUS 16.30', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.027-B1', 'SPROCKET DE TRASLACION B1 BACKHUS', 'Z=15 -- BACKHUS 15.50 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.067', 'TORNILLO PARA ZAPATA 5/8" * 44 MM', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.068', 'TUERCA PARA ZAPATA 5/8"', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1491-9010', 'MOTOR DE ROTOR BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-E161-9010', 'MOTOR DE ROTOR BACKHUS 21.55-1000', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-E182-9010', 'MOTOR DE ROTOR BACKHUS A45 / A48', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.045', 'CADENA B2 DE 36 ESLABONES PARA VOLTEADORA BACKHUS HD (METALICA)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.046', 'CADENA D1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS 21.55 (CAUCHO)', 'BACKHUS 21.55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.70P-E136-B2', 'SPROCKET DE TRASLACION B2 BACKHUS HD', 'Z=18 -- BACKHUS HD 90 - HD 110 (ORUGA METÁLICA)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.70P-E136-D1', 'SPROCKET DE TRASLACION D1 BACKHUS 21.55', 'BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.048', 'MOTOR DE VENTILADOR BACKHUS 15.50 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.050', 'MOTOR DE VENTILADOR BACKHUS A30 / ECOFEB (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-B1', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 1X.XX (CAUCHO)', 'BACKHUS 14.28 / 15.30 / 15.50', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-D1', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS D1 (MM)', 'BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.045-D1', 'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0 (D1)', 'BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.047-D1', 'TUERCA PARA ZAPATA M12 (D1)', 'BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-D1', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 21.55 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.025-D1', 'SPROCKET DE TRASLACION D1 BACKHUS 21.55', 'Z=18 -- BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-D1', 'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS 21.55 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-E136-D1', 'ZAPATA DE 250MM REFORZADA PARA CADENA BACKHUS 21.55 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-D1', 'PLATINA DE REFUERZO PARA ZAPATA DE 250MM 21.55 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-D1', 'PASADOR PIN MASTER PARA CADENA D1', 'BACKHUS 21.55 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.067-B2', 'TORNILLO PARA ZAPATA 5/8" * 44 MM (B2)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.068-B2', 'TUERCA PARA ZAPATA 5/8" (B2)', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-D2', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS D2 (MM)', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-D2', 'PASADOR PIN MASTER PARA CADENA D2', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-D2', 'ZAPATA DE 400MM SIN REFUERZO PARA CADENA BACKHUS 21.55-1000', 'SUST. 11.01.030-400', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-E161-D2', 'ZAPATA DE 400MM REFORZADA PARA CADENA BACKHUS 21.55-1000', 'SUST. 11.01.20P-E161', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-D2', 'PLATINA DE REFUERZO PARA ZAPATA DE 400MM 21.55-1000', 'SUST. 11.01.033-400', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.047-D2-1', 'TUERCA PARA ZAPATA M14*1,5 (D2)', 'BACKHUS 21.55 1000  - BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-D2-1', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 21.55-1000', 'SUST. 11.05.025-D2', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.70P-E182-D2', 'SPROCKET DE TRASLACION D2 BACKHUS 21.55-1000', 'SUST. 11.03.70P-E182', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-250-D2', 'ZAPATA DE 250MM PARA CADENA BACKHUS 21.55 1000 (ORUGA CAUCHO)', 'CON TOPE', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-250-D2', 'PLATINA DE REFUERZO PARA ZAPATA DE 250MM 21.55-1000 (CAUCHO)', 'CON TOPE', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'FORUS SE 250', 'FORUS SE 250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SEM 656D', 'SEM 656D', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Repuestos FORUS', 'REPUESTOS FORUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'Repuestos SEM', 'REPUESTOS SEM', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.030', 'ORUGA DE CAUCHO BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.112', 'BOMBA DE TRASLACION BACKHUS 16.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1468-9010', 'MOTOR DE ROTOR BACKHUS A30 (CALZONI MR1500)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-A', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS A.3X (CAUCHO)', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-A', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS A (MM)', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.030-A', 'SPROCKET DE TRASLACION A BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-A', 'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.20P-A', 'ZAPATA DE 250MM REFORZADA PARA CADENA BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.033-A', 'PLATINA DE REFUERZO PARA ZAPATA DE 250MM A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.057-A', 'TUERCA PARA ZAPATA M12 (A)', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.058-A', 'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0 (A)', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-A', 'PASADOR PIN MASTER PARA CADENA A', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.048', 'CADENA A DE 25 ESLABONES PARA VOLTEADORA BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.050', 'CADENA A DE 25 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-E182-9010', 'MOTOR DE ROTOR BACKHUS A45 / A48 (CALZONI MR1500)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1491-9010', 'MOTOR DE ROTOR BACKHUS A60 (CALZONI MR1500)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.065', 'MOTOR DE VENTILADOR BACKHUS A.3X (SIN ACOPLE)', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.030-EC', 'ORUGA DE CAUCHO BACKHUS ECOFEB 36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.049', 'CADENA A DE 25 ESLABONES COMPLETA CON ZAPATAS SENCILLAS PARA VOLTEADORA BACKHUS A.3X & A.4X', 'BACKHUS A30 / A38 / A40 / A45 / A48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.067-A', 'TORNILLO PARA ZAPATA M14 * 44MM - PASO 1,5 (A)', 'BACKHUS A30 / A38 / A40 / A45 / A48 (REEMPLAZA TORNILLO DE PASO 1,0)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.068-A', 'TUERCA PARA ZAPATA M14*1,5 (A)', 'BACKHUS A30 / A38 / A40 / A45 / A48 (REEMPLAZA TUERCA DE PASO 1,0)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-E182-9010-N', 'MOTOR DE ROTOR BACKHUS A45 / A48 (NUEVO CONECTOR)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-E182-9010-N', 'MOTOR DE ROTOR BACKHUS A45 / A48 (CALZONI MR1500) (NUEVO CONECTOR)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.030-EC-R', 'ORUGA DE CAUCHO BACKHUS ECOFEB 36 (CON REFUERZO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.144', 'UNIDAD DE CONTROL INTERNA DE CABINA BACKHUS A40', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.10.037', 'RADIADOR DE REFRIGERANTE BACKHUS A40 (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.049', 'MOTOR DE VENTILADOR BACKHUS A.3X (PAQ. COMPLETO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1468-9010-A40', 'MOTOR DE ROTOR BACKHUS A40 (CALZONI MR1500)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.030-EC', 'SPROCKET DE TRASLACION BACKHUS ECOFEB 36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-E182-3010', 'BOMBA DE TRASLACION BACKHUS A45 / A48', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1491-3010-R', 'BOMBA DE TRASLACION BACKHUS A60 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3020-R', 'BOMBA DE TRASLACION BACKHUS A55 1335 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1468-9010-A40-R', 'MOTOR DE ROTOR BACKHUS A40 (CALZONI MR1500) (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1491-9010-R', 'MOTOR DE ROTOR BACKHUS A60 (CALZONI MR1500) (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-E182-9010-R', 'MOTOR DE ROTOR BACKHUS A45 / A48 (CALZONI MR1500) (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-370-9005-R', 'MOTOR DE TRASLACION BACKHUS 21.55 1000 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1370-9005-R', 'MOTOR DE TRASLACION BACKHUS 17.5X (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1876-9005-R', 'MOTOR DE ROTOR BACKHUS 21.55 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1876-9010-R', 'MOTOR DE ROTOR BACKHUS 21.55 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-EC', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS ECOFEB 36 (CAUCHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-EC', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS EC (MM)', 'BACKHUS ECOFEB 36', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.030-EC', 'ZAPATA SENCILLA PARA CADENA BACKHUS ECOFEB 36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-EC', 'PASADOR PIN MASTER PARA CADENA EC', 'BACKHUS ECOFEB 36', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.060', 'MOTOR DE VENTILADOR BACKHUS A.3X (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.023-R', 'MOTOR DE VENTILADOR BACKHUS A.5X (SIN ACOPLE) (REMAN)', 'BACKHUS A55 1105 / A55 1164 REF. 62.03.025', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.03.002-R', 'MOTOR DE VENTILADOR BACKHUS 16.5X & 17.5X (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.051', 'CADENA EC DE 25 ESLABONES PARA VOLTEADORA BACKHUS ECOFEB 36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.052', 'CADENA EC DE 25 ESLABONES COMPLETA CON ZAPATAS SENCILLAS PARA VOLTEADORA BACKHUS ECOFEB 36', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.053', 'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS 15.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.054', 'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS 15.50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.040-R', 'CADENA B1 DE 25 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS 1X.XX', 'BACKHUS 14.28 - 15.30 - ECOFEB 36', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.027-B1-1', 'SPROCKET DE TRASLACION B1 BACKHUS 15.50', 'Z=15 -- BACKHUS 15.50 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.90.004-B1', 'PASADOR PIN MASTER PARA CADENA B1', 'BACKHUS 15.50 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.004.MM-B1', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1-15.50 (MM)', 'BACKHUS 15.50 (ORUGA DE CAUCHO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-E182-3010-R', 'BOMBA DE TRASLACION BACKHUS A45 / A48 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3010-R', 'BOMBA DE TRASLACION BACKHUS 21.55 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.025-B1-R', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS 15.50 (CAUCHO)', 'INCLUYE PLACA, EJE, BUJE Y RESORTE', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.112-R', 'BOMBA DE TRASLACION BACKHUS 16.30 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.077-R', 'BOMBA DE TRASLACION TANDEM BACKHUS 16.55 (REMAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11M-1460-R', 'BOMBA DE TRASLACION BACKHUS A5X (REMAN)', 'H1T045 CCO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3020-RP', 'BOMBA DE TRASLACION BACKHUS A55 1335 (REPARADA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1876-3010-RP', 'BOMBA DE TRASLACION BACKHUS 21.55 (REPARADA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-1491-3010-RP', 'BOMBA DE TRASLACION BACKHUS A60 (REPARADA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-E161-3010-RP', 'BOMBA DE TRASLACION BACKHUS 21.55 1000 (REPARADA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-1370-9005-RP', 'MOTOR DE TRASLACION BACKHUS 17.5X (REPARADO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.11P-370-9005-RP', 'MOTOR DE TRASLACION BACKHUS 21.55 (REPARADO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.055', 'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS DE CAUCHO PARA VOLTEADORA BACKHUS', 'BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-E182-3010-RP', 'BOMBA DE TRASLACION BACKHUS A45 / A48 (REPARADA)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.131', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38', 'REF. FS1098', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1377');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.10.029', 'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A38', 'DONALDSON REF. X770689 INCL. REF. P785589/P785389', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'J731808', 'EMPAQUE DE TAPA VÁLVULA PARA MOTOR CUMMINS L9-340', 'REF. 3959798', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1804');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'D1193-91-T.IV (5 galUS)', 'AGUA DESMINERALIZADA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1811');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22567305', 'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1805');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '65.64.140', 'MANGUERA DE ALIMENTACIÓN DE BLOQUE DE SERVICIOS BACKHUS B55', 'REF. PHD 213 x 3350 AOL AOL16', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1853');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.52M-E136', 'ACTUADOR SUBIR ROTOR BACKHUS 21.XX', 'REF. 63/30-400 EBL=690', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'X006247', 'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS 16.30', 'REF. RS3988/RS3703', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.10.029.S', 'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38', 'DONALDSON REF. P785389', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1935');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.905', 'TAPA ROJA PARA UNIDAD DE FILTRACIÓN DE ACEITE HIDRÁULICO ARGO E 158-168', 'BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.926', 'TAPA ROJA PARA UNIDAD DE FILTRACIÓN DE ACEITE HIDRÁULICO ARGO ES 074-6110', 'BACKHUS HD 90 - HD 110', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1859');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.01.133', 'ORING DE VITON PARA FILTRO ARGO V5.1240', 'REF. 151.76*5.33 (ARGO E 328-156)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.31.01M-631', 'ACTUADOR SUBIR ROTOR BACKHUS B55', 'BACHKUS 17.5X INCL. REF. 63.31.60S-286 (SÓLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1850');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.13M-1876', 'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.06.016', 'FILTRO DE ACEITE DE MOTOR VOLVO BACKHUS A75', 'REF. 23075366', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.06.017', 'FILTRO DE ACEITE DE MOTOR VOLVO BACKHUS A75', 'REF. 23075367', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.777', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO BACKHUS A75', 'REF. 20998367', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.776', 'FILTRO DE COMBUSTIBLE VOLVO BACKHUS A75', 'REF. 22480372', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.11.031', 'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A75', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.11.030', 'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A75', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.06.022', 'CORREA DE COMPRESOR A/C BACKHUS A75 (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.06.024', 'CORREA DE BOMBA DE AGUA BACKHUS A75 (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.866', 'CONECTOR PASA MURO RADSOK 8MM - SUMINISTRO 24V BACKHUS A5X', 'REF. C360 10D001 001 3', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1854');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.869.1', 'ALOJAMIENTO PARA CONTACTO RADSOK - BACKHUS A5X', 'REF. C38010E0042412L', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1857');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.868.1', 'CUBIERTA PARA CONTACTO RADSOK - BACKHUS A5X', 'REF. C380 G09 241 E3L', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1856');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.867.1', 'CONTACTO SOCKET RADSOK 8MM - BACKHUS A5X', 'REF. N02 080 7102 002 SUST. A REF. N02 080 6121 002L', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1855');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.05M-2324', 'BLOQUE DE REGULACIÓN DE PRESIÓN PARA BOMBA DE CARGA (INCL. VÁLVULA Y CONEXIONES) BACKHUS HD', 'HD 90 20 S INCL. REF. 64.52.028', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1851');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.20.003', 'RADIADOR DE AIRE (INTERCOOLER)', 'BACKHUS 17.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1940');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.90.081', 'TAPON PARA BLOQUE DE CONTROL PALA-GUIA BACKHUS HD', 'PARA BLOQUE DE CONTROL PALA-GUIA REF. 64.71.21M-363 & REF. 64.71.21M-1344', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1844');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.90.089', 'TAPON PARA BLOQUE DE CONTROL PALA-GUIA BACKHUS HD', 'PARA BLOQUE DE CONTROL PALA-GUIA REF. 64.71.21M-363 & REF. 64.71.21M-1344', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1843');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01M-E88', 'ACTUADOR SUBIR PALA-GUIA BACKHUS 17.5X', 'INCL. 63.25.25F-E49 (SOLO ACTUADOR) - BACKHUS B55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2040');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01M-718', 'ACTUADOR SUBIR TAPA TRASERA BACKHUS 17.5X', 'INCL. 63.25.25M-718 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1012');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.01H-1327', 'ACTUADOR SUBIR PALA-GUIA BACKHUS B55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.30.01M-E71', 'ACTUADOR GIRAR PALA-GUIA BACKHUS 17.5X', 'INCL. REF. 63.30.450M-000 (SOLO ACTUADOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.03.018', 'BLOWER PARA A/C BACKHUS A60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.56.05P-1176', 'BLOQUE DE REGULACIÓN DE FLUJO PARA VENTILADOR HIDRÁULICO BACKHUS HD', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1865');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.40.11P-723', 'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.36', 'i=44.3 + MORV15-7 REF. PGRF 302 K', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.05.034', 'RADIADOR DE AIRE (INTERCOOLER)', 'BACKHUS A5X (CUMMINS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.40.10M-2015-9005', 'MOTO-REDUCTOR DE TRASLACION BACKHUS A38', 'BACKHUS A38 1634', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.071', 'PUERTA DE CABINA BACKHUS B55', 'INCL. MARCO, VIDRIO + MANIJA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.99.054', 'PUERTO DE DRENAJE DE FLUIDOS', 'FITTING HEMBRA M26 CON CADENA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1869');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.99.072', 'MANGUERA DE DRENAJE DE FLUIDOS', 'FITTING M26', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1870');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.097', 'SIMBOLO GIRAR PALA-GUIA IZQUIERDA', 'PARA REF. 46.01.001', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1886');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.098', 'SIMBOLO GIRAR PALA-GUIA DRECHA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1888');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.103', 'SIMBOLO SUBIR PALA-GUIA', 'PARA REF. 46.01.005', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1887');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.002', 'RECEPTACULO DE 8 PINES', 'PARA PULSADOR HELLA 4 570', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1885');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.07.215', 'PIN HEMBRA PARA RECEPTACULO DE 8 PINES', 'REF. 63x08 15 PARA REF. 46.08.002', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1882');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22899626', 'SENSOR DE PRESIÓN DE ACEITE (VOLVO)', 'INCL. 3 x 21638766 & 949656', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1890');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '840990', 'ALTERNADOR DE MOTOR CUMMINS 24 VOLT', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'TORI-ISC4', 'SWITCH DE ENCENDIDO BACKHUS 1755_TORIKA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1895');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.30.17P-E81-9010', 'RETENEDOR TIPO BRDA INTERNO DEL MOTOR 16.30', 'BACKHUS 16.30', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1503ES', 'SOLENOIDE WOODWARD', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1355');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'BMBA1630', 'BOMBA DE INYECCIÓN COMBUSTIBLE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1024');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '410-52085', 'MOTOR DE ARRANQUE 24V 1OD 7.5KW CUMMINS', 'CUMMINS QSC8.6', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1896');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3436672', 'EYECTOR DE ROCA PARA USO EN TANQUEROS 777CDF', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1915');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.05.026', 'RADIADOR DUAL DE REFRIGERANTE INCL. INTERCOOLER', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '602047', 'REFRIGERANTE MOBIL COOLANT (20L/5GAL)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2012');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.35.199M-2015', 'TAPON PARA REDUCTOR DE TRASLACIÓN', 'BACKHUS A38', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1938');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.130', 'SENSOR DE NIVEL DE COMBUSTIBLE BACKHUS 21.43', 'REF. MOTOSONIC 810 INCL. REF. 46.03.034 (SENSOR ULTRASÓNICO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '72.05.029', 'RADIADOR DE ACEITE HIDRÁULICO', 'BACKHUS 17.55', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.06.942', 'CONECTOR DIVISOR M12 4P (MACHO) - 2 X M12 4P (HEMBRA)', 'REF. S15YA4-M124-M124-0.2M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.054', 'BOMBA DE RADIADOR BACKHUS SERIE 17', 'REF. SNP 3/22 D SC07', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.43.10S-E183', 'ROTOR BACKHUS 21.43 (ACERO AL CARBONO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.01.067', 'ACTUADOR A GAS BACKHUS', 'PARA ESCALERA DE ACCESO BACKHUS A55 1164 REF. 0500N 083 925', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.01.041', 'ACTUADOR A GAS BACKHUS', 'PARA ESCALERA DE ACCESO BACKHUS A55 1673 REF. 0600 N 083 771', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.02P-E136-ARO', 'ARO DENTADO PARA SPROCKET DE TRASLACION B1 BACKHUS', 'Z=21', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1518');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.12.213', 'CONTROLADOR DE MARCHA BACKHUS 17.XX', 'REF. VÖLKEL PK HCX 13 M', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6218-2RSR-C3', 'RODAMIENTO RIGIDO DE BOLAS 1 HILERA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6020-2RSR', 'RODAMIENTO RIGIDO DE BOLAS 1 HILERA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3781591', 'KIT TURBOCARGADOR CUMMINS L9', 'REF. CO-COM-EXT', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.08.064', 'COMPRESOR DE A/C BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.05M-643.43', 'CADENA B1 DE 43 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS', 'BACKHUS 21.43 969', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.99.021', 'CONECTOR SIN 06B', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '67.50.021', 'ABRAZADERA ASK 50-70', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '65.90.060', 'ESPIRAL EN ACERO SSR 68-3', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'A8800-770/70010205 GRASA', 'CADENA D5C LUBRICADA CON GRASA 48SC', 'CR6934/48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'A8800-770/70010205 ACEITE', 'CADENA D5C LUBRICADA CON ACEITE HD48S', 'CR5552/48', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.01.122', 'VIDRIO PANORAMICO BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.30P-E136', 'BOMBA DE TRASLACIÓN BACKHUS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '00464-022-F001', 'SUJETADOR TIPO H PARA CILINDRO DE EMPUJE', 'HERRAMIENTAS ESPECIALES TALADROS PV271D', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21880678', 'SENSOR DE PRESIÓN DE COMBUSTIBLE EN RIEL (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1954');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.05.033', 'RADIADOR DE REFRIGERANTE', 'BACKHUS A5X (CUMMINS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.170', 'KIT SENSOR DE TEMPERATURA A/C CLAAS', 'CONTIENE TRES (3) SENSORES', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.05.031', 'RADIADOR DE AIRE (INTERCOOLER)', 'BACKHUS A55 1164 (VOLVO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.02.710.1', 'TORNILLO HEXAGONAL  M16X50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.75P-671', 'BOMBA DE ROTOR BACKHUS S90R180', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.217', 'SOLENOIDE PROPORCIONAL, 24V INCL. VALVULA - M4PV', 'TRASLACIÓN BACKHUS A55 (CUMMINS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.02.042', 'BOMBA DE SERVICIOS TANDEM BACKHUS 17.5X', 'REF. PNR 33+14 D SC 37 G', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.03.610.2', 'TORNILLO PARA BRIDAS DE BLOQUE DE ROTOR', 'REF. DIN912 (BCC) M14 X 50 - 2 -- (MANIFOLD ROTOR)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.91.042-17.50-INC', 'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 (MOD.)', 'SELLO DOBLE LABIO 175 x 200 x 15 (WDR BABSL)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1956');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.06.034', 'FILTRO DE AIRE DE CABINA BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1958');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.218', 'VÁLVULA CCO PARA BOMBA DE TRASLACIÓN M4PV', 'SUST. A. REF. 62.90.245 - BACKHUS A55 1488 (CUMMINS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.147', 'VÁLVULA CCO PARA BOMBA DE TRASLACIÓN H1T045', 'SVC KIT - COIL', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1959');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.096', 'SENSOR DE TEMPERATURA DE REFRIGERANTE PARA MOTOR CUMMINS', 'CON O''RING REF. 31.99.114 (CUMMINS REF. 4954905) BACKHUS A5X - CUMMINS ISF3.8', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1966');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1-1418390-1', 'CONECTOR DE SENSOR DE PRESIÓN DE COMBUSTIBLE EN RIEL REF. 21880678', 'PINES REF. 1-968849-3 x 4 -- CUBIERTA REF. 1534791-1 x 1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1-1418883-1', 'CONECTOR CONTROLADOR VOLVO BK COMPLETO (INCL. PINES)', 'PINES REF. 1241375-1 x 56 -- PINES REF. 1-968851-3 x 6 -- CUBIERTA REF. 141882-1 x 1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2-1418883-1', 'CONECTOR CONTROLADOR VOLVO GY COMPLETO (INCL. PINES)', 'PINES REF. 1241375-1 x 56 -- PINES REF. 1-968851-3 x 6 -- CUBIERTA REF. 141882-1 x 1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '12345', 'MANGUERA FLEXIBLE DE DESCARGA DE TURBO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'VN0X-016-0002-X', 'PINES PARA CONECTOR HEAVY MATE (MACHO Y HEMBRA)', 'REF. VN01 016 0002 1 -- REF. VN02-016-0002-2', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1962');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.50.12S-E183', 'ROTOR BACKHUS XX.50 (INOX)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.99.048', 'ESPEJO DERECHO BACKHUS A50', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.E5.102M-286', 'POTENCIOMETRO PARA CONTROL DE VELOCIDADES DE ROTOR BACKHUS 17.5X', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.22.500', 'TUERCA CIEGA PARA RODILLO BACKHUS', 'M12', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1965');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '81.23.16F-2324', 'RODILLO PARA MANGUERA DE HD', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1972');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '97.03.956.2', 'TORNILLO PARA MOTOR DE ROTOR', 'DIN912 (BCC) M24 x 280 - 12.9', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1253');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.33.900', 'ARANDELA PARA MOTOR DE ROTOR', 'M24', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.91.040', 'SELLOS PARA MANGUERA DE BOMBA DE ROTOR', 'SF ORING 40 PU - POLIURETANO 93 SHORE A PARA FLANGE 1-1/2"', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.03.143', 'PASADOR DE BLOQUEO PRINCIPAL PARA ESCALERA DE ACCESO BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2149');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.03.142', 'PASADOR DE BLOQUEO SECUNDARIO PARA ESCALERA DE ACCESO BACKHUS A55', 'M16 x 1.5', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2150');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.45.211', 'TARJETA DE CONTROLADOR CENTRAL', 'BACKHUS SERIE A', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1971');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.05.041-1344', 'BOTONERA DE 6 SELECTORES BACKHUS A', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.20M-2015-9005', 'ACTUADOR SUBIR TAPA TRASERA BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.10H-2015', 'ACTUADOR SUBIR ROTOR BACKHUS A38', 'INCL. REF 66.07.025 ACCESORIO ROSCADO RECTO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.22.02M-2015-9005', 'APOYO DE ROTOR BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.25H-2015', 'ACTUADOR SUBIR PALA-GUIA BACKHUS A38', 'INCL. REF 66.07.025 ACCESORIO ROSCADO RECTO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.26H-2015', 'ACTUADOR GIRO PALA-GUIA BACKHUS A38', 'INCL. REF 66.07.021 ACCESORIO ROSCADO XVR NW 06 H', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.21M-2015', 'BLOQUE DE CONTROL DE PALA-GUIA BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '91.02.04H-1495', 'RODILLOS PALA-GUIA BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.912', 'TAPA FILTRO TANQUE HIDRAULICO BACKHUS 17,55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1386');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.049', 'ALTERNADOR DE MOTOR YANMAR (12 V 80 A)', 'REF. 12998-77200 -- YANMAR 4TNV88', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1973');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22208989', 'VALVULA DE CONTROL DE COMBUSTIBLE VOLVO', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22251134', 'BOMBA DE COMBUSTIBLE VOLVO PENTA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22236215', 'INYECTOR DE MOTOR VOLVO PENTA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '218327XX', 'TUBERIA DE SISTEMA DE INYECCIÓN VOLVO PENTA', 'REF. 21832751 + REF. 21832753 + REF. 21832757 + REF. 21832762 + REF. 21832764 + REF. 21832766', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22187869', 'ARNÉS ELÉCTRICO DE INYECTORES PARA MOTOR VOLVO PENTA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.52.022', 'VALVULA MULTIFUNCIONAL BOMBA S90R250', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '25.11.01M-1210', 'PALA-GUÍA TIPO SERIE B (LADO DERECHO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2085');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.181', 'VÁLVULA CCO PARA BOMBA DE ROTOR H1PXXX', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1989');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'X770629', 'KIT DE FILTRO DE AIRE PARA MOTOR', 'DONALDSON REF. P777868/P777869', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1975');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.445.P', 'FILTRO DE AIRE PRIMARIO EXTERNO PARA MOTOR', 'DONALDSON REF. P777868', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1978');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.446.P', 'FILTRO DE AIRE DE SEGURIDAD INTERNO PARA MOTOR', 'DONALDSON REF. P777869', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1979');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.08.10W-690', 'CONTROL ELÉCTRICO 24V PARA SISTEMA CLEANFIX', 'BACKHUS 17.XX REF. 45.08.030', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1982');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.10M-E136', 'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS 21.5X - 17.5X', 'SUST. A REF. 64.71.11M-505', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1981');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '24311422', 'ELECTROVÁLVULA SOBREALIMENTACIÓN DEL TURBO (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21843299', 'TOBERA INYECTOR DE COMBUSTIBLE (VOLVO)', 'INCL. REF. 21442526 + REF. 21859185', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22771112', 'ARNÉS DE CABLES VOLVO (COMPLETO) INCL. 23247460 + 21760081', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '808988', 'CORREA DE MOTOR 8PK 1755', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1985');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.273', 'SENSOR DE VELOCIDAD DE TRASLACION SERIE A', 'VERSIÓN VIEJA -- INCAUCA, PROVIDENCIA, RISARALDA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1983');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '1630', 'MAQUETA PARA PARTICIPAR EN LA FERIA DE MEDELLIN _CENTRO CONVENCIONES Y EXHIBICION PLAZA MAYOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '14170306', 'CORREA DE DISTRIBUCIÓN (VOLVO)', 'REF. 8PK1750', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22422785', 'SENSOR MAP (VOLVO)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '601098', 'ACEITE HIDRÁULICO ISO VG 68 (55 GAL)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2000');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.452', 'RELAY CARSIG DOR 201.000.000 24V/10A BACKHUS', 'RELÉ DOBLE', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.06.023', 'PALANCA DE CONTROL DEL JOYSTICK DE ROTOR BACKHUS 21.XX (CAN)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.00.01M-E130', 'CABINA BACKHUS 17.XX', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '929939-6', 'PINES PARA CONECTOR DE CONTROLADOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2015');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '5698456', 'SENSOR DE TEMPERATURA/PRESIÓN DE AIRE (CUMMINS)', 'REF. 2897334', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.02.810', 'TORNILLO PARA APOYO DE ROTOR', 'DIN933 - Hexagonal M20 X 50 - paso 2,5', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1183');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '26142', 'Tornillo Avellanedo 20*60', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '20538793', 'EMPAQUE DE TAPA VÁLVULA PARA MOTOR VOLVO PENTA TAD853', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '320-02126', 'CONECTOR HEMBRA DT 2P (KIT)', 'REF. DT04-2P KIT (INCL. CUÑA & PINES)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '19-A 30-III-035', 'VOLTEADORA BACKHUS A30 (YANMAR TIER 3 - 35.4 kW)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2009');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.15.01M-1468', 'TREN DE RODAJE BACKHUS A30 DER. (COMPLETO)', 'INCL. SPROCKET, MOTOR, ORUGA DE CAUCHO, RODILLOS Y TENSOR', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.16.01M-1468', 'TREN DE RODAJE BACKHUS A30 IZQ. (COMPLETO)', 'INCL. SPROCKET, MOTOR, ORUGA DE CAUCHO, RODILLOS Y TENSOR', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.15.10P-1468', 'TREN DE RODAJE BACKHUS A30 DER. (CHASIS)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.16.10P-1468', 'TREN DE RODAJE BACKHUS A30 IZQ. (CHASIS)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.52.30M-1468', 'MOTOR DE TRASLACIÓN BACKHUS A30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.51P-1540-9005', 'SPROCKET DE TRASLACIÓN BACKHUS A30 ENSAMB', 'ORUGA DE CAUCHO INCL. ESTRUCTURA & RODAMIENTO (TURAS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.08.01M-E123', 'RODILLO DE APOYO PARA TREN DE RODAJE BACKHUS A30 ENSAMB', 'ORUGA DE CAUCHO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.01M-828', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS A30 INCL. TENSOR', 'ORUGA DE CAUCHO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6410398', 'KIT BOMBA DE AGUA USL GAS SS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2026');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6305290', 'TERMOSTATO PARA MOTOR ISD SS', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 5');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '5683521', 'TENSOR DE CORREA DE MOTOR ISB', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '5259214', 'AMORTIGUADOR DE VIBRACIONES SINTONIZADO', 'DAMPER VIBRA.MOTOR 5259214 BACKHUS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2079');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '81.02.005-0220', 'MANGUERA DE RIEGO HD', 'PT TUBERÍA PE 100 PN 16 DE 90mm x 8.2mm x 220 m', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2151');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '81.02.005-0240', 'MANGUERA DE RIEGO HD', 'PT TUBERÍA PE 100 PN 16 DE 90mm x 8.2mm x 240 m', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.16.01E-E123 b-FE', 'TREN DE RODAJE BACKHUS A30 IZQ. (COMPLETO) CON CADENA METÁLICA', 'INCL. SPROCKET, MOTOR, CADENA METÁLICA, RODILLOS Y TENSOR', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '172A64-73300', 'MOTOR DE TRASLACIÓN BACKHUS XX.30 (CADENA METÁLICA)', 'REF. EATON TRBV49A2201-C ó EATON TRBF49A2101-C', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '69.21.01M-E88', 'BANCO HIDRÁULICO DEL MOTOR DEL ROTOR BACKHUS 17.43', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.10.026', 'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A45', 'DONALDSON REF. X770691 INCL. REF. P785390/P785391', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.10.026.P', 'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A45', 'DONALDSON REF. P785390', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2045');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '34.10.026.S', 'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A45', 'DONALDSON REF. P785391', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2046');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.428', 'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A45', 'REF. LF3970', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2044');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.10.005', 'FILTRO DE PARTÍCULAS G4 / F7', 'SISTEMA DE PROTECCIÓN DE OLORES BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.10.006', 'FILTRO AEROSOL H13', 'SISTEMA DE PROTECCIÓN DE OLORES BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.10.007', 'FILTRO DE CARBON ACTIVADO', 'SISTEMA DE PROTECCIÓN DE OLORES BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6666375', 'FILTRO DE AIRE PRIMARIO PARA MOTOR BOBCAT', 'DONSSON REF. DA2666', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2017');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6666376', 'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BOBCAT', 'DONSSON REF. DA4666A', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2018');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11-7319444', 'FILTRO DE ACEITE HIDRAULICO PARA BOBCAT', 'DONSSON REF. GS391 -- BALDWIN REF. BT8416', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2020');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6675517', 'FILTRO DE ACEITE PARA MOTOR BOBCAT', 'DONSSON REF. GS169 -- BALDWIN REF. B163', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2019');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.01.04P-2015-9005', 'CADENA DE 42 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS A38', 'BACKHUS A38', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2146');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.14.10H-2015', 'PASADOR PIN MASTER PARA CADENA DE VOLTEADORA BACKHUS A38', 'PASADOR REF. 11.14.10F-2015 // ARANDELA x2 REF. 98.30.750 // PIN x2 REF. 98.57.119', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.11P-2015-9005', 'SPROCKET DE TRASLACIÓN BACKHUS A38', 'Z=25', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2139');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.02.609', 'TORNILLO PARA SPROCKET DE TRASLACIÓN BACKHUS A38', 'M14x45 - 8.8 - galv', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2142');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.39.600', 'ARANDELA PARA SPROCKET DE TRASLACIÓN BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2143');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.04.013', 'RODILLO DE APOYO PARA TREN DE RODAJE BACKHUS A38', 'REF. UF030Z0C', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2140');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.02.608.3', 'TORNILLO PARA RODILLO BACKHUS A38', 'M14x1.5x40', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.39.601', 'ARANDELA PARA RODILLO BACKHUS A38', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2145');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.019', 'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS A38', 'INCL. ACTUADOR DE GRASA TENSOR DE CADENA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2141');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '66.52.10M-2015', 'MANGUERA PARA ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS A38', 'PEDIR CON NIPLE REF. 66.07.029 & REF. 66.07.089', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '6667352', 'FILTRO COMBUSTIBLE BOBCAT 6667352', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2021');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '03-FS1241', 'FILTRO TRAMPA COMBUSTIBLE BOBCAT 03-FS1241', 'GS 168A1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2022');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11-6683101', 'FILTRO LINEA COMBUSTIBLE BOBCAT S450 11-6683101', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2023');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'S130/185/300', 'FILTRO MTR VENTILADOR BOBCAT S130/185/300', 'REF. 11-7379444', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.156', 'RELÉ INSPECTOR DE FASES 440VAC', 'EWS 2', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '68.06.019', 'ORING DE COBRE', 'DIN 7603 A -- 16 X 20', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '63.25.10P-695-9005', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS X.30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.08.12F-E123', 'TUBO INOX. PARA RODILLO DE APOYO BACKHUS A30', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '96.57.108.2', 'PIN DE SUJECION PARA RODILLO DE APOYO BACKHUS A30', 'ISO 8752 - 5x40 - X5CrNi18-10 / 1.4301', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.30.941', 'ARANDELA PARA RODILLO DE APOYO BACKHUS A30', 'ISO 7090 - 24 - 200HV - galv', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '30050720', 'TORNILLO 1/2 x 3 1/2 ROSCA 1.25 GRADO 10', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '299190711', 'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X11', 'CONTIENE 2x FILTROS Ref. 45.10.030 & 1x FILTRO RECIRCULANTE Ref. 45.10.031', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2090');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '7331954', 'PATÍN TENSOR PARA BOBCAT', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '12-7354882', 'ACEITE DE MOTOR PARA BOBCAT', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.137', 'EVAPORADOR A/C BACKHUS A38', 'INCL. BLOWER & MODULO DE CONTROL PWM PARA BLOWER A/C', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.01.029', 'CONDENSADOR PARA A/C BACKHUS', 'DIM. 650x570x45 SUST. 45.01.015 (BACKHUS A55 / BACKHUS A38)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2075');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.01.019', 'FILTRO SECADOR BUNDY PARA A/C BACKHUS', 'DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2048');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '601099', 'ACEITE HIDRÁULICO ISO VG 68 PAIL (5 GAL)', 'REF. MOBIL HYDRAULIC AW 68 PAIL', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2025');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.033', 'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS A75', 'B1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '81.57.10H-1549-AR', 'ACOPLE DE RIEGO', 'MONTAJE EN VOLTEADORA BACKHUS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.01.11P-2133-9005', 'BOMBA DE ROTOR BACKHUS A75', 'REF. H1P250L', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '4942431', 'CORREA DE DISTRIBUCIÓN BACKHUS A45 (CUMMINS)', 'REF. 8PK1885', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '32.00.031', 'CORREA EN V BACKHUS A45 (CUMMINS)', 'REF. AVX13X1050', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'BF12820', 'FILTRO COMBUSTIBLE SEPARADOR DE AGUA', 'MÁQUINA BOBCAT', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2031');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '71.90.054', 'KIT DE REPARACIÓN PARA VENTILADOR CLEANFIX (INCL. 3 ASPAS)', 'BACKHUS 16.5X - 17.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.130 N', 'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38', 'REF. FF266', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2030');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.143 N', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55', 'REF. FS20121 - Homologado de Amazon', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2029');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.99.131 N', 'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38', 'REF. FS1098', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2028');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.439.N', 'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55', 'REF. LF9009 (UPGRADE FROM LF3000) - Homologado de Amazon', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.90.177_055H', 'EVAPORADOR A/C BACKHUS B55', 'HOMOLOGADO FRIOKALI SERPENT X METRO 20TA 441K020P (REF:  2026)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2058');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.875', 'COMPRESOR DE A/C BACKHUS B55', 'NACIONAL- UNIVERSAL DE AIRE ASIA U4664 709 EN V 12V OREJAS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2073');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '23099979', 'KIT TURBOCARGADOR VOLVO', 'SUST. A REF. 22259656', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.55.12S-2009', 'ROTOR BACKHUS A55 (ACERO AL CARBON)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.10M-1128', 'SPROCKET DE TRASLACIÓN D2 BACKHUS', 'Z=23', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.029', 'SEAL FOR GREASE NIPPLE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2061');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '22296415.N', 'FILTRO DE COMBUSTIBLE VOLVO', 'REF 21746575', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2042');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.02.111-002', 'KIT DE INYECTORES DE MOTOR CUMMINS', 'BACKHUS A55 1335', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.01.29M-1044', 'CONDENSADOR PARA A/C BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2062');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.08.025', 'UNIDAD DE FILTRACIÓN DE ACEITE HIDRÁULICO BACKHUS', 'BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.02.039', 'SOPORTE DE TABLERO ELÉCTRICO BACKHUS 21.XX', 'TORNILLO M8', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.06.042S', 'FILTRO DE AIRE PARA CABINA CLAAS X10', 'CONTIENE 1 FILTRO', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2047');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21742293', 'EMPAQUETADURA MÚTIPLE DE ESCAPE PARA MOTOR VOLVO', '24075099', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21492627', 'EMPAQUETADURA DEL CARTER - JUNTA PLANA', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '32.31.10M-1876', 'COMPRESOR A/C', 'ORIGINAL EGGERSMANN', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2071');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.372', 'ARRANCADOR SUAVE HD 90 20S', 'REF. 3RW4027-1TB04 SIEMENS (15kW/400V)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2059');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.275', 'MOTOR DE ARRANQUE BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2072');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '98.22.601.N', 'TUERCA PARA HERRAMIENTA DE ROTOR INOX', 'TUERCA INOX CON SELLO DE SEGURIDAD', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.50.09P-1487-9010', 'MOTOR DE ROTOR BACKHUS SMA3200', 'BACKHUS A60', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SMA3200E1116FSK', 'KIT DE SELLOS ROTARY POWER SMA3200', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.90.177', 'EVAPORADOR A/C BACKHUS A55', 'ORIGINAL EGGERSMANN', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2070');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'P5259022', 'PATÍN TENSOR CARGADOR SEM656', 'REF: 0795131 (CUMMINS)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2074');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SAIL-M12GM12G-5-10U', 'CABLE DE INSTRUMENTACIÓN M12 5P RECTO 10M', 'CONECTOR MACHO & HEMBRA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.90.177-NA55', 'EVAPORADOR A/C BACKHUS A55', 'HOMOLOGADO FRIOKALI SERPENT X METRO 20TA 441K020P (REF: 5226)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.95.137-NA38', 'EVAPORADOR A/C BACKHUS A38', 'HOMOLOGADO FRIOKALI SERPENT X METRO 16TA 441K017P (REF:  1626-1)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '32.02.205-SEM', 'CORREA EN V CARGADOR SEM', 'REF. 3289558 - 8PK1867', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.289', 'SENSOR DE PRESIÓN 9/16" BACKHUS AXX', 'PRESION DE TRABAJO / PRESIÓN DE TRASLACIÓN -- 4 - 20 mA; DEUTSCH DT04-3P; 0 - 400 bar -- REF. 46.02.158 HYDAK HDA 847K-A-0400-000', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2086');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.45.204', 'CONTROLADOR PRINCIPAL BACKHUS A55', 'HYDAC HY-TTC 580', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2088');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SH568-171', 'ORING DE SEGURIDAD TAPA DEL REDUCTOR', 'Ø208,11 mm x 2,62 mm - Viton', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2080');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.61.10P-1548-9005', 'BLOQUE DE CONTROL DE PALA-GUÍA BACKHUS B55', 'INCLU. VÁLVULAS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.305', 'SWITCH DE PRESIÓN DE RETORNO DE ACEITE', 'BACKHUS AXX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1008');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.104', 'SENSOR DE TEMPERATURA DE ACEITE', 'BACKHUS 21.XX - BACKHUS A.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1105');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.E5.103M-188', 'SWITCH DE NIVEL DE REFRIGERANTE', 'BACKHUS 17.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1111');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.094', 'SENSOR DE VELOCIDAD DE ROTOR', 'REF. E2B-M12KN08-M1-B1', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1136');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '61.90.036', 'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - MIRILLA', 'REF. FSK-127-2.4/O/-/12/SES - BACKHUS 21.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1197');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.06.028', 'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS (CAN)', 'BACKHUS 21.XX - BACKHUS A5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1223');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.41.004', 'CONTROLADOR PRINCIPAL CR0032', 'BACKHUS A5X (VOLVO) - BACKHUS 21.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1224');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.078', 'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1277');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.41.007', 'DISPLAY HMI CR1080', 'BACKHUS 21.XX', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1457');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.304', 'SWITCH DE PRESIÓN DE SUCCIÓN DE ACEITE', 'SUCO REF. 0110-40402-1-014 -- (0.1 - 1 BAR) -- DEUTSCH DT04-2P -- NBR SEAL -- M12x1.5', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1567');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.001', 'PULSADOR CON RETORNO', 'REF. HELLA 6GM 004 570-221 - GIRAR PALA-GUÍA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1883');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.005', 'PULSADOR COMBINADO', 'REF. HELLA 6RH 004 570-311 - PARABRISAS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1884');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.044', 'SENSOR DE PRESIÓN DE TRABAJO', 'REF. IFM PA3020 - BACKHUS 21.5X', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 15010226');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.12.015', 'FUENTE TRANSFORMADOR 24VDC - 12VDC', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.02.20M-E136', 'JOYSTICK DE ROTOR', 'INCL. REF. 42.06.022 & REF.42.21.11K-E136', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3522', 'SENSOR DE PRESION DE CARGA PT5502', 'IFM REF. PT5502', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3524', 'SENSOR DE PRESIÓN DE CARCAZA PT5504', 'IFM REF. PT5504', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.41.012', 'CONTROLADOR SECUNDARIO CR2532', 'BACKHUS A5X (VOLVO)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.23.02M-713', 'TABLERO PRINCIPAL', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.11.21S-202_01', 'EXTENSIÓN DE TABLERO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.10.01M-1344_03', 'TABLERO DE POTENCIA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.11.20F-E28', 'COFRE CONTROLADORES', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.41.01M-E159-P1', 'ESTRUCTURA POSTERIOR CABINA - P1', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.41.01M-E159-P2', 'ESTRUCTURA POSTERIOR CABINA - P2', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.41.01M-E159-P3', 'ESTRUCTURA POSTERIOR CABINA - P3', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.41.01M-E159-P4', 'ESTRUCTURA POSTERIOR CABINA - P4', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '41.47.03M-1344-SA', 'SOPORTE AMORTIGUADOR DE CABINA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.32.01M-E130', 'AMORTIGUADOR DE CABINA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.01.031', 'CONJUNTO EVAPORADOR & MOTOVENTILADORES', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.01.013', 'CONSOLA SECCIÓN DISPLAY', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.02.006-IZQ', 'BRAZO SOPORTE IZQUIERDO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '42.02.006-DER', 'BRAZO SOPORTE DERECHO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.41.07M-E136', 'ESTRUCTURA SOPORTE DE DISPLAY HMI', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.25.11P-E159', 'RUEDA DENTADA PARA SENSOR DE VELOCIDAD DE ROTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '21.18.11K-E136', 'ESTRUCTURA SOPORTE DE SENSOR DE VELOCIDAD ROTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W001', 'CABLE DE BATERÍAS - INTERMEDIO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W002', 'CABLE DE BATERÍAS - TIERRA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W003', 'CABLE DE LLAVE PRINCIPAL', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W004', 'CABLE DE TIERRAS', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W005', 'CABLE DE PRECALENTADOR +', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W006', 'CABLE DE PRECALENTADOR -', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W008', 'CABLE DE MOTOR DE ARRANQUE -', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W010', 'CABLE DE MOTOR DE ARRANQUE', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W013', 'CABLE DE CONTACTO MOTOR DE ARRANQUE', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W014', 'CABLE DE ALTERNADOR +', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W015', 'CABLE DE ALTERNADOR -', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W016', 'CABLE DE BATERÍAS - POSITIVO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W019', 'CABLE DE SUMINISTRO CABINA -', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W024', 'CABLE DE SUMINISTRO CABINA +', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.19.166', 'SWITCH DE IGNICIÓN', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.06.023', 'BASE DE JOYSTICK DE ROTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.02.171-MA', 'SENSOR DE NIVEL DE COMBUSTIBLE', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.08.574', 'PUERTO DE CONEXIÓN ETHERNET', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.302', 'PULSADOR PARADA DE EMERGENCIA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.002', 'PULSADOR ON/OFF', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.037', 'MARQUILLA PULSADOR - PARQUEO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.028', 'MARQUILLA PULSADOR - AC', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.02N', 'MARQUILLA PULSADOR - NEGRO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.02R', 'MARQUILLA PULSADOR - ROJO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.04.035', 'MARQUILLA PULSADOR - PARABRISAS', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.03.007', 'BASE PULSADOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.03.008', 'TAPA LISA PULSADOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.021', 'SELECTOR DE VELOCIDADES DE BLOWER AC', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.141', 'PERILLA SELECTOR DE LUCES', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.01.051', 'SELECTOR DE LUCES', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021', 'ARNÉS LADO MOTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB006', 'CABLE CONTROL MOTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB011', 'CABLE CONTROL TRASLACIÓN', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB013', 'CABLE CONTROL SENSORES ROTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB012', 'CABLE CONTROL BYPASS', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB016', 'CABLE CONTROL PALAGUÍA DER', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-W021-XB018', 'CABLE CONTROL AC', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W008', 'ARNÉS MOTOR DIÉSEL', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W016', 'ARNÉS LADO IZQUIERDO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W016-XB010', 'CABLE CONTROL NIVEL DIÉSEL', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W016-XB017', 'CABLE CONTROL PALAGUÍA IZQ', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W016-XB027', 'CABLE LUCES FRONTALES', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.DIE-W016-XB028', 'CABLE LUCES TRASERAS', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.HYD-W002', 'ARNÉS TANQUE HIDRÁULICO', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.HYD-W002-XB014', 'CABLE CONTROL SENSORES TANQUE', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.HYD-W002-XB015', 'CABLE CONTROL ROTOR', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.CAB-W017', 'ARNÉS EXTERIOR CABINA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.CAB-W020', 'CABLE CONTROL CABINA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '44.41.01M-E159', 'ESTRUCTURA POSTERIOR CABINA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-POT', 'CABLEADO DE POTENCIA', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.R3.VER-CTR', 'CABLEADO DE CONTROL', 'PROYECTO AGROSUPER', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '3973819', 'TENSOR DE CORREA BACKHUS A55 (CUMMINS)', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 1290');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '440-058-FBK', 'KIT DE RODAMIENTOS PARA APOYO DE ROTOR BACKHUS', '2x 6020-2RS -- 1x 6218-2RS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.02.042-MU1526', 'CADENA CPL COMPLETA CON ZAPATAS PARA VOLTEADORA BACKHUS A30', 'TREN DE RODAJE CON CADENA METÁLICA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.03.050-P026', 'SPROCKET DE TRASLACION CPL BACKHUS A30', 'Z=17 -- TREN DE RODAJE CON CADENA METÁLICA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.04.043-40393', 'RODILLO DE APOYO CPL PARA TREN DE RODAJE BACKHUS A30', 'TREN DE RODAJE CON CADENA METÁLICA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '11.05.050-F003', 'RUEDA GUIA O RUEDA TENSORA CPL COMPLETA BACKHUS A30', 'TREN DE RODAJE CON CADENA METÁLICA', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'CE32665', 'TORNILLO HEXAGONAL CABEZA BRIDA M16 X 143', 'TORNILLO GRADO 10 O 12 - NEGRO - PASO 2', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '64.71.40M-1344', 'BLOQUE DE CONTROL DE VENTILADOR BACKHUS A55', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2091');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.12.306', 'BATERÍA 12VDC/88Ah', 'REF. BOSCH S3 012 - 740A - 12V/88Ah', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2093');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '62.90.226', 'SOLENOIDE PROPORCIONAL, 24V INCL. VALVULA', 'TRASLACION BACKHUS A55 (CUMMINS) BONDIOLI & PAVESI', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2147');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '46.12.500', 'FUENTE TRANSFORMADOR 24VDC - 12VDC (CLASS X11)', 'KENWOOD REF. ALIM32-12 10A', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '5491909', 'SENSOR DE PRESIÓN DE GASES DE ESCAPE', NULL, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '5263732', 'AISLAMIENTO DE TUBO', 'ACT-999', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2148');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '45.01.029_H', 'CONDENSADOR PARA A/C BACKHUS', 'DIM. 650x570x45 SUST. 45.01.015 (BACKHUS A55 / BACKHUS A38) HOMOLOGADO (MINERVINE Y KARAMAN)', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 2137');
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '2897581', 'SENSOR DE PRESIÓN DE COMBUSTIBLE', 'CUMMINS', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, 'SH568-267', 'ORING DEL CUERPO  DEL REDUCTOR', 'Ø216 mm X 3,5 mm - Viton', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '99.02.044', 'SOPORTE DE MOTOR BACKHUS A5X - VOLVO', 'M20 x 2,5 - 45 SHORE -- 1x REF. 98.34.800 + 1x REF. 98.02.810 + 2x REF. 98.08.708 + 2x REF. 91.05.72P-1210', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, NULL);
  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, '31.40.10P-1545-9005', 'REDUCTOR DE TRASLACIÓN BACKHUS 21.55', '706', 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, 'Código SAI: 21.55');

  RAISE NOTICE 'Inserted 871 products';
END $$;

COMMIT;
