-- Phase 2: Migración de Órdenes de Trabajo (SmartInspection → ordenes_trabajo)
-- Generated: 2026-12-23T13:17:29.017Z
-- Total OTs: 345

BEGIN;

DO $$
DECLARE
  v_emp_id UUID;
  v_count INT := 0;
  v_orphan INT := 0;
BEGIN
  SELECT id INTO v_emp_id FROM empresas WHERE nit = '900123456-1';
  IF v_emp_id IS NULL THEN
    RAISE EXCEPTION 'Empresa Asmetales no encontrada (NIT 900123456-1)';
  END IF;

  DELETE FROM ot_repuestos WHERE empresa_id = v_emp_id;
  DELETE FROM ordenes_trabajo WHERE empresa_id = v_emp_id;
  RAISE NOTICE 'Existing OTs deleted';

  -- ASME-001-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-001-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de elementos de traslación', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-02-06'::timestamp, '2023-02-07'::timestamp, 4, '2023-02-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-005-23 (548)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-005-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Realizar servicio de inspección, ajuste y calibración tambor de manguera.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-03-29'::timestamp, '2023-04-03'::timestamp, 6, '2023-04-03'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '548' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-006-23 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-006-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Realizar servicio de inspección y diagnóstico de fallas para la volteadora de compostaje Backhus 21.55.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-03-13'::timestamp, '2023-04-03'::timestamp, 4, '2023-04-03'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-002-23 (1512)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-002-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspection and corrective maintenance.', 'The customer reported an intermittent issue with the hose drum, it is losing spooling power.', 'Technical inspection of the aforementioned equipment, in order to verify the physical condition of the components and evaluate possible failures.', '2023-02-01'::timestamp, '2023-03-14'::timestamp, 0, '2023-03-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1512' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-003-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-003-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Realizar servicio de mantenimiento correctivo de emergencia.', 'El cliente reporta una fuga de refrigerante en el equipo.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-03-23'::timestamp, '2023-03-28'::timestamp, 8, '2023-03-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-004-23 (1461)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-004-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Commissioning service for Volta - Chile', NULL, 'Commissioning / delivery service.', '2023-03-20'::timestamp, '2023-03-28'::timestamp, 0, '2023-03-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1461' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-007-23 (1488)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-007-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Activation of water valve on the hose drum directly from the compost turner.', 'The customer has an issue with the machines related with the software logic operating the HD''s water valve, that when it''s on automatic control from the turner the valve only opens when the turner moves forward and that the valve closes every time the turner stops moving. The issue arises when the valve closes automatically, causing the water pressure to rise (the pump is always working) and given that they don''t have any type of mechanical pressure relief system on the pump side, the connecting hose on the HD breaks due to the high pressure peak causing the water to spill in large amounts before they can manage to shut down the pump.  The client is requesting that the control for the HD''s water valve can be made manual directly from the compost turner, to adapt the operation of both machines to their capabilities.', 'Modify the compost turner wiring to enable manual activation of the hose drum''s water valve during remote watering.', '2022-11-28'::timestamp, '2023-04-04'::timestamp, 3, '2023-04-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1488' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-033-23 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-033-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspecciones visuales', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-11-01'::timestamp, '2023-11-02'::timestamp, 0, '2023-11-02'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-008-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-008-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Inspección del estado del motor de arranque y del alternador del motor diésel Volvo', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-03-23'::timestamp, '2023-03-28'::timestamp, 16, '2023-03-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-009-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-009-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Puesta en marcha Backhus B55 1281 y Desmontaje de cadenas de traslación Backhus B55 1282.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-04-27'::timestamp, '2023-04-28'::timestamp, 0, '2023-04-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-010-23 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-010-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', NULL, 'Realizar servicio de balanceo dinámico', '2023-05-04'::timestamp, '2023-05-05'::timestamp, 6, '2023-05-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-011-23 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-011-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Corregir los errores de conexión de los sensores del equipo.', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2023-05-04'::timestamp, '2023-05-05'::timestamp, 4, '2023-05-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-012-23 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-012-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Diagnosticar los problemas de operación en el equipo.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-05-04'::timestamp, '2023-05-05'::timestamp, 3, '2023-05-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-013-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-013-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-05-12'::timestamp, '2023-05-13'::timestamp, 6, '2023-05-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-014-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-014-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación', NULL, 'Instalación de repuestos Backhus', '2023-05-10'::timestamp, '2023-05-13'::timestamp, 0, '2023-05-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-015-23 (1506)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-015-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión y puesta en marcha del sistema de traslación con repuestos varios.', 'El cliente manifiesta que el equipo presenta falla en la traslación, uno de los trenes opera a baja velocidad o en ocasiones no funciona, sólo se logra mover cuando se incrementa la velocidad del motor diésel. No se detectan fugas de aceite hidráulico.

El cliente manifiesta que esto ocurrió cuando el equipo sufrió un golpe de este lado del motor, se rompió un tornillo, lo reemplazaron y después de esto no se logró que entrara en operación en condiciones normales.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-05-16'::timestamp, '2023-05-18'::timestamp, 0, '2023-05-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1506' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-016-23 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-016-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', NULL, 'Realizar servicio de balanceo dinámico', '2023-06-20'::timestamp, '2023-06-21'::timestamp, 0, '2023-06-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-017-23 (876)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-017-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión y mantenimiento de motor de traslación.', 'El cliente manifiesta que el equipo presenta falla en la traslación, uno de los motores presenta una fuga de aceite hidráulico y presenta un daño en un sello.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-05-18'::timestamp, '2023-05-18'::timestamp, 0, '2023-05-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '876' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-018-23 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-018-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión y puesta en marcha del equipo volteador.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-07-07'::timestamp, '2023-07-10'::timestamp, 0, '2023-07-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-019-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-019-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de herramientas de rotor', NULL, 'Instalar un juego completo de herramientas de rotor y modificar el perfil de formación de las pilas de compostaje.', '2023-07-06'::timestamp, '2023-07-07'::timestamp, 0, '2023-07-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-020-23 (HD 90 20S 1)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-020-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Recuperación eléctrica de tambor de manguera y adaptación de comunicación Bluetooth.', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2023-07-17'::timestamp, '2023-07-17'::timestamp, 0, '2023-07-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = 'HD 90 20S 1' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-034-23 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-034-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Revisión de sistema de traslación Backhus', 'El cliente reporta que después de la instalación del motor Volvo nuevo, el equipo no se desplaza en ninguna dirección.

