#!/usr/bin/env python3
"""
Generates SQL migration from Plan Maestro Backhus v3 Excel.
Outputs: phase3-plan-maestro-v3.sql

- 22 model sheets with 45-51 activities each
- CARRETES HD sheet for HD models
- 72 activos from ACTIVOS sheet
- Codes of service per frequency per model
- PM plans per activo linked to its model's activities
"""
import sys, json, re
import openpyxl

XLSX = sys.argv[1] if len(sys.argv) > 1 else 'PLAN_MAESTRO_BACKHUS_ACTIVOS_v3.xlsx'
wb = openpyxl.load_workbook(XLSX, data_only=True)

MODEL_SHEETS = [
    '14 28','15 30','15 50','16 30','16 36','16 55',
    '17 43','17 50','17 55','21 43','21 55',
    'A 30','A 38','A 40','A 45','A 48','A 50',
    'A 55','A 60','A 65','A 75','B 55',
]

FREQ_MAP = {
    'D':  {'nombre': 'Inspección Diaria',     'frecuencia_valor': 1,    'frecuencia_unidad': 'dias',    'horas': 10},
    'S':  {'nombre': 'Inspección Semanal',     'frecuencia_valor': 7,    'frecuencia_unidad': 'dias',    'horas': 50},
    'PM1':{'nombre': 'PM1 — 250 h',           'frecuencia_valor': 250,  'frecuencia_unidad': 'horas',   'horas': 250},
    'PM2':{'nombre': 'PM2 — 500 h',           'frecuencia_valor': 500,  'frecuencia_unidad': 'horas',   'horas': 500},
    'PM3':{'nombre': 'PM3 — 1000 h',          'frecuencia_valor': 1000, 'frecuencia_unidad': 'horas',   'horas': 1000},
    'PM4':{'nombre': 'PM4 — 2000 h',          'frecuencia_valor': 2000, 'frecuencia_unidad': 'horas',   'horas': 2000},
    'PM5':{'nombre': 'PM5 — 4000 h',          'frecuencia_valor': 4000, 'frecuencia_unidad': 'horas',   'horas': 4000},
}

HD_FREQ_MAP = {
    'D': {'nombre': 'Inspección Diaria Carrete', 'frecuencia_valor': 1,   'frecuencia_unidad': 'dias',  'horas': 10},
    'S': {'nombre': 'Inspección Semanal Carrete','frecuencia_valor': 7,   'frecuencia_unidad': 'dias',  'horas': 50},
    'M': {'nombre': 'Inspección Mensual Carrete','frecuencia_valor': 30,  'frecuencia_unidad': 'dias',  'horas': 250},
    'T': {'nombre': 'Inspección Trimestral Carrete','frecuencia_valor': 90, 'frecuencia_unidad': 'dias','horas': 750},
    'A': {'nombre': 'Inspección Anual Carrete',  'frecuencia_valor': 365, 'frecuencia_unidad': 'dias',  'horas': 2000},
}


def esc(s):
    if s is None:
        return ''
    return str(s).replace("'", "''").strip()


def extract_model_activities(sheet_name):
    ws = wb[sheet_name]
    activities = []
    for r in range(4, ws.max_row + 1):
        num = ws.cell(r, 1).value
        if not num or not str(num).strip().isdigit():
            continue
        sistema = esc(ws.cell(r, 2).value)
        actividad = esc(ws.cell(r, 3).value)
        criterio = esc(ws.cell(r, 4).value)
        marks = []
        for c in range(5, 12):
            v = ws.cell(r, c).value
            marks.append(v is not None and str(v).strip() not in ('', 'None'))
        freq_names = ['D', 'S', 'PM1', 'PM2', 'PM3', 'PM4', 'PM5']
        act_freqs = [fn for fn, m in zip(freq_names, marks) if m]

        mins = ws.cell(r, 12).value
        perfil = esc(ws.cell(r, 13).value)
        herr = esc(ws.cell(r, 14).value)

        activities.append({
            'num': int(str(num).strip()),
            'sistema': sistema,
            'actividad': actividad,
            'criterio': criterio,
            'frecuencias': act_freqs,
            'minutos': int(mins) if mins and str(mins).strip().isdigit() else 0,
            'perfil': perfil,
            'herramientas': herr,
        })
    return activities


def extract_hd_activities():
    ws = wb['CARRETES HD']
    activities = []
    for r in range(4, ws.max_row + 1):
        num = ws.cell(r, 1).value
        if not num or not str(num).strip().isdigit():
            continue
        actividad = esc(ws.cell(r, 2).value)
        criterio = esc(ws.cell(r, 3).value)
        d = ws.cell(r, 4).value
        s = ws.cell(r, 5).value
        m = ws.cell(r, 6).value
        t = ws.cell(r, 7).value
        a = ws.cell(r, 8).value
        mins = ws.cell(r, 9).value
        perfil = esc(ws.cell(r, 10).value)

        freqs = []
        if d: freqs.append('D')
        if s: freqs.append('S')
        if m: freqs.append('M')
        if t: freqs.append('T')
        if a: freqs.append('A')

        activities.append({
            'num': int(str(num).strip()),
            'sistema': 'CARRETE HD',
            'actividad': actividad,
            'criterio': criterio,
            'frecuencias': freqs,
            'minutos': int(mins) if mins and str(mins).strip().isdigit() else 0,
            'perfil': perfil,
            'herramientas': '',
        })
    return activities


