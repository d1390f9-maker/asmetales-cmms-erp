#!/usr/bin/env python3
"""
Phase 4 Migration Generator: Cotizaciones + Facturas from AppSheet → PostgreSQL

Reads JSON exports from Google Sheets API and generates idempotent SQL.
Source: SuiteManager AppSheet databases
Target: ASM·360° Suite PostgreSQL (cotizaciones, facturas, detalle_facturas)
"""

import json
import sys
import re
from datetime import datetime

# --- Source file paths ---
COTIZACIONES_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-iubobndvcqml.txt'
FACTURAS_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-nqbnodoobsdk.txt'
DETALLES_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-xdrttvudxyro.txt'
OUTPUT_SQL = '/home/user/asmetales-cmms-erp/backend/src/database/appsheet-migration/phase4-cotizaciones-facturas.sql'

# --- AppSheet Client UUID → Name mapping (from Clientes sheet) ---
CLIENT_MAP = {
    '7TLfmBqmU04SM1GlUBqaDc': 'AGRÍCOLA CHISPITA',
    'XAGVNsrpjo4cuHcrT-ACH5': 'AGROFORESTAL UUMBAL CHIAPAS',
    'J_BN8FNqoA4_uS8Zxxmoi9': 'AGROPARTS',
    'cf1lIqq58n4K63YfvtwLD7': 'ALDEAVERDE',
    'OYz4Yj7_wl4KIValjgfiS2': 'ASMETALES',
    'c928LTC11v4fiO3uq0Ikc7': 'AV COMPOSTING',
    'pjK89zCOl24WEPbczHnUgb': 'BERGMANN',
    'Memt9bMz074imFJfOf87d7': 'BIOAGRÍCOLA DEL LLANO',
    'OPCPLcAG-s4hie4HtjGOmd': 'BIO-FEED LIMITADA',
    'X-r6Pf8vzn4Su5Dj4lxou9': 'CARBONES DEL CERREJON',
    'pF3yHej9d14KUEdfAEt8N4': 'COLREMAQ SUGAR CANE',
    'JAcglWcnmH4CytfeSx2080': 'COLSUGAR',
    'vJJ36LUQWa4rY3LTkGN4v0': 'CONIX',
    'zPbp34vd4L4NIa_AQXaV37': 'EGGERSMANN SERVICE',
    'OsepzWU67L4HidgCA48va8': 'ENTREPALMAS',
    'Qop-Lq33h-4XqnP86wjiN9': 'GALAGRO',
    'hGhrpae4MG4MmeWmz5ulf2': 'GRANJA INTEGRAL',
    'OivHv49ivn482mPoTPbVie': 'HYDROCARE',
    'YWBsnrzBj44pYhQ4btM2m2': 'IMECOL',
    'YldcQ_SwTW4u2g3PeeJ0H2': 'IMPORTAREX',
    'Z4R6kB1l4p4oIN4GU-EYud': 'INCUBADORA SANTANDER',
    '8sCB07ymEe4FmyK7EpTsc0': 'INDUSTRIAS DEL PATIO',
    'QKW_mBsyPT4y6dHUsYMDWb': 'INGENIO DEL CAUCA',
    'fWQg-E9O5545qHDy-xK7qe': 'INGENIO MANUELITA',
    'almTLNaDBA4VqHo35Uwo5e': 'INGENIO MAYAGÜEZ',
    'P6cj1cBnvR4XIFYQS6SjC1': 'INGENIO PROVIDENCIA',
    '9XBrNjfERj4yah46TW4Dba': 'INGENIO RISARALDA',
    '0vg2Cp0ytn4cI1JBH-C8y6': 'INTEGRATIVA AGROPECUARIA',
    'KVmm2Uau1l49q-kWgCj7f2': 'LGA AGROSERVICIOS',
    'RPyJ8VuFrI4QycZegQuPo3': 'PROTISA',
    'qFVs9y6FlU4BQImIpC6HN7': 'SANTA ANITA NAPOLES',
    'lp4z3d1lyh4BATVu6yGOBf': 'VEOLIA ASEO CALI',
    'W_4H3lafaz4UqtGQH1ahT3': 'XCARET',
    'VWtVTNhqz1iLf9lkvDlaLS': 'KNO INGENIERÍA',
    'jQac6PyIwgdVostuxgWJx7': 'INDUSTRIAS LEUNDA',
    'VSWaf0UdWkYjW4k5kMeXrr': 'BIO ORGANICOS',
    'mEX7FR1dT94VAA4qY4Iic8': 'CA-TEKOM',
    'vc4NZHuIyH4l2UE-EgGXjf': 'BODYESTIN',
    'pu_jd76uWN47u6owC65W6e': 'LJPROCENTER',
    '3griJACK13Cna3Rh8RvsWH': 'POLITECNICO',
    'khqkmxFXtgduFmvBn2W0by': 'PALMAS DEL CESAR',
    'nvCwEa_epY4M2rsKe8Sg41': 'CÍA. GENERAL DE ACEROS',
    'WcOPnOg9oX48uyre9cxITf': 'BIOCARBONO',
    'eMxHevj8bceszK3Ht2ImWA': 'ACEROSCOL',
    '0JEp-KcEa94JukUweNJKH3': 'BANCO DE OCCIDENTE',
    'Jwm62Fme33Yuokzhi9oIr8': 'LUMATECH',
    'wBZaLbKyWQh4DlwmfN1G40': 'AGROCOSTA',
    '1SBXH3gbC35bYCITCbsU7X': 'EGGERSMANN GMBH',
    '4jP2sb2bKLH3989J3JgrtS': 'BLASTECH',
    'GENI2aDDBuOf1i7wkAYWM1': 'EJEMPLO',
    'g9QQb4vFu19OZQNmmFjtPG': 'CONSORCIO LAGUNA RIO FRIO',
    'M9MqbCYmiLrOS7OatyCwb2': 'AGRÍCOLA DEL ALTO',
    'DdJsXz6DwZwhENh0xLfsma': 'INVERSIONES AGROTERRA',
    'xDJxo4GydzZXUrQ7sALCMY': 'FUNDELEC',
    '70JwzBO8pw43dpwgYv0ZTM': 'MULTIPARTS SERVICE',
    'gz72MIJk0C0HFYk3JYLbgZ': 'COFERTIL',
    'ETRpCoZa094TIExcjbCg17': 'AGRICOL',
    'V3R_y3_AKF4GqhZGxqcDg4': 'AGRICOLA SUPER',
    'TwJjJwZwcw4-QZgoBzeJfa': 'BIOSKA',
    'Sk9gZPCAS34HELqg1m9Fm4': 'DACSA',
    'BcBT-x17rx4jqaSBlxEb21': 'EMCALI',
    'MzX4WofkG14SIUQD1SjYX8': 'EPACEM',
    'WT6hCRZWGP4ja2qeazpiq9': 'EQUITEC',
    'M4VeDuNLa94uU-kZZKozX6': 'EVAS AMBIENTALES',
    'hxVGXPsfkR4By8ioDWJhV6': 'EXTRACTORA SAN SEBASTIANO',
    'EkmX72o4mz41E6DDrma9x7': 'FRIGORIFICO GUADALUPE',
    'VvRH5X1mSO4KE_lReKgCy6': 'GIPSA',
    'K9NDiGfXMB4hUrgRdDr9Xf': 'MEZCALES ARTESANALES CASA LUMBRE',
    'iwivhiruQE4EUUVKapTTw5': 'POLIGROW',
    'iqFIPx2V3J4FE_xTmrOKrc': 'PRONACA',
    'WtTO87JZ4A47I5l-FAUxR2': 'RILESUR',
    'sGVwCYhXIs4CeTC3TszKh3': 'VOLTA',
    'iQs08cQgnN4yU2YFGk2XWa': 'COMPONENTES INDUSTRIALES',
    'xFUhwtvfJ4hs9OhDc4agic': 'TERRASABIA',
    '-upzLBeLBk4x6IHEh9ho5d': 'BIOTERRA',
    'FOAA6FVZQY4ku-EEuBQ2He': 'VITATERRA',
    'm1YoE0EPpk4UYvmZ43hZ-e': 'AVICOLA PRODHIN',
    'EgGkNL_Ixc4KuvhPQz18O8': 'PATRON SPIRITS',
    'gZxxPNjiwiOO6VnN6rg3dB': 'ERCAST SUR',
    'WsUVFaTwYz8i19W5jq4PPu': 'TECNISERVICIOS DIESEL',
    'l7nr7AWYyb8gZ5oXRK0Os6': 'INGENIO SAN CARLOS',
    'kBM7p8npBCFY5K5o4Qcefv': 'BIO-ABONOS GAIA',
    'dpa61GpfrpQodXspTdSBwr': 'RECONSTRUCTORA SERVIRODAJES',
    'iqi8Q136ahf2lsVy6e5Jvo': 'EMPRESA DE ASEO DE BUCARAMANGA',
    'K4eP7yOWs4JVKfdOEGDOAg': 'DELIFLOR AMERICAS',
    'vy6mHajoBPYJb0ltruB7l7': 'TRANSPORTES AVITRANS',
    'GHtzJURd5mHBgrfZwIFGGT': 'AVICOLA EL GUAMITO',
    'ydVHbv1stHV1jbwpLIZ7eq': 'I+D CONSULTING',
    'Dxju3rA5B6sfug31pimZQh': 'GENVAL',
    'D1fvh8BEVyBq3dNqtxn0tG': 'Julian David Muñoz Suarez',
    'uREl6tbwX64769Oy2GjFK5': 'COMPAÑÍA PALMA TICA',
    'eGVRoTExB50ajKBjnlsrwO': 'EMPRESA PUBLICA DE ALCANTARILLADO DE SANTANDER',
    'M3kZiKwA7c4NLAbmCvsUmr': 'Oscar Andrés Díaz León',
    'JsqdJ6xzKfTAAOBHNFXjyH': 'HONDUPALMA',
    'RTQwC4NwyZ2OtddlyinmHU': 'ASMETALES INGENIERIA SAS',
    'gtRDGXpcBrZUSB21H46Y56': 'TRACTO SERVICIOS Y REPUESTOS ZOMAC',
    'ryJoIT7vHmhqkDNByZCuiy': 'TECNOLACGROUP',
    'UqANK5Twp2MHSKoV1OHsHv': 'GLOBAL PARTS AND EQUIPMENT',
    'aK7aYDLc6v8mlFeJ1A6XJh': 'AVÍCOLA NACIONAL',
    'Ls9IFu7qRAYPrjqx0RCkU3': 'MOLINA HYDRAULICS',
    'ae87rlG1lj6DgCWqKxUSzc': 'BIOPROCESOS',
    'gAlK8ID41bkLGKa6MyyWr4': 'INDUSTRIAS OLEOPALMA',
    'TtrmHUnAIswRZ53x0V5XD9': 'AVICOLA TRIPLE A',
    'bYw9B4uK7Q3iyn0k8qMT5U': 'VEOLIA ASEO BUGA',
    'xfSGs326dtm9pH5Adcp8yp': 'ACEITES MANUELITA',
    '6aziMWDPmThzTQcMIJvpXh': 'BIOSOIL',
    'ZMkkIUPhbObE1njIXmt7e8': 'MAINPORT',
    'HFLLYgkihUGjszLREp6Smt': 'IMPORTADORA EL GRAN TORNILLO',
    '3Puzqil8YrO7KlcCD5PzBl': 'SERVICIO DE MANTENCIONES NACHA',
}