Además, una de las palaguías presenta una operación invertida en su giro.', 'Realizar servicio de mantenimiento de emergencia', '2023-11-07'::timestamp, '2023-11-10'::timestamp, 4, '2023-11-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-035-23 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-035-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento de bomba de inyeccion de combustible', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-11-08'::timestamp, '2023-11-09'::timestamp, 4, '2023-11-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-036-23 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-036-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Instalación de horómetro Backhus 16 30.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-11-08'::timestamp, '2023-11-08'::timestamp, 2, '2023-11-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-037-23 (1164)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-037-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Instalación de alternador Backhus A50 y finalización de actividades de proyecto de mantenimiento.', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-11-09'::timestamp, '2023-11-09'::timestamp, 0, '2023-11-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1164' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-021-23 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-021-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-04-25'::timestamp, '2023-04-25'::timestamp, 0, '2023-04-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-038-23 (442 HD)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-038-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de tambor de manguera HD 90 20 S.', NULL, 'Realizar servicio de mantenimiento de emergencia.', '2023-11-10'::timestamp, '2023-11-14'::timestamp, 5, '2023-11-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '442 HD' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-039-23 (515)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-039-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspecciones visuales', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-11-02'::timestamp, '2023-11-14'::timestamp, 6, '2023-11-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '515' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-040-23 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-040-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y diagnóstico de ventilador de radiador de refrigerante Backhus A55.', 'El cliente reporta que el equipo presenta una falla en el ventilador del radiador de líquido refrigerante que causa un calentamiento excesivo.', 'Realizar servicio de mantenimiento de emergencia', '2023-11-14'::timestamp, '2023-11-15'::timestamp, 2.5, '2023-11-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-023-23 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-023-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Realizar inspección de cableado y conexiones eléctricas del motor diésel Volvo.', 'El cliente reportó una falla recurrente en el equipo que deshabilita el encendido del motor diésel, o en las ocasiones en las que sí enciende, se deshabilita la aceleración del equipo impidiendo la operación.', 'Revisar/corregir conexiones eléctricas del equipo', '2023-07-15'::timestamp, '2023-08-17'::timestamp, 0, '2023-08-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-024-23 (410 HD)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-024-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Realizar instalación de solenoides de control y diagnóstico de funcionamiento del tambor de manguera.', 'El cliente reportó que el equipo no tiene fuerza suficiente para recoger la manguera del durante la operación y encontraron una de las solenoides de operación dañadas.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-08-16'::timestamp, '2024-06-18'::timestamp, 0, '2024-06-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '410 HD' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-025-23 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-025-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión de motor radial para rotor Backhus.', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-08-22'::timestamp, '2023-08-22'::timestamp, 0, '2023-08-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-026-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-026-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-08-11'::timestamp, '2023-08-22'::timestamp, 0, '2023-08-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-027-23 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-027-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión y puesta en marcha del equipo volteador.', 'El cliente manifiesta que el equipo presenta una falla general del sistema de giro del rotor que no permite la operación del equipo en las pilas de compostaje.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-08-15'::timestamp, '2023-08-15'::timestamp, 0, '2023-08-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-028-23 (sin máquina identificada)
  -- ASME-041-23 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-041-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de giro para motor de ventilador de refrigerante', NULL, 'Realizar servicio de mantenimiento de emergencia', '2023-11-18'::timestamp, '2023-11-21'::timestamp, 0, '2023-11-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-030-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-030-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de módulo Volvo e instalación de cadena de traslación.', 'El cliente reportó una falla recurrente en el equipo, un aviso de error en la computadora del motor diésel (igual al presentado en el equipo 1282, que inhabilitaba el funcionamiento del equipo).', 'Revisar/corregir conexiones eléctricas del equipo', '2023-09-13'::timestamp, '2023-09-18'::timestamp, 0, '2023-09-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-042-23 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-042-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de transmisión de bomba de radiador', 'El equipo presenta problemas de calentamiento del refrigerante.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-11-20'::timestamp, '2023-11-21'::timestamp, 10, '2023-11-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-031-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-031-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Inspección general del equipo', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-10-13'::timestamp, '2023-10-18'::timestamp, 0, '2023-10-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-032-23 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-032-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Inspección general del equipo', NULL, 'Realizar servicio de mantenimiento preventivo', '2023-10-27'::timestamp, '2023-11-01'::timestamp, 0, '2023-11-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-043-23 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-043-23', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento y limpieza del sistema hidráulico', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2023-11-22'::timestamp, '2023-11-24'::timestamp, 16, '2023-11-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-044-23 (1507)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-044-23', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo A.30 presenta calentamiento en el motor y perdida de fuerza para trabajar en varias ocasiones.', 'Realizar servicio de mantenimiento preventivo', '2023-12-05'::timestamp, '2023-12-07'::timestamp, 6, '2023-12-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1507' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-045-23 (1507)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-045-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de fuga de aceite hidráulico en motor de rotor', 'El motor de rotor esta con una fuga de aceite.', 'Realizar servicio de mantenimiento de emergencia', '2023-12-05'::timestamp, '2023-12-07'::timestamp, 10, '2023-12-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1507' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-046-23 (548)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-046-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y puesta en marcha de tambor de manguera', NULL, 'Realizar servicio de mantenimiento de emergencia', '2023-11-21'::timestamp, '2023-12-04'::timestamp, 0, '2023-12-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '548' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-047-23 (HD 90 20S 1)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-047-23', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Recuperación eléctrica de tambor de manguera y adaptación de comunicación Bluetooth.', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2023-11-29'::timestamp, '2023-12-04'::timestamp, 0, '2023-12-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = 'HD 90 20S 1' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-002-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-002-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 1000 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-01-16'::timestamp, '2024-01-18'::timestamp, 0, '2024-01-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-001-24 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-001-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de traslación', 'La traslación del equipo dejó de funcionar súbitamente. Se logra percibir esfuerzo mecánico cuando se opera la traslación.', 'Realizar servicio de mantenimiento de emergencia', '2024-01-11'::timestamp, '2024-01-15'::timestamp, 6, '2024-01-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-003-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-003-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sistema hidráulico de control de rotor', 'El cliente reporta que después de realizar un servicio de flushing en el sistema hidráulico (realizado por un tercero), las mangueras principales de control del giro del rotor se dañaron y se presentó la fuga completa del aceite hidráulico durante la operación dentro de una pila. Después de reemplazar las mangueras, el giro del rotor quedó en movimiento permanente sin posibilidad de controlarlo.', 'Realizar servicio de mantenimiento de emergencia', '2024-01-24'::timestamp, '2024-01-24'::timestamp, 0, '2024-01-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-004-24 (410)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-004-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de pista para rodamiento en eje de motor de rotor', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-01-26'::timestamp, '2024-01-26'::timestamp, 0, '2024-01-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '410' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-005-24 (1488)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-005-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de sello de reductor de traslación Backhus A55', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-01-11'::timestamp, '2024-01-26'::timestamp, 0, '2024-01-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1488' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-006-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-006-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento volteadora Backhus A55 1612', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-01-29'::timestamp, '2024-01-30'::timestamp, 0, '2024-01-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-007-24 (410 HD)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-007-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de elementos eléctricos e hidráulicos de tambor de manguera', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-01-26'::timestamp, '2024-01-26'::timestamp, 0, '2024-01-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '410 HD' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-008-24 (548)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-008-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y puesta en marcha de tambor de manguera', 'El cliente reporta que el equipo desenrolla la manguera de forma aleatoria.', 'Realizar servicio de mantenimiento de emergencia', '2024-02-01'::timestamp, '2024-02-01'::timestamp, 0, '2024-02-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '548' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-009-24 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-009-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspecciones visuales', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-02-02'::timestamp, '2024-02-05'::timestamp, 0, '2024-02-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-010-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-010-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 50 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-02-20'::timestamp, '2024-02-20'::timestamp, 0, '2024-02-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-011-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-011-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de emergencia', 'La bomba de agua del equipo 1282 se encuentra rota y operando en falla', 'Realizar servicio de mantenimiento de emergencia', '2024-02-23'::timestamp, '2024-02-26'::timestamp, 12, '2024-02-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-012-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-012-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Revisión sistema eléctrico motor Volvo', 'El equipo presenta varios errores en la pantalla principal y tiene una falla en el encendido del motor Volvo.', 'Realizar servicio de mantenimiento de emergencia', '2024-02-23'::timestamp, '2024-02-26'::timestamp, 2, '2024-02-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-013-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-013-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y diagnóstico sensor de presión y motor hidráulico Backhus A50', 'El cliente reporta que el sensor de presión de trabajo no está funcionando correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2024-02-29'::timestamp, '2024-02-29'::timestamp, 0, '2024-02-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-014-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-014-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de fugas en motor de rotor', 'El cliente reporta una fuga leve en el área del motor del rotor.', 'Realizar servicio de mantenimiento de emergencia', '2024-03-04'::timestamp, '2024-03-05'::timestamp, 5, '2024-03-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-015-24 (1537)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-015-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-03-18'::timestamp, '2024-03-22'::timestamp, 23, '2024-03-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1537' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-016-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-016-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de comunicación de motor Volvo', 'El cliente informa que el equipo no tiene comunicación entre la computadora principal y la computadora del motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2024-03-21'::timestamp, '2024-03-22'::timestamp, 0, '2024-03-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-017-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-017-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina cumplió las 250 horas', 'Realizar servicio de mantenimiento preventivo', '2024-03-15'::timestamp, '2024-04-01'::timestamp, 6, '2024-04-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-018-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-018-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de engrasador y acople del turbo', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-03-22'::timestamp, '2024-04-01'::timestamp, 0, '2024-04-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-019-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-019-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación del joystick', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-03-22'::timestamp, '2024-04-01'::timestamp, 0, '2024-04-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-020-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-020-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de sello de eje para motor de rotor Backhus SMA 2200', 'Los operadores nos informan que el equipo presenta una fuga de aceite, específicamente en la zona del motor de rotor.', 'Realizar servicio de mantenimiento de emergencia', '2024-03-06'::timestamp, '2024-06-18'::timestamp, 8, '2024-06-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-021-24 (441 HD)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-021-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de radiador de aceite hidráulico', 'El cliente informa que el equipo presenta calentamiento excesivo al cabo de unas horas de operación.', 'Realizar servicio de mantenimiento de emergencia', '2024-04-03'::timestamp, '2024-04-04'::timestamp, 8, '2024-04-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '441 HD' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-022-24 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-022-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de bomba de rotor S90R250', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-02-27'::timestamp, '2024-03-08'::timestamp, 0, '2024-03-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-023-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-023-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 500 h', 'El cliente informa que el equipo 1281 presenta perdidas de potencia trabajando en las pilas y su manguera de turbo esta rota, el equipo 1282 cumplio sus horas para el cambio de aceite de motor y sus respectivos filtros.', 'Realizar servicio de mantenimiento preventivo', '2024-04-05'::timestamp, '2024-04-15'::timestamp, 12, '2024-04-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-024-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-024-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 500 h', 'La máquina cumplió las 500 horas', 'Realizar servicio de mantenimiento preventivo', '2024-04-09'::timestamp, '2024-04-10'::timestamp, 6, '2024-04-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-025-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-025-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de junta rotativa en volteadora Backhus A55', 'El cliente reporta una fuga de vinaza en la junta rotativa del equipo.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-04-02'::timestamp, '2024-04-10'::timestamp, 0, '2024-04-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-026-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-026-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de tapa de reductor de traslación', 'El cliente reporta que la volteadora 1282, presentó el desprendimiento de la tapa del reductor de traslación (del lado de motor diésel). Además, también se muestra una pérdida de refrigerante por una de sus mangueras.', 'Realizar servicio de mantenimiento de emergencia', '2024-04-13'::timestamp, '2024-04-15'::timestamp, 6, '2024-04-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-027-24 (1598)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-027-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-04-17'::timestamp, '2024-04-17'::timestamp, 0, '2024-04-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1598' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-028-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-028-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-04-23'::timestamp, '2024-04-24'::timestamp, 16, '2024-04-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-029-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-029-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de emergencia', 'La máquina 1282 está presentado fugas de líquido refrigerante por una de las mangueras del radiador, su sensor de nivel de líquido refrigerante esta dañado, la máquina 1281 presenta daños en su bomba de agua.', 'Realizar servicio de mantenimiento de emergencia', '2024-04-25'::timestamp, '2024-04-26'::timestamp, 12, '2024-04-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-030-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-030-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación', 'La maquina Backhus A55 presento un daño en uno de sus reductores, de tal manera que se le debe colocar el reductor de otro equipo.', 'Realizar servicio de mantenimiento de emergencia', '2024-04-29'::timestamp, '2024-05-07'::timestamp, 12, '2024-05-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-031-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-031-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Instalación de Repuestos.', 'La maquina 1282 necesita la guarda de inspección de motor de reductor y guarda de protección de motor.', 'Realizar servicio de mantenimiento preventivo', '2024-05-03'::timestamp, '2024-05-06'::timestamp, 12, '2024-05-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-032-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-032-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 750 h', 'La máquina backhus cumplió las 750 horas de operación para su cambio de aceite y filtros.', 'Realizar servicio de mantenimiento preventivo', '2024-05-06'::timestamp, '2024-05-06'::timestamp, 0, '2024-05-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-033-24 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-033-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', 'La maquina presenta vibraciones en la cabina.', 'Realizar servicio de balanceo dinámico', '2024-05-08'::timestamp, '2024-05-08'::timestamp, 10, '2024-05-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-034-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-034-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 50 h', 'La máquina Backhus cumplió las 50 horas de trabajo.', 'Realizar servicio de mantenimiento preventivo', '2024-05-15'::timestamp, '2024-05-16'::timestamp, 0, '2024-05-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-035-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-035-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de manguera hidráulica 1282 y mantenimiento eléctrico de sistema de comunicación de motor Volvo 1281', 'El equipo 1282 se encuentra varado en la pila de trabajo, una de las mangueras hidráulicas se reventó y presenta fugas, el equipo 1281 no enciende y faltan adecuaciones.', 'Realizar servicio de mantenimiento de emergencia', '2024-05-17'::timestamp, '2024-05-20'::timestamp, 0, '2024-05-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-036-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-036-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento de líneas de combustible', 'La máquina Backhus A55 presenta pérdida de potencia en el motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2024-05-23'::timestamp, '2024-06-18'::timestamp, 0, '2024-06-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-037-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-037-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de fuga de líquido de refrigerante', 'El equipo 1281 presenta una fuga por una de las mangueras de líquido refrigerante, sube la temperatura a la hora de trabajar en las pilas y pierde potencia.', 'Realizar servicio de mantenimiento de emergencia', '2024-05-24'::timestamp, '2024-06-18'::timestamp, 10, '2024-06-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-038-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-038-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y cambio de emergencia de apoyo de rotor', 'El equipo presenta mucha vibración en la cabina durante la operación.', 'Realizar servicio de mantenimiento de emergencia', '2024-05-29'::timestamp, '2024-06-04'::timestamp, 0, '2024-06-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-039-24 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-039-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 1000 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-06-05'::timestamp, '2024-06-06'::timestamp, 7, '2024-06-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-040-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-040-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de bloque de elevación de rotor e inspección de fuga de agua en cabina', 'El cliente reporta que el rotor se inclina hacia un lado durante la elevación del rotor. Eggersmann suministra el repuesto por garantía para su intercambio.