def extract_activos():
    ws = wb['ACTIVOS']
    activos = []
    for r in range(4, ws.max_row + 1):
        nombre = ws.cell(r, 2).value
        if not nombre:
            continue
        modelo = str(ws.cell(r, 3).value or '').strip()
        serie = str(ws.cell(r, 5).value or '').strip()
        hh = ws.cell(r, 7).value
        horo = ws.cell(r, 8).value
        cliente = ws.cell(r, 9).value
        activos.append({
            'nombre': esc(nombre),
            'modelo': modelo,
            'serie': serie,
            'hh_anual': float(hh) if hh else 0,
            'horometro': int(horo) if horo else None,
            'cliente': esc(cliente) if cliente else None,
        })
    return activos


# ========== EXTRACT ==========
all_model_activities = {}
for m in MODEL_SHEETS:
    all_model_activities[m] = extract_model_activities(m)

hd_activities = extract_hd_activities()
activos = extract_activos()

# HD models (those in ACTIVOS not matching any MODEL_SHEET)
hd_models = set()
for a in activos:
    if a['modelo'] not in MODEL_SHEETS and a['modelo'] not in ('ECOFEB 36',):
        hd_models.add(a['modelo'])

# ========== GENERATE SQL ==========
sql_lines = []
sql_lines.append("-- Plan Maestro Backhus v3 — Generated migration")
sql_lines.append("-- 22 models + CARRETES HD, 72 activos, ~1100 activities")
sql_lines.append("-- Idempotent: deletes existing PM-% codes and plans before inserting")
sql_lines.append("")
sql_lines.append("DO $$")
sql_lines.append("DECLARE")
sql_lines.append("  v_empresa_id UUID;")
sql_lines.append("  v_activo_id UUID;")
sql_lines.append("  v_codigo_id UUID;")
sql_lines.append("BEGIN")
sql_lines.append("  SELECT id INTO v_empresa_id FROM empresas LIMIT 1;")
sql_lines.append("  IF v_empresa_id IS NULL THEN RAISE EXCEPTION 'No empresa found'; END IF;")
sql_lines.append("")
sql_lines.append("  -- Clean previous PM data")
sql_lines.append("  DELETE FROM planes_mantenimiento WHERE empresa_id = v_empresa_id AND nombre LIKE 'PM%';")
sql_lines.append("  DELETE FROM planes_mantenimiento WHERE empresa_id = v_empresa_id AND nombre LIKE 'Inspección%';")
sql_lines.append("  DELETE FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'PM-%';")
sql_lines.append("  DELETE FROM codigos_servicio WHERE empresa_id = v_empresa_id AND codigo LIKE 'HD-%';")
sql_lines.append("")

# Generate codes of service: one per frequency (shared across models)
code_counter = 0
freq_codes = {}  # freq_key -> code

for freq_key, freq_info in FREQ_MAP.items():
    code_counter += 1
    code = f"PM-{freq_key}"
    freq_codes[freq_key] = code
    sql_lines.append(f"  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, descripcion, categoria, frecuencia_horas, tiempo_estimado_horas, activo)")
    sql_lines.append(f"  VALUES (gen_random_uuid(), v_empresa_id, '{code}', '{esc(freq_info['nombre'])}',")
    sql_lines.append(f"    'Plan Maestro Backhus — {esc(freq_info['nombre'])}', 'Preventivo', {freq_info['horas']}, 2, true);")
    sql_lines.append("")

# HD codes
for freq_key, freq_info in HD_FREQ_MAP.items():
    code = f"HD-{freq_key}"
    freq_codes[f"HD_{freq_key}"] = code
    sql_lines.append(f"  INSERT INTO codigos_servicio (id, empresa_id, codigo, nombre, descripcion, categoria, frecuencia_horas, tiempo_estimado_horas, activo)")
    sql_lines.append(f"  VALUES (gen_random_uuid(), v_empresa_id, '{code}', '{esc(freq_info['nombre'])}',")
    sql_lines.append(f"    'Carretes HD — {esc(freq_info['nombre'])}', 'Preventivo', {freq_info['horas']}, 1, true);")
    sql_lines.append("")

sql_lines.append(f"  RAISE NOTICE 'Códigos de servicio: {len(FREQ_MAP) + len(HD_FREQ_MAP)} insertados';")
sql_lines.append("")

# Generate PM plans per activo
plan_count = 0