# --- Status UUID → estado mapping ---
STATUS_MAP = {
    'N4IFS9SxWo4uAWVSn6sEW8': 'aprobada',
    'IzYLEjDm6v4ki4ZQb1ACR3': 'cancelada',
    'VVkWtsqssQ4WeNj6eBVheb': 'aprobada',
    'WQaC8S3ofY4peqoEmzs970': 'en_revision',
    'R3YjJAaZEx43Ip3wAbyFZb': 'en_revision',
}


def escape_sql(val):
    if val is None:
        return 'NULL'
    s = str(val).replace("'", "''").strip()
    return f"'{s}'" if s else 'NULL'


def parse_date(date_str):
    if not date_str or not date_str.strip():
        return None
    date_str = date_str.strip()
    for fmt in ('%m/%d/%Y', '%m/%d/%y', '%Y-%m-%d', '%d/%m/%Y'):
        try:
            dt = datetime.strptime(date_str, fmt)
            return dt.strftime('%Y-%m-%d')
        except ValueError:
            continue
    return None


def parse_number(val):
    if not val or not str(val).strip():
        return 0.0
    s = str(val).strip().replace('%', '').replace('$', '').replace(' ', '')
    s = s.replace(',', '')
    try:
        return float(s)
    except ValueError:
        return 0.0