El equipo presenta una fuga de agua en la cabina desde la fecha de su entrega.', 'Realizar servicio de mantenimiento de emergencia', '2024-06-07'::timestamp, '2024-06-18'::timestamp, 7, '2024-06-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-041-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-041-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-06-12'::timestamp, '2024-06-14'::timestamp, 6, '2024-06-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-042-24 (1646)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-042-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-06-14'::timestamp, '2024-06-14'::timestamp, 0, '2024-06-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1646' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-043-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-043-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección general y mantenimiento correctivo de actuadores y reductores', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-06-13'::timestamp, '2024-06-19'::timestamp, 6, '2024-06-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-044-24 (1190)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-044-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Instalación estructura modular de traslación Backhus A60', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-06-17'::timestamp, '2024-07-15'::timestamp, 0, '2024-07-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1190' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-045-24 (1164)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-045-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección eléctrica de suministro de voltaje Backhus A55', 'El equipo presenta cambios abruptos en el voltaje (se disminuye mucho). Los dispositivos dentro de la cabina se apagan y la máquina se detiene sin nigún aviso.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-06-20'::timestamp, '2024-06-27'::timestamp, 0, '2024-06-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1164' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-046-24 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-046-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión de sistema de encendido de volteadora Backhus', 'El equipo tuvo una fuga de aceite hidráulico al final de una pila de compostaje, pero al llenar de nuevo el equipo de aceite, no se pudo volver a encender el motor diésel.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-06-28'::timestamp, '2024-07-02'::timestamp, 10, '2024-07-02'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-047-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-047-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de cableado de sensores del rotor', 'El equipo presenta fallas en todos los sensores relacionados con el funcionamiento del rotor, y se ha bloqueado el funcionamiento de la volteadora.', 'Realizar servicio de mantenimiento de emergencia', '2024-07-04'::timestamp, '2024-07-05'::timestamp, 0, '2024-07-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-048-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-048-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de repuestos de rotor y elementos de traslación.', 'El equipo está presentando fallas en los actuadores del rotor a la hora de trabajar en las pilas, choca contra el piso y se sube de manera brusca.', 'Realizar servicio de mantenimiento de emergencia', '2024-07-12'::timestamp, '2024-07-15'::timestamp, 0, '2024-07-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-049-24 (1190)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-049-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento sistema A-C', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-06-17'::timestamp, '2024-07-17'::timestamp, 0, '2024-07-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1190' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-050-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-050-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo 1281 completo las 250 horas de trabajo de aceite de motor.', 'Realizar servicio de mantenimiento preventivo', '2024-07-22'::timestamp, '2024-07-25'::timestamp, 0, '2024-07-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-051-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-051-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema eléctrico Backhus A50', 'Después de realizar una limpieza del equipo, se perdió el voltaje principal del equipo y no se puede encender.', 'Realizar servicio de mantenimiento de emergencia', '2024-07-25'::timestamp, '2024-07-25'::timestamp, 0, '2024-07-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-052-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-052-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Instalacion de puerta de acrílico y apoyo de rotor', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-07-31'::timestamp, '2024-08-01'::timestamp, 0, '2024-08-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-054-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-054-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-08-05'::timestamp, '2024-08-05'::timestamp, 6, '2024-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-053-24 (786)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-053-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección general de volteadora Backhus', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-08-05'::timestamp, '2024-08-05'::timestamp, 0, '2024-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '786' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-056-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-056-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Reparación de fuga de líquido refrigerante', 'El equipo A38 se encuentra con fuga de liquido refrigerante y nivel de refrigerante cada vez se reduce.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-08-13'::timestamp, '2024-08-15'::timestamp, 0, '2024-08-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-055-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-055-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de manguera de líquido refrigerante e inspección de fugas de aceite hidráulico', 'El equipo 1281 presenta fuga de líquido refrigerante en una de sus mangueras, el reductor izquierdo tiene fuga de aceite y algunas de sus herramientas de rotor se encuentran muy deterioradas. 
El equipo 1282 tiene fugas de aceite hidráulico por una de las mangueras.', 'Realizar servicio de mantenimiento de emergencia', '2024-08-12'::timestamp, '2024-08-15'::timestamp, 0, '2024-08-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-057-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-057-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema eléctrico motor Volvo', 'El equipo 1281 se apagó trabajando en la pilas y no volvió a encender.', 'Realizar servicio de mantenimiento de emergencia', '2024-08-14'::timestamp, '2024-08-16'::timestamp, 0, '2024-08-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-058-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-058-24', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento conectores para cables de suministro de voltaje Backhus', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2024-08-27'::timestamp, '2024-08-28'::timestamp, 0, '2024-08-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-059-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-059-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de actuador de grasa tensor de cadena Backhus', 'El equipo presenta una fuga de grasa en el tensor de cadena y no permite realizar la tensión adecuada de la cadena.', 'Realizar servicio de mantenimiento de emergencia', '2024-08-29'::timestamp, '2024-08-30'::timestamp, 0, '2024-08-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-060-24 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-060-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación tren de rodaje Backhus 16.30', 'Al tren de rodaje del lado derecho del equipo se le dañaron las sujeciones y se salió del soporte en la estructura.', 'Realizar servicio de mantenimiento de emergencia', '2024-08-30'::timestamp, '2024-08-30'::timestamp, 0, '2024-08-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-061-24 (1657)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-061-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-09-06'::timestamp, '2024-09-05'::timestamp, 0, '2024-09-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1657' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-062-24 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-062-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección del sistema electrica Backhus A50', 'La máquina presenta códigos de error y se apaga durante la operación.', 'Realizar servicio de mantenimiento de emergencia', '2024-09-17'::timestamp, '2024-09-18'::timestamp, 9, '2024-09-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-063-24 (1659)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-063-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-09-12'::timestamp, '2024-09-18'::timestamp, 0, '2024-09-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1659' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-064-24 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-064-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio e instalación de reductor en tambor de manguera', 'El tambor de manguera pierde fuerza y no enrolla su manguera', 'Realizar servicio de mantenimiento de emergencia', '2024-09-20'::timestamp, '2024-09-20'::timestamp, 10, '2024-09-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-065-24 (1665)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-065-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-09-25'::timestamp, '2024-09-26'::timestamp, 0, '2024-09-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1665' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-066-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-066-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 500 h', 'La maquina cumplio sus 250 Horas de operacion del aceite de motor', 'Realizar servicio de mantenimiento preventivo', '2024-10-07'::timestamp, '2024-10-08'::timestamp, 0, '2024-10-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-067-24 (1566)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-067-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de motor de rotor', NULL, 'Realizar servicio de mantenimiento de emergencia', '2024-09-27'::timestamp, '2024-10-02'::timestamp, 14, '2024-10-02'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1566' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-068-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-068-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y arreglo del aire acondicionado A38', 'El aire acondicionado del equipo dejo de funcioanar.', 'Realizar servicio de mantenimiento de emergencia', '2024-10-03'::timestamp, '2024-10-08'::timestamp, 0, '2024-10-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-069-24 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-069-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-10-04'::timestamp, '2024-10-08'::timestamp, 8, '2024-10-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-070-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-070-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento de aire acondicionado.', 'El aire acondicionado del equipo 1281 no esta funcionando.', 'Realizar servicio de mantenimiento preventivo', '2024-10-07'::timestamp, '2024-10-09'::timestamp, 0, '2024-10-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-071-24 (1200)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-071-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sistema eléctrico de motor Volvo', 'El equipo muestra error de ECU de motor diésel desconectado y no se puede encender.', 'Realizar servicio de mantenimiento de emergencia y reparar la falla de encendido del motor diésel, la cual se estima que se encuentra relacionada con el sistema eléctrico del equipo.', '2024-10-09'::timestamp, '2024-10-16'::timestamp, 12, '2024-10-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1200' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-072-24 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-072-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Realizar el servicio de calibración de las válvulas del bloque de control.', 'El tambor de manguera no recoge la manguera.', 'Realizar servicio de mantenimiento de emergencia', '2024-10-15'::timestamp, '2024-10-21'::timestamp, 7, '2024-10-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-073-24 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-073-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Realizar la inspección del sistema eléctrico del equipo.', 'El equipo se apagó trabajando en una pila y no volvió a encender.', 'Revisar/corregir conexiones eléctricas del equipo', '2024-10-16'::timestamp, '2024-10-21'::timestamp, 0, '2024-10-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-074-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-074-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 500 h', 'La maquina cumplió las 500 horas de trabajo.', 'Realizar servicio de mantenimiento preventivo', '2024-10-18'::timestamp, '2024-10-21'::timestamp, 0, '2024-10-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-075-24 (1164)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-075-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección del sistema eléctrico y corrección de fallas', 'El cliente reporta que el equipo no enciende el motor diésel, y muestra una falla en la comunicación entre el controlador principal y el ECU del motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2024-10-19'::timestamp, '2024-10-21'::timestamp, 7, '2024-10-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1164' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-076-24 (1488)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-076-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento eléctrico de palanca acelerador de rotor', 'El equipo presenta el error A382 y el rotor no se puede operar.', 'Realizar servicio de mantenimiento de emergencia', '2024-10-23'::timestamp, '2024-10-24'::timestamp, 0, '2024-10-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1488' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-077-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-077-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La maquina cumplio las 250 horas de operacion', 'Realizar servicio de comisionamiento/entrega', '2024-10-22'::timestamp, '2024-11-05'::timestamp, 8, '2024-11-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-078-24 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-078-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento del aire acondicionado', 'El cargador SEM no tiene aire acondicionado', 'Realizar servicio de mantenimiento de emergencia', '2024-10-31'::timestamp, '2024-11-18'::timestamp, 0, '2024-11-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-079-24 (sin máquina identificada)
  -- ASME-080-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-080-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación a la fuga de aceite hidráulica', 'El equipo presenta una fuga cerca al tanque de llenado de aceite hidraulico', 'Realizar servicio de mantenimiento de emergencia', '2024-11-07'::timestamp, '2024-11-21'::timestamp, 5, '2024-11-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-081-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-081-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de estado mecánico de correa, patines (guía y tensor) y alternador de motor.', 'El cliente mencionó que la correa y el patín de la máquina anteriores presentaban desgaste.', 'Realizar servicio de mantenimiento de emergencia', '2024-11-13'::timestamp, '2024-11-22'::timestamp, 4, '2024-11-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-082-24 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-082-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2024-11-08'::timestamp, '2024-11-14'::timestamp, 0, '2024-11-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-084-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-084-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento électrico de emergencia', 'El cliente reporta que el equipo enciende pero no acelera.', 'Realizar servicio de mantenimiento de emergencia', '2024-11-18'::timestamp, '2024-11-20'::timestamp, 12, '2024-11-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-083-24 (1164)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-083-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación del motor de arranque Volvo y el relé principal.', 'El cliente reporta que el equipo no genera señal de arranque de motor diésel y se encuentra no operativa.', 'Realizar servicio de mantenimiento de emergencia', '2024-11-13'::timestamp, '2024-12-13'::timestamp, 5, '2024-12-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1164' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-085-24 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-085-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación e instalación de soporte de bomba principal', 'El cliente reporte que el tambor de manguera no recoge la manguera extendida.', 'Realizar servicio de mantenimiento de emergencia', '2024-10-21'::timestamp, '2024-11-22'::timestamp, 8, '2024-11-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-086-24 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-086-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de réle de control para motor Volvo', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2024-11-21'::timestamp, '2024-12-06'::timestamp, 0, '2024-12-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-087-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-087-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cancelada', 'Inspección de elementos de traslación', 'El equipo A38 esta con una fuga de grasa por la cadena del lado izquierdo.', 'Realizar servicio de mantenimiento de emergencia', '2024-11-22'::timestamp, '2024-07-14'::timestamp, 6, '2024-07-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-088-24 (1665)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-088-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de botonera de control de funciones del rotor', 'El cliente reporta que la botonera que controla los movimientos del motor, se tienen que presionar los botones muy fuertemente para lograr que las funciones se activen; y en algunos momentos no funciona, interrumpiendo la operación normal del equipo', 'Realizar servicio de mantenimiento de emergencia', '2024-12-02'::timestamp, '2024-12-05'::timestamp, 6, '2024-12-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1665' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-089-24 (1566)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-089-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento de control de bomba de rotor', 'El cliente reporta que el rotor gira cuando la palanca de control está en la posicion 0 (neutral) y cuando se mueve la palanca al sentido de giro de trabajo el rotor se detiene; y finalmente cuando se mueve la palanca en sentido de giro de reversa, el rotor se mueve correctamente', 'Realizar servicio de mantenimiento de emergencia', '2024-12-02'::timestamp, '2024-12-05'::timestamp, 0, '2024-12-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1566' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-090-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-090-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación electrica', 'El equipo A55 se demora mucho en encender y su arranque es muy largo.', 'Realizar servicio de mantenimiento de emergencia', '2024-12-03'::timestamp, '2024-12-04'::timestamp, 4, '2024-12-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-091-24 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-091-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica general y puesta en marcha', 'El equipo no enciende y tiene errores presentes en la pantalla principal.', 'Realizar servicio de mantenimiento de emergencia', '2024-12-04'::timestamp, '2024-12-05'::timestamp, 0, '2024-12-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-092-24 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-092-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2024-12-05'::timestamp, '2024-12-09'::timestamp, 5, '2024-12-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-093-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-093-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y diagnóstico de bomba de rotor', 'El cliente reporta que el rotor del equipo no funciona (no se activa en ningún sentido de trabajo).', 'Realizar inspección y diagnóstico de fallas', '2024-12-05'::timestamp, '2024-12-09'::timestamp, 4, '2024-12-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-094-24 (sin máquina identificada)
  -- ASME-095-24 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-095-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sistema de AC Backhus', 'El cliente reporta que el aire acondicionado del equipo no enciende.', 'Realizar servicio de mantenimiento de emergencia', '2024-12-06'::timestamp, '2024-02-27'::timestamp, 0, '2024-02-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-096-24 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-096-24', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La maquina A55 completo las 250 horas en operación', 'Realizar servicio de mantenimiento preventivo', '2024-12-10'::timestamp, '2024-12-12'::timestamp, 3, '2024-12-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-097-24 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-097-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación sistema eléctrico de elevación de rotor', 'El rotor de la maquina 21.34 no baja y se queda arriba', 'Realizar servicio de mantenimiento de emergencia', '2024-12-10'::timestamp, '2024-12-16'::timestamp, 12, '2024-12-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-098-24 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-098-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento eléctrico de emergencia', 'El cliente reporta que el equipo no enciende el motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2024-12-12'::timestamp, '2024-12-12'::timestamp, 1, '2024-12-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-099-24 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-099-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de solenoide de corte de combustible', 'El cliente reporta que el equipo no permite el apagado del motor diésel con la llave.', 'Realizar servicio de mantenimiento de emergencia', '2024-12-12'::timestamp, '2024-12-20'::timestamp, 8, '2024-12-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-100-24 (1657)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-100-24', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de repuestos en garantía', 'El cliente ha reportado un mal funcionamiento en el apoyo del rotor.', 'Instalación de repuestos en garantía', '2024-12-18'::timestamp, '2024-12-20'::timestamp, 15, '2024-12-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1657' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-001-25 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-001-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La maquina cumplio las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-01-17'::timestamp, '2025-01-20'::timestamp, 4, '2025-01-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-002-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-002-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 875 h', 'El equipo 1281 cumplió las 875 horas.', 'Realizar servicio de mantenimiento preventivo', '2025-01-23'::timestamp, '2025-01-28'::timestamp, 4, '2025-01-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-003-25 (1690)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-003-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-01-22'::timestamp, '2025-01-27'::timestamp, 14, '2025-01-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1690' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-004-25 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-004-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento AC cargador', 'El cliente informa que no fluye suficiente aire del AC hacia la cabina.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-01-23'::timestamp, '2025-02-19'::timestamp, 4, '2025-02-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-005-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-005-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación', 'El cliente informa que la traslación de la maquina esta fallando.', 'Realizar servicio de mantenimiento de emergencia', '2025-01-23'::timestamp, '2025-03-17'::timestamp, 0, '2025-03-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-006-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-006-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 1000 h', 'El cliene reporta que el equipo cumplio con las 250 horas de trabajo del aceite de motor.', 'Realizar servicio de mantenimiento preventivo', '2025-01-20'::timestamp, '2025-04-14'::timestamp, 0, '2025-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-007-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-007-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-01-14'::timestamp, '2025-02-21'::timestamp, 18, '2025-02-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-008-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-008-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de herramientas de rotor', 'El cliente informa que la máquina presenta desgaste en las herramientas del rotor.', 'Realizar servicio de mantenimiento de emergencia', '2025-02-05'::timestamp, '2025-02-10'::timestamp, 0, '2025-02-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-009-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-009-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de herramientas de rotor', 'EL CLIENTE INFORMA QUE LAS HERRAMIENTAS DE ROTOR ESTAN DESGASTADAS.', 'Realizar servicio de mantenimiento de emergencia', '2025-02-06'::timestamp, '2025-02-10'::timestamp, 12, '2025-02-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-010-25 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-010-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo cumplio las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-02-19'::timestamp, '2025-03-07'::timestamp, 0, '2025-03-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-011-25 (sin máquina identificada)
  -- ASME-012-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-012-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-02-25'::timestamp, '2025-02-27'::timestamp, 5, '2025-02-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-013-25 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-013-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina cumplió el tiempo necesario con el aceite de motor.', 'Realizar servicio de mantenimiento preventivo', '2025-03-03'::timestamp, '2025-04-14'::timestamp, 12, '2025-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-014-25 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-014-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y cambio de sello para eje de motor de rotor', 'La maquina presenta una fuga de aceite hidráulico en el sello para el eje del motor de rotor, los operarios evidencian que la máquina se apaga después de un tiempo de trabajo.', 'Realizar servicio de mantenimiento de emergencia', '2025-02-28'::timestamp, '2025-04-14'::timestamp, 7, '2025-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-015-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-015-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina requiere cambio de aceite.', 'Realizar servicio de mantenimiento preventivo', '2025-03-07'::timestamp, '2025-03-10'::timestamp, 6, '2025-03-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-016-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-016-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento AC de la máquina.', 'El cliente informa que el compresor no esta funcionando correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2025-03-07'::timestamp, '2025-03-10'::timestamp, 25, '2025-03-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-017-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-017-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Visita de inspección', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-03-05'::timestamp, '2025-03-25'::timestamp, 0, '2025-03-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-018-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-018-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica en sistema de arranque de motor diésel Volvo', 'El equipo 1281 presenta fallas en el arranque y en ocasiones no enciende.', 'Realizar servicio de mantenimiento de emergencia', '2025-03-13'::timestamp, '2025-03-18'::timestamp, 6, '2025-03-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-019-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-019-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 875 horas', 'La maquina presenta fallos en la hora de trabajo, se inicia una pila de trabajo y baja las revoluciones del motor diésel conjunto con la velocidad del rotor.', 'Realizar servicio de mantenimiento de emergencia', '2025-03-13'::timestamp, '2025-03-25'::timestamp, 6, '2025-03-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-020-25 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-020-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo cumplió las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-03-19'::timestamp, '2025-03-25'::timestamp, 0, '2025-03-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-021-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-021-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Visita de inspección', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-03-14'::timestamp, '2025-03-25'::timestamp, 6, '2025-03-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-022-25 (1665)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-022-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de tarjeta de controlador por garantía', 'El cliente reporta que justo después de realizar el arranque del motor diésel, este se apaga y se muestran varios errores en la pantalla. Estos errores se borran al apagar completamente el equipo, pero el comportamiento se repite y no se puede operar el equipo.', 'Realizar servicio de mantenimiento de emergencia', '2025-03-17'::timestamp, '2025-03-27'::timestamp, 10, '2025-03-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1665' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-023-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-023-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de alimentación de combustible Backhus', 'El cliente reporta que el motor diésel no puede ser acelerado a más de 1700 RPM. Esto evita que la máquina opere correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2025-03-28'::timestamp, '2025-03-31'::timestamp, 10, '2025-03-31'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-024-25 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-024-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de alimentación de combustible Backhus', 'El cliente reporta que la máquina pierde potencia y se apaga durante el volteo de las pilas.', 'Realizar servicio de mantenimiento de emergencia', '2025-04-02'::timestamp, '2025-04-14'::timestamp, 0, '2025-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-025-25 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-025-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Recuperación de comunicación electrónica en Backhus A55', 'El cliente reporta que la máquina muestra una falla de comunicación, que se puede observar en la pantalla debido a que el motor diésel se puede encender, pero en la pantalla no se observa ninguna información de los sensores, y tampoco se pueden operar el rotor ni la traslación. La máquina está detenida.', 'Realizar servicio de mantenimiento de emergencia', '2025-04-04'::timestamp, '2025-04-04'::timestamp, 3, '2025-04-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-026-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-026-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de alimentación de combustible Backhus', 'El cliente reporta que el motor diésel la máquina se apagó de repente y no volvió a encender. La máquina tiene señal de arranque pero el motor no enciende.', 'Realizar servicio de mantenimiento de emergencia', '2025-04-09'::timestamp, '2025-04-10'::timestamp, 2, '2025-04-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-027-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-027-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina 1282 completo las horas de trabajo para su cambio de aceite y filtros.', 'Realizar servicio de mantenimiento preventivo', '2025-04-10'::timestamp, '2025-04-11'::timestamp, 5, '2025-04-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-028-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-028-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que la máquina presenta problemas durante el trabajo en las pilas, las velocidad del motor diésel baja a 1500 RPM y no funciona el rotor.', 'Realizar servicio de mantenimiento preventivo', '2025-04-10'::timestamp, '2025-04-14'::timestamp, 4, '2025-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-029-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-029-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo cumplió las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-04-29'::timestamp, '2025-04-30'::timestamp, 5, '2025-04-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-030-25 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-030-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', NULL, 'Realizar servicio de balanceo dinámico', '2025-05-02'::timestamp, '2025-06-16'::timestamp, 0, '2025-06-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-031-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-031-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de emergencia problemas con combustible.', 'La máquina 1282 presenta problemas a la hora de trabajar en las pilas, las revoluciones del motor Diesel disminuyen hasta 1500 y no vuelven a subir, la maquina se apaga constantemente y no suben las rpm.', 'Realizar servicio de mantenimiento de emergencia', '2025-05-06'::timestamp, '2025-05-07'::timestamp, 4, '2025-05-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-032-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-032-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de emergencia fallas electricas.', 'La máquina 1281 no enciende y sus botones no funcionan', 'Realizar servicio de mantenimiento de emergencia', '2025-05-06'::timestamp, '2025-05-07'::timestamp, 5, '2025-05-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-033-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-033-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de cableado solenoides de traslación y rotor', 'El cliente reporta que ni la traslación ni el rotor del equipo funcionan, y se observa el error "84" en la pantalla.', 'Realizar servicio de mantenimiento de emergencia', '2025-05-07'::timestamp, '2025-05-08'::timestamp, 6, '2025-05-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-034-25 (743)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-034-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección previa de tambor de manguera HD Backhus', 'Estado actual del tambor de Mayagüez, revisión antes de reparación.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-05-09'::timestamp, '2025-05-16'::timestamp, 0, '2025-05-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '743' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-035-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-035-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de alimentación', 'El cliente informa que las revoluciones del motor diésel de la máquina no suben.', 'Realizar servicio de mantenimiento de emergencia', '2025-05-10'::timestamp, '2025-05-16'::timestamp, 3, '2025-05-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-036-25 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-036-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de A-C', 'El cliente informa que el A/C de la máquina no funciona correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2025-04-28'::timestamp, '2025-05-28'::timestamp, 70, '2025-05-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-037-25 (442 HD)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-037-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de emergencia al tambor de manguera', 'El cliente informa que la máquina no esta recogiendo la manguera rápidamente', 'Realizar servicio de mantenimiento de emergencia', '2025-04-23'::timestamp, '2025-06-16'::timestamp, 4, '2025-06-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '442 HD' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-038-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-038-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica en sensores e inspección electrónica en computadora (ECM) de motor diésel', 'El cliente informa que las revoluciones del motor diésel no se dejan controlar, están bloqueadas a 1000 RPM, esto evita que el equipo se pueda operar.', 'Realizar servicio de mantenimiento de emergencia', '2025-05-08'::timestamp, '2025-05-22'::timestamp, 14, '2025-05-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-039-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-039-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Recuperación de comunicación electrónica en Backhus B55', 'El equipo no se puede encender y muestra un error de parada de emergencia y de asiento del operador en la pantalla. El equipo no está operativo.', 'Realizar servicio de mantenimiento de emergencia', '2025-05-30'::timestamp, '2025-05-30'::timestamp, 0, '2025-05-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-040-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-040-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de elementos de traslación', 'El cliente reporta que la cadena del lado izquierdo del equipo no mantiene la tensión y no se puede operar de manera óptima.', 'Realizar servicio de mantenimiento de emergencia', '2025-06-05'::timestamp, '2025-06-06'::timestamp, 5.5, '2025-06-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-041-25 (810)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-041-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y capacitación de elementos de traslación e instalación de bomba de traslación tándem.', NULL, 'Realizar servicio de mantenimiento correctivo', '2025-05-26'::timestamp, '2025-06-09'::timestamp, 0, '2025-06-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '810' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-042-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-042-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El equipo cumplió las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-06-06'::timestamp, '2025-06-13'::timestamp, 0, '2025-06-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-043-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-043-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Revisión de motor radial para rotor Backhus', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-06-10'::timestamp, '2025-06-11'::timestamp, 0, '2025-06-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-044-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-044-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sensor de temperatura y programación de controlador (ECM) de motor diésel', 'El cliente informa que el equipo presenta la misma falla de control de las revoluciones del motor diésel que presentó el mes de mayo.', 'Realizar servicio de mantenimiento de emergencia', '2025-06-12'::timestamp, '2025-06-12'::timestamp, 0, '2025-06-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-045-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-045-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Instalación de elementos de traslación', 'La maquina 1282 presenta fallas de traslación, la cadena del lado izquierdo se encuentra dañada, el sprocket tiene dientes fracturados, la rueda guía esta con mucho desgaste, el gato actuador se encuentra operando en falla y roto y sus rodillos están desgastados. El sprocket del lado derecho de la máquina se encuentra con dientes despicados y esta operando en falla.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-06-12'::timestamp, '2025-06-25'::timestamp, 0, '2025-06-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-046-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-046-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Recuperación de función de elevación en palaguía izquierda', 'El cliente reporta que la palaguía del lado izquierdo no mantiene su posición elevada.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-06-13'::timestamp, '2025-06-16'::timestamp, 0, '2025-06-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-047-25 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-047-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina cumplió el tiempo requerido de trabajo de aceite de motor', 'Realizar servicio de mantenimiento preventivo', '2025-06-18'::timestamp, '2025-06-25'::timestamp, 7, '2025-06-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-048-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-048-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina cumplió las 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-06-26'::timestamp, '2025-06-27'::timestamp, 0, '2025-06-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-049-25 (1200)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-049-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'INSPECCIÓN DE VOLTEADORA DE COMPOSTAJE BACKHUS A75', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-06-25'::timestamp, '2025-07-08'::timestamp, 13, '2025-07-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1200' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-050-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-050-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de manguera de palaguía Backhus', 'Una de las mangueras que alimenta el actuador de la palaguía izquierda esta reventada en su cuerpo por esto ha perdido aceite hidráulico y se apaga.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-01'::timestamp, '2025-09-16'::timestamp, 0, '2025-09-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-051-25 (17 55 AGROSUPER)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-051-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'INSPECCIÓN DE VOLTEADORAS DE COMPOSTAJE BACKHUS 17.55', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-06-27'::timestamp, '2025-07-08'::timestamp, 0, '2025-07-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '17 55 AGROSUPER' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-052-25 (848)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-052-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de conector de motor diésel e instalación de alternador Backhus', 'El cliente informa que la máquina esta quemando un fusible y ocurrio un corto en las lineas de carga del alternador', 'Revisar/corregir conexiones eléctricas del equipo', '2025-07-09'::timestamp, '2025-08-26'::timestamp, 4, '2025-08-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '848' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-053-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-053-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de tornillería de sprocket de traslación Backhus', 'La máquina se encuentra sin operación debido a los tornillos del sprocket de lado izquierdo, ya que están fracturados.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-08'::timestamp, '2025-07-29'::timestamp, 0, '2025-07-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-054-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-054-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de sellos para eje de motor de rotor', 'El cliente reporta que el motor del rotor presenta una fuga de aceite hidráulico por el eje de acople.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-09'::timestamp, '2025-07-09'::timestamp, 0, '2025-07-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-055-25 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-055-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de sensores Backhus', NULL, 'Realizar instalación de repuestos requeridos en el equipo', '2025-07-22'::timestamp, '2025-07-22'::timestamp, 0, '2025-07-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-056-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-056-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación y mantenimiento de aire acondicionado y tubo de escape, montaje de cadena de traslación', 'La máquina 1281 no tiene aire acondicionado y su cadena izquierda se encuentra operando en falla.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-11'::timestamp, '2025-07-29'::timestamp, 0, '2025-07-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-057-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-057-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de tubo de escape del motor Diesel.', 'La máquina presenta una falla en el codo de escape del motor Diesel debido a la corrosión y deterioro de la pieza.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-23'::timestamp, '2025-08-05'::timestamp, 0, '2025-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-058-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-058-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento del aire acondicionado, y reparación de la grasera de la cadena de traslación izquierda.', 'La cabina se esta llenando de polvo que sale por la ventilación del aire acondicionado y la grasera del lado izquierdo de la cadena de traslación esta dañada.', 'Realizar servicio de mantenimiento de emergencia', '2025-07-30'::timestamp, '2025-08-05'::timestamp, 0, '2025-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-059-25 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-059-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de rotor Backhus', NULL, 'Realizar servicio de mantenimiento de emergencia', '2025-07-24'::timestamp, '2025-09-16'::timestamp, 0, '2025-09-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-060-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-060-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'Mantenimiento preventivo de 250 horas de operación', 'Realizar servicio de mantenimiento preventivo', '2025-07-30'::timestamp, '2025-08-05'::timestamp, 0, '2025-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-061-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-061-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección, mantenimiento y arreglo de fuga de agua por líneas de aire acondicionado.', 'La máquina 1281 presenta una fuga de agua en una de las salidas del aire acondicionado y la cadena de traslación (lado derecho)', 'Realizar servicio de mantenimiento de emergencia', '2025-07-31'::timestamp, '2025-08-05'::timestamp, 0, '2025-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-062-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-062-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sensor de temperatura y programación de controlador (ECM) de motor diésel', 'El cliente informa que el equipo presenta la misma falla de control de las revoluciones del motor diésel que presentó el mes de junio.', 'Realizar servicio de mantenimiento de emergencia', '2025-08-05'::timestamp, '2025-08-05'::timestamp, 0, '2025-08-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-063-25 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-063-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento HD', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-08-04'::timestamp, '2025-08-04'::timestamp, 0, '2025-08-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-064-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-064-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspecciones sistema de AC', 'El cliente reporta que el aire acondicionado de la máquina no funciona, debido a que no sale aire frío por las líneas.', 'Realizar servicio de mantenimiento de emergencia', '2025-08-01'::timestamp, '2025-09-16'::timestamp, 0, '2025-09-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-065-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-065-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento y reparación de sistemas hidráulico y eléctrico', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2025-08-05'::timestamp, '2025-08-26'::timestamp, 0, '2025-08-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-066-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-066-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'La máquina cumplio horas de uso en filtros y aceites', 'Realizar servicio de mantenimiento preventivo', '2025-08-09'::timestamp, '2025-08-11'::timestamp, 3, '2025-08-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-067-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-067-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación correctiva de bomba de refrigerante', 'El cliente informa aumento en la temperatura del refrigerante y posible falla de la bomba de refrigerante del motor diesel.', 'Realizar servicio de mantenimiento de emergencia', '2025-08-09'::timestamp, '2025-08-11'::timestamp, 4, '2025-08-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-068-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-068-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de conectores de controlador para motor Diésel', 'El cliente reporta que la máquina presenta fallas con las revoluciones del motor y pierde potencia.', 'Realizar servicio de mantenimiento de emergencia', '2025-08-19'::timestamp, '2025-08-26'::timestamp, 0, '2025-08-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-069-25 (1488)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-069-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección sistema de comunicación inalámbrica HD', 'El equipo presenta un fallo en la comunicación inalámbrica entre la volteadora y el tambor de manguera, la cual se presenta en ciertos lugares de la planta.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-08-21'::timestamp, '2025-08-26'::timestamp, 3, '2025-08-26'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1488' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-070-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-070-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento del sistema eléctrico del motor diésel', 'El cliente reporta que la máquina pierde potencia a la hora de trabajar, las revoluciones empiezan a caer después de entrar a la pila y no se mantienen a más de 1500 rpm.', 'Realizar servicio de mantenimiento de emergencia', '2025-08-25'::timestamp, '2025-09-01'::timestamp, 0, '2025-09-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-071-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-071-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Cambio de filtros de combustible y limpieza de tanque de ACPM', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-08-25'::timestamp, '2025-09-01'::timestamp, 0, '2025-09-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-072-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-072-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo y limpieza de conexiones eléctricas del trablero principal', 'La maquina pierde potencia a la hora de trabajar', 'Realizar servicio de mantenimiento preventivo', '2025-08-28'::timestamp, '2025-08-29'::timestamp, 0, '2025-08-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-073-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-073-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 125 h', 'El cliente informa que la máquina cumplió horas para mantenimiento preventivo.', 'Realizar servicio de mantenimiento preventivo', '2025-08-28'::timestamp, '2025-09-03'::timestamp, 4, '2025-09-03'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-074-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-074-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento electrico y puesta en marcha', NULL, 'Realizar servicio de mantenimiento de emergencia', '2025-09-05'::timestamp, '2025-09-08'::timestamp, 0, '2025-09-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-075-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-075-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento eléctrico de conectores Backhus A55', 'Se le ha realizado mantenimiento eléctrico preventivo a la máquina, la cual queda operativa al final de cada visita', 'Realizar servicio de mantenimiento preventivo', '2025-09-03'::timestamp, '2025-09-16'::timestamp, 0, '2025-09-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-076-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-076-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación de cadena de traslación Backhus B55 1282', 'El cliente reporta que la máquina presenta un daño en el pin maestro de la cadena de traslación derecha y la correa de distribución esta mala y desgastada.', 'Realizar servicio de mantenimiento de emergencia', '2025-09-11'::timestamp, '2025-09-15'::timestamp, 0, '2025-09-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-077-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-077-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento sistema de combustible Backhus', 'El cliente reporta que la máquina presenta problemas en las rpm del motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2025-09-11'::timestamp, '2025-09-16'::timestamp, 0, '2025-09-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-078-25 (1167)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-078-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Determinar el valor de mercado actual de una volteadora de compostaje Backhus', NULL, 'Para el avaluó se tienen en cuenta los elementos que integran el valor de un activo, como son: * Edad, Vida útil.  * Estado de conservación (tipo de mantenimiento, condiciones físicas y de almacenamiento).  * Factores de comercialización.', '2025-09-12'::timestamp, '2025-09-19'::timestamp, 1, '2025-09-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1167' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-079-25 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-079-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de Joystick de traslación.', 'El cliente informa que la maquina viene presentando problemas de traslación seguidos, a la hora de realizar trabajos en las pilas se apagó y no volvió a encender.', 'Realizar servicio de mantenimiento de emergencia', '2025-09-22'::timestamp, '2025-09-29'::timestamp, 0, '2025-09-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-080-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-080-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que la maquina cumplio las 250 horas de operación.', 'Realizar servicio de mantenimiento preventivo', '2025-10-01'::timestamp, '2025-10-02'::timestamp, 4, '2025-10-02'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-081-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-081-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de reductor de traslación derecho', 'El cliente reporta que la maquina se quedo sin traslación.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-01'::timestamp, '2025-10-22'::timestamp, 0, '2025-10-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-082-25 (sin máquina identificada)
  -- ASME-083-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-083-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspecciones visuales y revisión de cabina', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-10-07'::timestamp, '2025-10-10'::timestamp, 0, '2025-10-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-084-25 (R55 1)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-084-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica bomba de traslación', 'La maquina presenta fallos intermitentes en las funciones de traslación y giro. El operador reporta que, al intentar salir de la pila, la máquina no respondía adecuadamente a las indicaciones del joystick.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-08'::timestamp, '2025-10-15'::timestamp, 0, '2025-10-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = 'R55 1' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-085-25 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-085-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspecciones visuales y reparación de cableado', 'El cliente reporta que el cableado de lo sensores de traslación y recoger manguera se dañaron y enredaron entre sí.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-10-09'::timestamp, '2025-10-15'::timestamp, 0, '2025-10-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- IM2509085-0 (1719)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2509085-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-10-09'::timestamp, '2025-10-13'::timestamp, 0, '2025-10-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1719' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-086-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-086-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de sistema de comunicación Volvo', 'El cliente reporta que la máquina detuvo su operación y generó un código de falla durante la fase de encendido/pre-operación.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-14'::timestamp, '2025-10-17'::timestamp, 0, '2025-10-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-087-25 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-087-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección sistema eléctrico de traslación', 'El cliente reporta que el equipo no realiza el desplazamiento de un lado de la máquina.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-10-15'::timestamp, '2025-10-16'::timestamp, 0, '2025-10-16'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-088-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-088-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección e instalación de rotor A50', 'El cliente informa que el rotor no encaja en el túnel de la máquina, indicando que las dimensiones suministradas no son compatibles con el espacio disponible.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-16'::timestamp, '2025-10-29'::timestamp, 0, '2025-10-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-089-25 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-089-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de velocidad de rotor y RPM del motor Diesel', 'El cliente reporta problemas de estabilidad en las RPM del motor diésel y un funcionamiento incorrecto en las revoluciones del rotor.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-17'::timestamp, '2025-10-29'::timestamp, 0, '2025-10-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-090-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-090-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección sistema eléctrico de sensores de rotor', 'El cliente reporta que el equipo tiene un daño en el cableado que entra al rotor se encuentra dañado', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-10-20'::timestamp, '2025-10-21'::timestamp, 0, '2025-10-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-092-25 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-092-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', 'El cliente reporta que la cabina de la máquina está vibrando mucho y lo afecta durante la operación de la máquina.', 'Realizar servicio de balanceo dinámico', '2025-10-21'::timestamp, '2025-10-29'::timestamp, 0, '2025-10-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-093-25 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-093-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de arnés eléctrico de sensores de rotor', 'El cableado de velocidad y temperatura del rotor esta fallando', 'Realizar servicio de mantenimiento de emergencia', '2025-10-22'::timestamp, '2025-10-30'::timestamp, 0, '2025-10-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-094-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-094-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación (Reductor)', 'Cambio de reductor veolia', 'Realizar servicio de mantenimiento de emergencia', '2025-10-23'::timestamp, '2025-10-30'::timestamp, 0, '2025-10-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-095-25 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-095-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'REPARACIÓN ELÉCTRICA CONECTORES BACKHUS A50', 'El cliente reporta que no funciona el rotor, debido a que las rpm no son estables y no trabaja a la hora de ingresar a la pila.', 'Realizar servicio de mantenimiento de emergencia', '2025-10-27'::timestamp, '2025-10-31'::timestamp, 0, '2025-10-31'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-096-25 (1488)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-096-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y cambio de sensor de traslación Backhus A55', 'El cliente reporta que el equipo no controla adecuadamente el avance, dificultando la operación.', 'Realizar servicio de mantenimiento de emergencia', '2025-11-11'::timestamp, '2025-11-11'::timestamp, 0, '2025-11-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1488' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-097-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-097-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-10-28'::timestamp, '2025-11-28'::timestamp, 0, '2025-11-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: ASME-091-25 (sin máquina identificada)
  -- ASME-098-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-098-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación sistema AC', NULL, 'Realizar servicio de mantenimiento de emergencia', '2025-10-31'::timestamp, '2025-11-19'::timestamp, 0, '2025-11-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-099-25 (1105)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-099-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Suministro e instalación de bomba de refrigerante Volvo', NULL, 'Realizar servicio de mantenimiento de emergencia', '2025-10-30'::timestamp, '2025-11-13'::timestamp, 0, '2025-11-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1105' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-100-25 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-100-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Disminuir las vibraciones causadas por el rotor en funcionamiento.', 'El cliente reporta que la cabina de la máquina está vibrando mucho y lo afecta durante la operación de la máquina.', 'Realizar servicio de balanceo dinámico', '2025-11-05'::timestamp, '2025-11-19'::timestamp, 0, '2025-11-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-101-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-101-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 2000 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-11-06'::timestamp, '2025-11-28'::timestamp, 0, '2025-11-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-102-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-102-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 2000 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-11-12'::timestamp, '2025-11-19'::timestamp, 0, '2025-11-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-103-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-103-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de compresor de AC', 'El cliente reporta que el sistema de aire acondicionado del equipo no funciona.', 'Realizar servicio de mantenimiento de emergencia', '2025-11-18'::timestamp, '2025-11-28'::timestamp, 0, '2025-11-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-104-25 (1512)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-104-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica de tambor de manguera Backhus', 'El cliente reporta que motor eléctrico del tambor se apaga durante la operación cada vez que el equipo presenta movimientos de traslación, activando el indicador de paradas de emergencia.', 'Realizar servicio de mantenimiento de emergencia', '2025-11-19'::timestamp, '2025-11-19'::timestamp, 0, '2025-11-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1512' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-105-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-105-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-11-19'::timestamp, '2025-11-28'::timestamp, 0, '2025-11-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-106-25 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-106-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Reparación sistema AC', 'El cliente reporta que el sistema de aire acondicionado del equipo tiene una fuga de gas y no funciona correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2025-11-20'::timestamp, '2025-12-01'::timestamp, 0, '2025-12-01'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-107-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-107-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 500 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-11-13'::timestamp, '2025-11-28'::timestamp, 0, '2025-11-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-108-25 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-108-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Garantía longitud de manguera Backhus HD 90 20 S', 'El cliente reporta que el tambor no extiende la longitud de manguera esperada (y promocionada por Eggersmann) de 200 m, logrando sólo una longitud extendida de 185 m. Debido a que la configuración de la planta de compostaje (longitud de pilas) es de 200 m, el tambor no se puede utilizar.', 'Realizar servicio de mantenimiento de garantía', '2025-11-25'::timestamp, '2025-11-27'::timestamp, 0, '2025-11-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-109-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-109-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'LIMPIEZA DE TANQUE DE COMBUSTIBLE B55 1281', NULL, 'Realizar servicio de mantenimiento de emergencia', '2025-12-05'::timestamp, '2025-12-11'::timestamp, 0, '2025-12-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-110-25 (1724)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-110-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento Backhus A45 1724', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-12-10'::timestamp, '2025-12-12'::timestamp, 0, '2025-12-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1724' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-111-25 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-111-25', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Traslado de Backhus A38 a planta Pradera', NULL, 'Realizar servicio de comisionamiento/entrega', '2025-12-11'::timestamp, '2025-12-22'::timestamp, 0, '2025-12-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-112-25 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-112-25', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'INSPECCIÓN DE VOLTEADORA DE COMPOSTAJE BACKHUS A55', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2025-12-15'::timestamp, '2025-12-17'::timestamp, 0, '2025-12-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-114-25 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-114-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Instalación de bomba de refrigerante Backhus', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-12-22'::timestamp, '2025-12-24'::timestamp, 0, '2025-12-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- ASME-113-25 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'ASME-113-25', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Limpieza de tanque de aceite hidráulico', NULL, 'Realizar servicio de mantenimiento preventivo', '2025-12-22'::timestamp, NULL, 7, '2025-12-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601001-3 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601001-3', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de emergencia del aire acondicionado.', 'El cliente reporta que el sistema del aire acondicionado no funciona', 'Realizar servicio de mantenimiento de emergencia', '2026-01-14'::timestamp, '2026-01-19'::timestamp, 22, '2026-01-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601002-0 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601002-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Alineación de rodillos HD', 'El cliente reporta que el tambor no mantiene el paso de la manguera durante el proceso de recoger manguera, generando que la manguera se desplace hacia el lado del motorreductor y se descarrila la manguera.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-01-19'::timestamp, '2026-01-22'::timestamp, 0, '2026-01-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601003-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601003-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de elementos de traslación', 'El cliente reporta que la máquina quedó inmovilizada debido a una falla en el tren de rodaje del lado derecho.', 'Realizar servicio de mantenimiento de emergencia', '2026-01-21'::timestamp, '2026-01-23'::timestamp, 0, '2026-01-23'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601004-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601004-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Intercambio de puerta del lado del conductor', 'El cliente reporta ruptura en el acrílico de la puerta de la cabina.', 'Realizar servicio de mantenimiento de emergencia', '2026-01-21'::timestamp, '2026-01-23'::timestamp, 0, '2026-01-23'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601005-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601005-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que se bajan las RPM, pero son debido a la acción en la operación.', 'Realizar servicio de mantenimiento preventivo', '2026-01-26'::timestamp, '2026-01-28'::timestamp, 0, '2026-01-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2601006-0 (1724)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2601006-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 50h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-01-27'::timestamp, '2026-02-04'::timestamp, 0, '2026-02-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1724' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602007-0 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602007-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Cambio de bloque de control y actuadores de subir y bajar rotor', NULL, 'Realizar servicio de mantenimiento de emergencia', '2026-02-03'::timestamp, '2026-02-05'::timestamp, 8, '2026-02-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602008-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602008-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de kit de filtro de aire de admisión y tapón de reductor de traslación', NULL, 'Realizar servicio de mantenimiento de emergencia', '2026-02-10'::timestamp, '2026-02-12'::timestamp, 0, '2026-02-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602009-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602009-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Retiro de cadena, rueda tensora y gato tensor. Instalación de la puerta de Acrílico', 'El cliente reporta que el equipo tiene problemas en el sistema de traslación y no se puede desplazar.', 'Realizar servicio de mantenimiento de emergencia', '2026-02-10'::timestamp, '2026-02-12'::timestamp, 0, '2026-02-12'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602010-0 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602010-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema CleanFix para Backhus 17.55', 'El cliente reporta que el ventilador del radiador del refrigerante no realiza su ciclo normal de limpieza (cambio de sentido de las aspas).', 'Realizar servicio de mantenimiento de emergencia', '2026-02-13'::timestamp, '2026-02-19'::timestamp, 0, '2026-02-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602011-0 (1167)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602011-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo - Puesta en marcha', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-01-30'::timestamp, '2026-03-17'::timestamp, 0, '2026-03-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1167' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602012-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602012-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación (cadena, rueda tensora y actuador tensor)', 'Se realiza la visita para concluir el problema de descarrilamiento presentado en el informe IM2602009-0.', 'Realizar servicio de mantenimiento de emergencia', '2026-02-23'::timestamp, '2026-02-25'::timestamp, 0, '2026-02-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2602013-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2602013-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento del sistema del aire acondicionado - 1282', 'El cliente indica que el aire acondicionado de la máquina no funciona correctamente', 'Realizar servicio de mantenimiento de emergencia', '2026-02-23'::timestamp, '2026-02-25'::timestamp, 0, '2026-02-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603014-0 (1167)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603014-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo 50 h', 'El operario reporta que el equipo presenta una fuga de refrigerante en el radiador, además de algunas fugas de aceite hidráulico; también se presentaron inconvenientes eléctricos en la operación del rotor.', 'Realizar servicio de mantenimiento preventivo', '2026-02-25'::timestamp, '2026-03-17'::timestamp, 0, '2026-03-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1167' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603015-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603015-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h - 1282', 'Se realiza la inspección proyectada para las 5.000 h', 'Realizar servicio de mantenimiento preventivo', '2026-03-06'::timestamp, '2026-03-10'::timestamp, 0, '2026-03-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603016-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603016-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos AC y alternador Backhus B55 1281', 'Se reportó que el sistema del aire acondicionado estaba presentando fallas.', 'Realizar servicio de mantenimiento de emergencia', '2026-03-07'::timestamp, '2026-03-10'::timestamp, 0, '2026-03-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603017-0 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603017-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de sistema eléctrico de motor de arranque Volvo', 'El cliente reporta que el equipo no realiza el arranque del motor diésel y tiene presente errores de motor.', 'Realizar servicio de mantenimiento de emergencia', '2026-03-09'::timestamp, '2026-03-10'::timestamp, 0, '2026-03-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603018-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603018-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo 1000 h', 'El cliente reporta fallo del evaporador y el reporte de programación del mantenimiento preventivo.', 'Realizar servicio de mantenimiento preventivo', '2026-03-10'::timestamp, '2026-03-19'::timestamp, 0, '2026-03-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603019-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603019-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de evaporador de AC', 'La válvula de expansión del sistema de aire acondicionado no funciona apropiadamente.', 'Realizar servicio de mantenimiento de emergencia', '2026-03-18'::timestamp, '2026-03-24'::timestamp, 0, '2026-03-24'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603020-0 (915)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603020-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección del sistema AC Backhus 17.50', 'El cliente reporta que el sistema del A.C funciona de manera deficiente', 'Realizar servicio de mantenimiento de emergencia', '2026-03-17'::timestamp, '2026-03-19'::timestamp, 6, '2026-03-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '915' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603021-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603021-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento garantía aire acondicionado 1281', 'El cliente reporta que hay fuga de aceite procedente del aire', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-03-12'::timestamp, '2026-04-06'::timestamp, 0, '2026-04-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603022-0 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603022-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Adaptación de tanque de aceite hidráulico', 'El cliente reporta que la instalación del tanque de aceite hidráulico tiene problemas durante la operación, evidenciados en fugas de aceite hidráulico por el respirador del tanque y/o descensos importantes en el nivel de aceite.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-03-13'::timestamp, '2026-03-31'::timestamp, 0, '2026-03-31'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603023-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603023-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Realizar el servicio de inspección y mantenimiento de emergencia - 1281', 'El cliente reporta que la máquina presenta códigos de error y el aceite hidráulico presenta contaminación', 'Realizar servicio de mantenimiento de emergencia', '2026-03-26'::timestamp, '2026-03-30'::timestamp, 0, '2026-03-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603024-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603024-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos del AC Backhus 1282', 'El cliente reporta que el aire de la máquina ya no opera correctamente', 'Realizar servicio de mantenimiento de emergencia', '2026-03-26'::timestamp, '2026-03-30'::timestamp, 0, '2026-03-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2603025-0 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2603025-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de encendido eléctrico', 'El cliente reporta que el equipo no enciende el motor eléctrico.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-03-30'::timestamp, '2026-03-31'::timestamp, 0, '2026-03-31'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604026-0 (1706)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604026-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de arrancador suave', NULL, 'Revisar/corregir conexiones eléctricas del equipo', '2026-04-09'::timestamp, '2026-04-10'::timestamp, 0, '2026-04-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1706' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604027-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604027-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h - 1281', 'El cliente reporta que la máquina presenta contaminación en el aceite hidráulico', 'Realizar servicio de mantenimiento preventivo', '2026-04-09'::timestamp, '2026-04-13'::timestamp, 0, '2026-04-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604028-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604028-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de sistema AC - Cargador SEM', 'El cliente reporta que el sistema del aire acondicionado del cargador no funciona correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2026-04-09'::timestamp, '2026-04-14'::timestamp, 0, '2026-04-14'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604029-0 (1512)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604029-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'INSPECCIÓN ELÉCTRICA Y PUESTA EN MARCHA BACKHUS HD 90 20S', 'El cliente reporta que el equipo no enciende el motor eléctrico.', 'Realizar servicio de mantenimiento de emergencia', '2026-04-21'::timestamp, '2026-04-21'::timestamp, 0, '2026-04-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1512' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604030-0 (1167)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604030-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento - Entrega', NULL, 'Realizar servicio de comisionamiento/entrega', '2026-04-22'::timestamp, '2026-04-23'::timestamp, 8, '2026-04-23'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1167' LIMIT 1;
  v_count := v_count + 1;
  -- IM2604031-0 (105980)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2604031-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Configuración de bombas de traslación', 'El cliente reporta que después de realizar un mantenimiento al sistema hidráulico, la traslación del equipo se encuentra desconfigurada y no se logra el desplazamiento adecuado del equipo.', 'Realizar servicio de mantenimiento de emergencia', '2026-04-27'::timestamp, '2026-04-28'::timestamp, 3.5, '2026-04-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '105980' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605032-1 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605032-1', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección errores de comunicación', 'El cliente reporta que el equipo no enciende y presenta errores de comunicación con la computadora del motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2026-04-29'::timestamp, '2026-05-04'::timestamp, 0, '2026-05-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605033-0 (1724)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605033-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que el aire acondicionado no esta operando de manera correcta.', 'Realizar servicio de mantenimiento preventivo', '2026-05-05'::timestamp, '2026-05-06'::timestamp, 0, '2026-05-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1724' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605034-0 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605034-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-05-06'::timestamp, '2026-05-11'::timestamp, 0, '2026-05-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605035-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605035-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de sistema de AC', 'El cliente reporte que el sistema del AC esta presentando fallas en la operación y algunos elementos del sistema necesitan reposición.', 'Realizar servicio de mantenimiento correctivo', '2026-04-29'::timestamp, '2026-06-05'::timestamp, 0, '2026-06-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605036-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605036-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección y recarga de sistema de AC', 'El cliente reporta que el sistema del AC del equipo no enfría la cabina lo suficiente para operar de una forma cómoda.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-05-07'::timestamp, '2026-05-08'::timestamp, 0, '2026-05-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605037-0 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605037-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica y puesta en marcha de volteadora Backhus', 'El cliente reporta que el equipo muestra errores de calentamiento en la pantalla y no se puede encender el motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2026-05-14'::timestamp, '2026-05-22'::timestamp, 4, '2026-05-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- IM2605038-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2605038-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que el aire acondicionado no funciona de manera óptima.', 'Realizar servicio de mantenimiento preventivo', '2026-05-26'::timestamp, '2026-05-29'::timestamp, 0, '2026-05-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2606039-0 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2606039-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sensor de velocidad de traslación', 'El cliente reporta que el equipo está desplazándose más en un sentido, generando que se atraviese durante la operación/traslación. Este comportamiento sólo lo pueden corregir al reiniciar el equipo.', 'Realizar servicio de mantenimiento de emergencia', '2026-06-01'::timestamp, '2026-06-03'::timestamp, 2, '2026-06-03'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- IM2606040-1 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2606040-1', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica de sistema de comunicación', 'El cliente reporta que el equipo presenta una falla de comunicación en su red interna.', 'Realizar servicio de mantenimiento de emergencia', '2026-06-05'::timestamp, '2026-06-09'::timestamp, 0, '2026-06-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- IM2606041-1 (1556)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2606041-1', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección eléctrica de sistema de comunicación', 'El cliente reporta que el equipo presenta una falla de comunicación en su red interna.', 'Realizar servicio de mantenimiento de emergencia', '2026-06-04'::timestamp, '2026-06-09'::timestamp, 0, '2026-06-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1556' LIMIT 1;
  v_count := v_count + 1;
  -- IM2606042-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2606042-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Revisión del drenaje del aire acondicionado.', 'El cliente reporta que la máquina estaba filtrando agua en la cabina', 'Realizar servicio de mantenimiento de emergencia', '2026-06-03'::timestamp, '2026-06-10'::timestamp, 0, '2026-06-10'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2606043-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2606043-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Inspección del aire del cargador', 'El cliente reporta que la máquina estaba filtrando agua en la cabina', 'Realizar servicio de mantenimiento preventivo', '2026-06-03'::timestamp, '2026-06-17'::timestamp, 0, '2026-06-17'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2607044-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2607044-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h - 1281', 'El cliente reporta fuga de aceite en el reductor del lado izquierdo.', 'Realizar servicio de mantenimiento preventivo', '2026-07-01'::timestamp, '2026-07-07'::timestamp, 0, '2026-07-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2607045-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2607045-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de botonera de comunicación.', NULL, 'Realizar servicio de mantenimiento de emergencia', '2026-07-01'::timestamp, '2026-07-08'::timestamp, 0, '2026-07-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2607046-0 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2607046-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de elementos de traslación', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-07-02'::timestamp, '2026-07-15'::timestamp, 0, '2026-07-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: IM2607047-0 (sin máquina identificada)
  -- IM2607048-0 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2607048-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de cableado de sensores de rotor Backhus', 'El cliente reporta que el equipo presenta fallas de rotura de cableado en los sensores de altura y temperatura de aceite de rotor.', 'Revisar/corregir conexiones eléctricas del equipo', '2026-07-29'::timestamp, '2026-07-29'::timestamp, 0, '2026-07-29'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608049-0 (1673)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608049-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y programación de Backhus A55', 'El cliente reporta que el equipo presenta varios errores que no están relacionados al equipo. Además la velocidad de traslación es muy lenta y no es posible trabajar.', 'Realizar servicio de mantenimiento de emergencia', '2026-07-22'::timestamp, '2026-08-03'::timestamp, 0, '2026-08-03'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1673' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608050-0 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608050-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Calibración de traslación e inspección de sensores de rotor', 'El equipo se desplaza con más velocidad en el lado izquierdo, después de la instalación de un sprocket modificado.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-07-29'::timestamp, '2026-08-11'::timestamp, 0, '2026-08-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608051-0 (1157)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608051-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Instalación de joystick e inspección de sistema de refrigeración de aceite hidráulico', 'El cliente reporta que el equipo presenta problemas en el desplazamiento, presentados en el lado izquierdo del equipo. También se reportan problemas de temperatura de aceite hidráulico.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-08-14'::timestamp, '2026-08-18'::timestamp, 2, '2026-08-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1157' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608052-1 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608052-1', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-07-29'::timestamp, '2026-08-20'::timestamp, 0, '2026-08-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608053-0 (1512)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608053-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección y mantenimiento de sistema de recogida de manguera automático', 'El cliente reporta que la activación sistema automático de recogida (en conjunto con la volteadora Backhus) se desactiva al momento de manipular el selector del tablero, obligando a operar de forma manual.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-08-18'::timestamp, '2026-08-18'::timestamp, 0, '2026-08-18'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1512' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608054-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608054-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección de elementos de traslación', 'El cliente reporta que un lado de la cadena se descarrila y deja de moverse.', 'Realizar servicio de mantenimiento de emergencia', '2026-08-19'::timestamp, '2026-08-19'::timestamp, 8, '2026-08-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608055-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608055-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección estructural del tren de rodaje', 'Se realiza inspección detallada de la estructura del tren de rodaje', 'Realizar servicio de mantenimiento de emergencia', '2026-08-19'::timestamp, '2026-08-19'::timestamp, 0, '2026-08-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608056-1 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608056-1', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de la botonera 1281', 'El cliente reporta que la botonera de la 1281, también se encuentra averiada.', 'Realizar servicio de mantenimiento de emergencia', '2026-07-29'::timestamp, '2026-08-20'::timestamp, 0, '2026-08-20'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2608057-0 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2608057-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección sistema de carga de baterías', 'El cliente reporta que el equipo no hace el arranque del motor diésel, y además presenta errores en la pantalla principal.', 'Realizar servicio de mantenimiento de emergencia', '2026-08-26'::timestamp, '2026-08-28'::timestamp, 0, '2026-08-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- IM2609058-0 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2609058-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de joystick de rotor Backhus', 'El cliente reporta que el equipo presenta un daño en el pulsador del joystick que controla el movimiento de bajar el rotor, impidiendo el trabajo con el equipo, debido a que se el pulsador queda bloqueado en la posición presionada.', 'Realizar servicio de mantenimiento de emergencia', '2026-08-27'::timestamp, '2026-09-02'::timestamp, 0, '2026-09-02'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- IM2609059-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2609059-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Comisionamiento', NULL, 'Realizar servicio de comisionamiento/entrega', '2026-09-07'::timestamp, '2026-09-21'::timestamp, 0, '2026-09-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2609060-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2609060-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Inspección de sistema de alimentación de panel derecho', 'El cliente reporta que el equipo no libera el freno de parqueo, y tampoco permite acelerar el motor diésel.', 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-09-16'::timestamp, '2026-09-21'::timestamp, 0, '2026-09-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2609061-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2609061-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Intercambio de fuente transformador y puesta en marcha', 'El cliente solicita la puesta en marcha del equipo previa la llegada del repuesto por garantía.', 'Realizar servicio de mantenimiento de emergencia', '2026-09-18'::timestamp, '2026-09-21'::timestamp, 0, '2026-09-21'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610062-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610062-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de convertidor de voltaje', NULL, 'Realizar servicio de mantenimiento de emergencia', '2026-09-25'::timestamp, '2026-10-08'::timestamp, 0, '2026-10-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610063-0 (969)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610063-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de tablero eléctrico principal', 'El cliente reporta daños en la puerta del tablero principal del equipo, lo que causa que el sistema eléctrico se encuentre contaminado por material compostado.', 'Realizar servicio de mantenimiento de emergencia', '2026-10-01'::timestamp, '2026-10-06'::timestamp, 0, '2026-10-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '969' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610064-0 (1612)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610064-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de sensor de presión de gases de escape', 'El cliente reporta que el equipo no enciende el motor diésel y necesitan la instalación de un sensor de repuesto.', 'Realizar servicio de mantenimiento de emergencia', '2026-09-29'::timestamp, '2026-10-06'::timestamp, 0, '2026-10-06'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1612' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610065-0 (1684)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610065-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de elementos de traslación', NULL, 'Realziar el servicio de instalación de trenes de rodaje', '2026-09-29'::timestamp, '2026-10-08'::timestamp, 0, '2026-10-08'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1684' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610066-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610066-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 50 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-09-29'::timestamp, '2026-10-09'::timestamp, 0, '2026-10-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610067-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610067-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-10-09'::timestamp, '2026-10-13'::timestamp, 0, '2026-10-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610068-0 (1724)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610068-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-10-09'::timestamp, '2026-10-13'::timestamp, 0, '2026-10-13'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1724' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610069-0 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610069-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-10-14'::timestamp, '2026-10-15'::timestamp, 0, '2026-10-15'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610070-0 (1556)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610070-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento sistema eléctrico y puesta en marcha de volteadora Backhus', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-09-18'::timestamp, '2026-10-19'::timestamp, 0, '2026-10-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1556' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610071-0 (1335)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610071-0', a.id, a.cliente_id, 'preventivo', 'inspeccion', 'media', 'cerrada', 'Mantenimiento sistema eléctrico y puesta en marcha de volteadora Backhus', NULL, 'Realizar inspección técnica de los equipos mencionados, con el fin de verificar el estado físico de los componentes y evaluar los posibles fallos', '2026-10-08'::timestamp, '2026-10-19'::timestamp, 0, '2026-10-19'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1335' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: IM2610072-0 (sin máquina identificada)
  -- IM2610073-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610073-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', 'El cliente reporta que la máquina presenta fugas en el sensor de nivel de refrigerante.', 'Realizar servicio de mantenimiento preventivo', '2026-10-16'::timestamp, '2026-10-27'::timestamp, 8, '2026-10-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610074-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610074-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Suministro e instalación del sistema de aire acondicionado eléctrico.', 'El aire del cargador operaba de manera mecánica y presentaba dificultades en su desempeño.', 'Realizar servicio de comisionamiento/entrega', '2026-10-15'::timestamp, '2026-10-27'::timestamp, 8, '2026-10-27'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610075-0 (1000)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610075-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de sistema eléctrico Backhus', 'El cliente reporta que el equipo presenta varios errores y no se puede dar encendido al motor diésel.', 'Realizar servicio de mantenimiento de emergencia', '2026-10-28'::timestamp, '2026-10-28'::timestamp, 0, '2026-10-28'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1000' LIMIT 1;
  v_count := v_count + 1;
  -- IM2610076-0 (1724)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2610076-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de silla del operario', 'El cliente reporta que no puede encender el motor diésel del equipo y el operario que ha observado que el indicador del switch de la silla no funciona.', 'Realizar servicio de mantenimiento de emergencia', '2026-10-30'::timestamp, '2026-10-30'::timestamp, 0, '2026-10-30'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1724' LIMIT 1;
  v_count := v_count + 1;
  -- IM2611077-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2611077-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-10-30'::timestamp, '2026-11-04'::timestamp, 0, '2026-11-04'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2611078-0 (1634)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2611078-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección del sistema del aire acondicionado (A.C)', 'El cliente reporta que el sistema del Aire Acondicionado esta fallando', 'Realizar servicio de mantenimiento de emergencia', '2026-11-03'::timestamp, '2026-11-05'::timestamp, 0, '2026-11-05'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1634' LIMIT 1;
  v_count := v_count + 1;
  -- IM2611079-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2611079-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento de bloque de control para elevación de rotor', 'El cliente reporta que el rotor no se puede elevar y está bloqueado en la misma altura.', 'Realizar servicio de mantenimiento de emergencia', '2026-11-05'::timestamp, '2026-11-11'::timestamp, 0, '2026-11-11'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- SKIPPED: IM2611080-0 (sin máquina identificada)
  -- IM2611081-0 (1281)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2611081-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Instalación de tapa de reductor', 'El cliente reporta que la tapa del reductor de traslación izquierdo se extravió en el compostaje, dejando expuesto los engranes internos al material compostado.', 'Realizar servicio de mantenimiento de emergencia', '2026-11-20'::timestamp, '2026-11-25'::timestamp, 0, '2026-11-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1281' LIMIT 1;
  v_count := v_count + 1;
  -- IM2611082-0 (00656CS5303320)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2611082-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y reparación de modulo del sistema A.C', 'El cliente reporta que el sistema A/C del cargador no esta operando correctamente.', 'Realizar servicio de mantenimiento de emergencia', '2026-11-20'::timestamp, '2026-11-25'::timestamp, 0, '2026-11-25'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '00656CS5303320' LIMIT 1;
  v_count := v_count + 1;
  -- IM2612083-0 (1762)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2612083-0', a.id, a.cliente_id, 'preventivo', NULL, 'media', 'cerrada', 'Mantenimiento preventivo volteadora 250 h', NULL, 'Realizar servicio de mantenimiento preventivo', '2026-12-03'::timestamp, '2026-12-07'::timestamp, 0, '2026-12-07'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1762' LIMIT 1;
  v_count := v_count + 1;
  -- IM2612084-0 (1512)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2612084-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Inspección y mantenimiento de sistema eléctrico Backhus HD', 'El cliente reporta que el equipo no enciende el motor eléctrico principal y no se puede operar. También reporta que la operación automática del tambor se desactiva periódicamente y los pulsadores del mando manual no operan consistentemente.', 'Realizar servicio de mantenimiento de emergencia', '2026-12-01'::timestamp, '2026-12-09'::timestamp, 0, '2026-12-09'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1512' LIMIT 1;
  v_count := v_count + 1;
  -- IM2612085-0 (1282)
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, 'IM2612085-0', a.id, a.cliente_id, 'correctivo', NULL, 'media', 'cerrada', 'Mantenimiento de conexiones hidráulicas de reductor de traslación', 'El cliente reporta que la máquina Backhus B55 1282 presentó ruptura de las mangueras de motor de traslación izquierdo.', 'Realizar servicio de mantenimiento de emergencia', '2026-12-17'::timestamp, '2026-12-22'::timestamp, 0, '2026-12-22'::timestamp, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = '1282' LIMIT 1;
  v_count := v_count + 1;

  RAISE NOTICE 'Phase 2 migration completed: % OTs with machine, % orphaned', v_count, v_orphan;
END $$;

COMMIT;