for activo in activos:
    modelo = activo['modelo']
    nombre_activo = activo['nombre']
    serie = activo['serie']

    # Determine which activities to use
    if modelo in MODEL_SHEETS:
        model_acts = all_model_activities[modelo]
        freq_map_used = FREQ_MAP
        code_prefix = ''
    elif modelo in hd_models:
        model_acts = hd_activities
        freq_map_used = HD_FREQ_MAP
        code_prefix = 'HD_'
    else:
        # ECOFEB 36 or unknown — skip
        continue

    sql_lines.append(f"  -- === {nombre_activo} (modelo {modelo}) ===")
    sql_lines.append(f"  SELECT id INTO v_activo_id FROM activos_cmms")
    sql_lines.append(f"    WHERE empresa_id = v_empresa_id AND nombre ILIKE '%{esc(nombre_activo)}%'")
    sql_lines.append(f"    LIMIT 1;")
    sql_lines.append(f"  IF v_activo_id IS NULL THEN")
    sql_lines.append(f"    SELECT id INTO v_activo_id FROM activos_cmms")
    sql_lines.append(f"      WHERE empresa_id = v_empresa_id AND codigo = '{esc(serie)}'")
    sql_lines.append(f"      LIMIT 1;")
    sql_lines.append(f"  END IF;")
    sql_lines.append(f"  IF v_activo_id IS NOT NULL THEN")

    # Create one plan per frequency
    for freq_key, freq_info in freq_map_used.items():
        # Collect activities for this frequency
        freq_acts = []
        for act in model_acts:
            if freq_key in act['frecuencias']:
                freq_acts.append({
                    'num': act['num'],
                    'sistema': act['sistema'],
                    'actividad': act['actividad'],
                    'criterio': act['criterio'],
                    'minutos': act['minutos'],
                    'perfil': act['perfil'],
                })

        if not freq_acts:
            continue

        total_mins = sum(a['minutos'] for a in freq_acts)
        costo_est = round(total_mins * 500, 0)  # COP 500/min approx

        acts_json = json.dumps(freq_acts, ensure_ascii=False)
        acts_json_esc = acts_json.replace("'", "''")

        plan_name = f"{freq_info['nombre']} — {modelo}"
        plan_count += 1

        sql_lines.append(f"    INSERT INTO planes_mantenimiento (id, empresa_id, activo_id, nombre, tipo, frecuencia_valor, frecuencia_unidad, frecuencia_horas, costo_estimado, procedimiento, actividades, estado)")
        sql_lines.append(f"    VALUES (gen_random_uuid(), v_empresa_id, v_activo_id,")
        sql_lines.append(f"      '{esc(plan_name)}', 'preventivo', {freq_info['frecuencia_valor']}, '{freq_info['frecuencia_unidad']}', {freq_info['horas']},")
        sql_lines.append(f"      {costo_est}, 'Plan Maestro Backhus {modelo} — {esc(freq_info['nombre'])} ({len(freq_acts)} actividades)',")
        sql_lines.append(f"      '{acts_json_esc}'::jsonb, 'activo');")
        sql_lines.append("")

    sql_lines.append(f"  ELSE")
    sql_lines.append(f"    RAISE NOTICE 'Activo no encontrado: {nombre_activo}';")
    sql_lines.append(f"  END IF;")
    sql_lines.append("")

sql_lines.append(f"  RAISE NOTICE 'Plan Maestro v3: planes PM creados para activos encontrados';")
sql_lines.append("END $$;")
sql_lines.append("")

# Verification
sql_lines.append("-- Verification")
sql_lines.append("SELECT 'codigos_servicio' as tabla, count(*) as total FROM codigos_servicio WHERE codigo LIKE 'PM-%' OR codigo LIKE 'HD-%';")
sql_lines.append("SELECT 'planes_mantenimiento' as tabla, count(*) as total FROM planes_mantenimiento WHERE nombre LIKE 'PM%' OR nombre LIKE 'Inspección%';")
sql_lines.append("SELECT nombre, count(*) as planes FROM planes_mantenimiento WHERE nombre LIKE '%Diaria%' OR nombre LIKE '%Semanal%' OR nombre LIKE '%PM1%' OR nombre LIKE '%PM2%' OR nombre LIKE '%PM3%' OR nombre LIKE '%PM4%' OR nombre LIKE '%PM5%' GROUP BY nombre ORDER BY nombre;")

output = '\n'.join(sql_lines)
outfile = 'phase3-plan-maestro-v3.sql'
with open(outfile, 'w') as f:
    f.write(output)

print(f"Generated: {outfile}")
print(f"Models: {len(MODEL_SHEETS)} + CARRETES HD")
print(f"Activos: {len(activos)} (HD models: {hd_models})")
print(f"Codes of service: {len(FREQ_MAP) + len(HD_FREQ_MAP)}")
print(f"Estimated plans: up to {plan_count} (depends on activos found in DB)")