def get_col(row, idx, default=''):
    return row[idx] if idx < len(row) else default


def main():
    print("Phase 4 Migration Generator: Cotizaciones + Facturas")
    print("=" * 60)

    # Load source data
    with open(COTIZACIONES_JSON, 'r') as f:
        cot_data = json.load(f)
    with open(FACTURAS_JSON, 'r') as f:
        fac_data = json.load(f)
    with open(DETALLES_JSON, 'r') as f:
        det_data = json.load(f)

    cot_rows = cot_data['values'][1:]  # skip header
    fac_rows = fac_data['values'][1:]
    det_rows = det_data['values'][1:]

    print(f"  Cotizaciones: {len(cot_rows)} rows")
    print(f"  Facturas: {len(fac_rows)} rows")
    print(f"  Facturas_Detalles: {len(det_rows)} rows")

    # Build factura Row ID → consecutivo mapping for detalles
    fac_id_to_consecutivo = {}
    for r in fac_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        if row_id and consecutivo:
            fac_id_to_consecutivo[row_id] = consecutivo

    # --- Generate SQL ---
    sql_lines = []
    sql_lines.append("-- =============================================================")
    sql_lines.append("-- Phase 4 Migration: Cotizaciones + Facturas from AppSheet")
    sql_lines.append(f"-- Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    sql_lines.append(f"-- Cotizaciones: {len(cot_rows)} rows")
    sql_lines.append(f"-- Facturas: {len(fac_rows)} rows")
    sql_lines.append(f"-- Facturas_Detalles: {len(det_rows)} rows")
    sql_lines.append("-- Idempotent: deletes migrated data before inserting")
    sql_lines.append("-- =============================================================")
    sql_lines.append("")
    sql_lines.append("BEGIN;")
    sql_lines.append("")

    # Step 0: Create tables if not exist
    sql_lines.append("-- Step 0: Ensure tables exist (production has synchronize:false)")
    sql_lines.append("""
CREATE TABLE IF NOT EXISTS cotizaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  consecutivo VARCHAR(50) NOT NULL,
  cliente_id UUID NOT NULL,
  fecha DATE NOT NULL,
  vigencia DATE,
  estado VARCHAR(50) DEFAULT 'borrador',
  subtotal DECIMAL(15,2) DEFAULT 0,
  iva DECIMAL(15,2) DEFAULT 0,
  total DECIMAL(15,2) DEFAULT 0,
  condiciones TEXT,
  observaciones TEXT,
  vendedor VARCHAR(200),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS detalle_cotizaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  cotizacion_id UUID NOT NULL,
  producto_id UUID,
  descripcion VARCHAR(300) NOT NULL,
  cantidad DECIMAL(15,2) DEFAULT 1,
  precio_unitario DECIMAL(15,2),
  iva_pct DECIMAL(5,2) DEFAULT 19,
  subtotal DECIMAL(15,2),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS facturas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  consecutivo VARCHAR(20) NOT NULL,
  prefijo VARCHAR(20),
  tipo VARCHAR(50) NOT NULL,
  fecha DATE NOT NULL,
  fecha_vencimiento DATE NOT NULL,
  cliente_id UUID NOT NULL,
  descripcion VARCHAR(300),
  subtotal DECIMAL(18,2) DEFAULT 0,
  iva_pct DECIMAL(5,2) DEFAULT 19,
  iva DECIMAL(18,2) DEFAULT 0,
  retefuente_pct DECIMAL(5,2) DEFAULT 0,
  retefuente DECIMAL(18,2) DEFAULT 0,
  reteiva_pct DECIMAL(5,2) DEFAULT 0,
  reteiva DECIMAL(18,2) DEFAULT 0,
  reteica_pct DECIMAL(5,2) DEFAULT 0,
  reteica DECIMAL(18,2) DEFAULT 0,
  total DECIMAL(18,2) DEFAULT 0,
  saldo DECIMAL(18,2) DEFAULT 0,
  estado VARCHAR(50) DEFAULT 'pendiente',
  forma_pago VARCHAR(20),
  dias_credito INTEGER DEFAULT 30,
  cufe VARCHAR(100),
  estado_dian VARCHAR(50),
  observaciones TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS detalle_facturas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  factura_id UUID NOT NULL,
  producto_id UUID,
  descripcion VARCHAR(300) NOT NULL,
  cantidad DECIMAL(15,4) DEFAULT 1,
  unidad VARCHAR(10) DEFAULT 'und',
  precio_unitario DECIMAL(18,2),
  descuento_pct DECIMAL(5,2) DEFAULT 0,
  subtotal DECIMAL(18,2) DEFAULT 0,
  iva_pct DECIMAL(5,2) DEFAULT 19,
  iva DECIMAL(18,2) DEFAULT 0,
  total DECIMAL(18,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);
""")

    # Step 0b: Add appsheet_row_id columns
    sql_lines.append("-- Add traceability columns")
    sql_lines.append("ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("ALTER TABLE facturas ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("ALTER TABLE detalle_facturas ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("")

    # Step 1: Clean existing migrated data
    sql_lines.append("-- Step 1: Clean existing migrated data (idempotent)")
    sql_lines.append("DELETE FROM detalle_facturas WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("DELETE FROM detalle_cotizaciones WHERE cotizacion_id IN (SELECT id FROM cotizaciones WHERE appsheet_row_id IS NOT NULL);")
    sql_lines.append("DELETE FROM facturas WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("DELETE FROM cotizaciones WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("")

    # Step 2: Insert cotizaciones
    sql_lines.append("-- Step 2: Insert cotizaciones")
    sql_lines.append("-- =============================================================")
    cot_count = 0
    cot_skipped = 0
    for r in cot_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        fecha_str = get_col(r, 2)
        descripcion = get_col(r, 3)
        status_uuid = get_col(r, 6)
        cliente_uuid = get_col(r, 9)
        notas = get_col(r, 16)
        observaciones = get_col(r, 17)
        moneda = get_col(r, 18)
        forma_pago = get_col(r, 21)

        if not consecutivo or not cliente_uuid:
            cot_skipped += 1
            continue

        fecha = parse_date(fecha_str)
        if not fecha:
            cot_skipped += 1
            continue

        estado = STATUS_MAP.get(status_uuid, 'borrador')
        client_name = CLIENT_MAP.get(cliente_uuid, '')

        if not client_name:
            cot_skipped += 1
            continue

        # Build observaciones from multiple fields
        obs_parts = []
        if descripcion:
            obs_parts.append(descripcion)
        if notas:
            obs_parts.append(f"Notas: {notas}")
        if observaciones:
            obs_parts.append(f"Obs: {observaciones}")
        if moneda and moneda not in ('', 'COP'):
            obs_parts.append(f"Moneda: {moneda}")
        obs_text = ' | '.join(obs_parts) if obs_parts else None

        condiciones = forma_pago if forma_pago else None

        sql_lines.append(f"""INSERT INTO cotizaciones (empresa_id, consecutivo, cliente_id, fecha, estado, observaciones, condiciones, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       {escape_sql(consecutivo)},
       c.id,
       '{fecha}',
       {escape_sql(estado)},
       {escape_sql(obs_text)},
       {escape_sql(condiciones)},
       {escape_sql(row_id)}
FROM clientes c
WHERE c.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND (c.nombre ILIKE {escape_sql('%' + client_name + '%')}
       OR c.nombre_corto ILIKE {escape_sql('%' + client_name + '%')})
LIMIT 1;""")
        cot_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- Cotizaciones inserted: {cot_count}, skipped: {cot_skipped}")
    sql_lines.append("")

    # Step 3: Insert facturas
    sql_lines.append("-- Step 3: Insert facturas")
    sql_lines.append("-- =============================================================")
    fac_count = 0
    fac_skipped = 0
    for r in fac_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        fecha_str = get_col(r, 2)
        vencimiento_str = get_col(r, 3)
        cliente_uuid = get_col(r, 4)
        iva_val = parse_number(get_col(r, 7))
        retefuente_val = parse_number(get_col(r, 8))
        reteiva_val = parse_number(get_col(r, 9))
        reteica_val = parse_number(get_col(r, 10))

        if not consecutivo or not cliente_uuid:
            fac_skipped += 1
            continue

        fecha = parse_date(fecha_str)
        vencimiento = parse_date(vencimiento_str)
        if not fecha:
            fac_skipped += 1
            continue
        if not vencimiento:
            vencimiento = fecha

        client_name = CLIENT_MAP.get(cliente_uuid, '')
        if not client_name:
            fac_skipped += 1
            continue

        # Determine prefix from consecutivo
        prefijo = None
        if consecutivo.startswith('FE'):
            prefijo = consecutivo[:4] if len(consecutivo) > 4 and not consecutivo[4].isdigit() else consecutivo[:2]
            # Extract just the prefix letters
            m = re.match(r'^([A-Za-z]+)', consecutivo)
            if m:
                prefijo = m.group(1)

        sql_lines.append(f"""INSERT INTO facturas (empresa_id, consecutivo, prefijo, tipo, fecha, fecha_vencimiento, cliente_id, iva, retefuente, reteiva, reteica, total, saldo, estado, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       {escape_sql(consecutivo)},
       {escape_sql(prefijo)},
       'venta',
       '{fecha}',
       '{vencimiento}',
       c.id,
       {iva_val},
       {retefuente_val},
       {reteiva_val},
       {reteica_val},
       0,
       0,
       'pagada',
       {escape_sql(row_id)}
FROM clientes c
WHERE c.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND (c.nombre ILIKE {escape_sql('%' + client_name + '%')}
       OR c.nombre_corto ILIKE {escape_sql('%' + client_name + '%')})
LIMIT 1;""")
        fac_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- Facturas inserted: {fac_count}, skipped: {fac_skipped}")
    sql_lines.append("")

    # Step 4: Insert detalle_facturas
    sql_lines.append("-- Step 4: Insert detalle_facturas")
    sql_lines.append("-- =============================================================")
    det_count = 0
    det_skipped = 0
    for r in det_rows:
        det_row_id = get_col(r, 0)
        descripcion = get_col(r, 1)
        cantidad = parse_number(get_col(r, 2))
        venta_unitaria = parse_number(get_col(r, 3))
        factura_ref_id = get_col(r, 5)  # This is the Row ID of the parent factura

        if not factura_ref_id or factura_ref_id not in fac_id_to_consecutivo:
            det_skipped += 1
            continue

        parent_consecutivo = fac_id_to_consecutivo[factura_ref_id]

        if not descripcion:
            descripcion = 'Sin descripción'

        # Truncate descripcion to 300 chars
        if len(descripcion) > 300:
            descripcion = descripcion[:297] + '...'

        subtotal_val = cantidad * venta_unitaria
        iva_val = subtotal_val * 0.19
        total_val = subtotal_val + iva_val

        sql_lines.append(f"""INSERT INTO detalle_facturas (empresa_id, factura_id, descripcion, cantidad, precio_unitario, subtotal, iva_pct, iva, total, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       f.id,
       {escape_sql(descripcion)},
       {cantidad},
       {venta_unitaria},
       {subtotal_val},
       19,
       {iva_val:.2f},
       {total_val:.2f},
       {escape_sql(det_row_id)}
FROM facturas f
WHERE f.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND f.appsheet_row_id = {escape_sql(factura_ref_id)}
LIMIT 1;""")
        det_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- Detalles inserted: {det_count}, skipped: {det_skipped}")
    sql_lines.append("")

    # Step 5: Update factura totals from detalles
    sql_lines.append("-- Step 5: Update factura totals from detalles")
    sql_lines.append("""
UPDATE facturas f SET
  subtotal = COALESCE(d.sum_subtotal, 0),
  total = COALESCE(d.sum_total, 0)
FROM (
  SELECT factura_id,
         SUM(subtotal) as sum_subtotal,
         SUM(total) as sum_total
  FROM detalle_facturas
  WHERE appsheet_row_id IS NOT NULL
  GROUP BY factura_id
) d
WHERE f.id = d.factura_id
  AND f.appsheet_row_id IS NOT NULL;
""")

    # Step 6: Verification
    sql_lines.append("-- Step 6: Verification")
    sql_lines.append("SELECT 'Cotizaciones migradas' as tabla, COUNT(*) as total FROM cotizaciones WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("SELECT 'Facturas migradas' as tabla, COUNT(*) as total FROM facturas WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("SELECT 'Detalles factura migrados' as tabla, COUNT(*) as total FROM detalle_facturas WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("SELECT 'Top 5 clientes por cotizaciones' as info, c.nombre, COUNT(*) as total")
    sql_lines.append("FROM cotizaciones cot JOIN clientes c ON cot.cliente_id = c.id")
    sql_lines.append("WHERE cot.appsheet_row_id IS NOT NULL GROUP BY c.nombre ORDER BY total DESC LIMIT 5;")
    sql_lines.append("SELECT 'Top 5 clientes por facturas' as info, c.nombre, COUNT(*) as total")
    sql_lines.append("FROM facturas f JOIN clientes c ON f.cliente_id = c.id")
    sql_lines.append("WHERE f.appsheet_row_id IS NOT NULL GROUP BY c.nombre ORDER BY total DESC LIMIT 5;")
    sql_lines.append("")
    sql_lines.append("COMMIT;")

    # Write SQL file
    with open(OUTPUT_SQL, 'w') as f:
        f.write('\n'.join(sql_lines))

    print(f"\nSQL generated: {OUTPUT_SQL}")
    print(f"  Cotizaciones: {cot_count} inserts ({cot_skipped} skipped)")
    print(f"  Facturas: {fac_count} inserts ({fac_skipped} skipped)")
    print(f"  Detalles: {det_count} inserts ({det_skipped} skipped)")
    print(f"  Total SQL lines: {len(sql_lines)}")


if __name__ == '__main__':
    main()
