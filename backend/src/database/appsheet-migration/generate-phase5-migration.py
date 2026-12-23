#!/usr/bin/env python3
"""
Phase 5 Migration Generator: Remisiones + OC Clientes from AppSheet → PostgreSQL

Reads JSON exports from Google Sheets API and generates idempotent SQL.
Source: SuiteManager AppSheet databases
Target: ASM·360° Suite PostgreSQL (remisiones, oc_clientes, detalle_oc_clientes)

NOTE: "OC Clientes" are purchase orders FROM clients TO Asmetales (inbound),
distinct from "ordenes_compra" which are purchase orders FROM Asmetales TO suppliers (outbound).
"""

import json
import sys
import re
from datetime import datetime

# --- Source file paths ---
REMISIONES_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-xosdqgnmkjbz.txt'
OC_CLIENTES_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-zdjfqbvkmlhd.txt'
OC_PRODUCTOS_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-aqgxhfnhaxnj.txt'
OUTPUT_SQL = '/home/user/asmetales-cmms-erp/backend/src/database/appsheet-migration/phase5-remisiones-oc.sql'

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
    print("Phase 5 Migration Generator: Remisiones + OC Clientes")
    print("=" * 60)

    # Load source data
    with open(REMISIONES_JSON, 'r') as f:
        rem_data = json.load(f)
    with open(OC_CLIENTES_JSON, 'r') as f:
        oc_data = json.load(f)
    with open(OC_PRODUCTOS_JSON, 'r') as f:
        ocp_data = json.load(f)

    rem_rows = rem_data['values'][1:]  # skip header
    oc_rows = oc_data['values'][1:]
    ocp_rows = ocp_data['values'][1:]

    print(f"  Remisiones: {len(rem_rows)} rows")
    print(f"  OC Clientes: {len(oc_rows)} rows")
    print(f"  OC Clientes Productos: {len(ocp_rows)} rows")

    # Build OC Row ID → consecutivo mapping for linking remisiones
    oc_id_to_consecutivo = {}
    for r in oc_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        if row_id and consecutivo:
            oc_id_to_consecutivo[row_id] = consecutivo

    # --- Generate SQL ---
    sql_lines = []
    sql_lines.append("-- =============================================================")
    sql_lines.append("-- Phase 5 Migration: Remisiones + OC Clientes from AppSheet")
    sql_lines.append(f"-- Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    sql_lines.append(f"-- Remisiones: {len(rem_rows)} rows")
    sql_lines.append(f"-- OC Clientes: {len(oc_rows)} rows")
    sql_lines.append(f"-- OC Clientes Productos: {len(ocp_rows)} rows")
    sql_lines.append("-- Idempotent: deletes migrated data before inserting")
    sql_lines.append("--")
    sql_lines.append("-- NOTE: 'oc_clientes' = purchase orders FROM clients TO Asmetales")
    sql_lines.append("--       'ordenes_compra' = purchase orders FROM Asmetales TO suppliers")
    sql_lines.append("-- =============================================================")
    sql_lines.append("")
    sql_lines.append("BEGIN;")
    sql_lines.append("")

    # Step 0: Create tables if not exist
    sql_lines.append("-- Step 0: Ensure tables exist (production has synchronize:false)")
    sql_lines.append("""
CREATE TABLE IF NOT EXISTS oc_clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  consecutivo VARCHAR(50) NOT NULL,
  cliente_id UUID NOT NULL,
  fecha DATE NOT NULL,
  fecha_asignacion DATE,
  moneda VARCHAR(10) DEFAULT 'COP',
  trm DECIMAL(18,2),
  cotizacion_ref VARCHAR(100),
  subtotal DECIMAL(18,2) DEFAULT 0,
  iva DECIMAL(18,2) DEFAULT 0,
  total DECIMAL(18,2) DEFAULT 0,
  estado VARCHAR(50) DEFAULT 'recibida',
  observaciones TEXT,
  appsheet_row_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS detalle_oc_clientes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  oc_cliente_id UUID NOT NULL,
  descripcion VARCHAR(300) DEFAULT '',
  cantidad DECIMAL(15,4) DEFAULT 1,
  precio_unitario DECIMAL(18,2) DEFAULT 0,
  subtotal DECIMAL(18,2) DEFAULT 0,
  moneda VARCHAR(10) DEFAULT 'COP',
  trm DECIMAL(18,2),
  tipo_orden VARCHAR(100),
  appsheet_row_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS remisiones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  consecutivo VARCHAR(50) NOT NULL,
  cliente_id UUID NOT NULL,
  fecha DATE NOT NULL,
  fecha_entrega DATE,
  oc_cliente_id UUID,
  observaciones TEXT,
  guia_transporte VARCHAR(200),
  proveedor_transporte VARCHAR(200),
  appsheet_row_id VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
""")

    # Step 0b: Add appsheet_row_id columns (in case tables existed without it)
    sql_lines.append("-- Add traceability columns if missing")
    sql_lines.append("ALTER TABLE oc_clientes ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("ALTER TABLE detalle_oc_clientes ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("ALTER TABLE remisiones ADD COLUMN IF NOT EXISTS appsheet_row_id VARCHAR(50);")
    sql_lines.append("")

    # Step 1: Clean existing migrated data
    sql_lines.append("-- Step 1: Clean existing migrated data (idempotent)")
    sql_lines.append("DELETE FROM remisiones WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("DELETE FROM detalle_oc_clientes WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("DELETE FROM oc_clientes WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("")

    # =========================================================
    # Step 2: Insert OC Clientes (must come before remisiones for FK linking)
    # =========================================================
    sql_lines.append("-- Step 2: Insert OC Clientes")
    sql_lines.append("-- =============================================================")
    # Header: Row ID(0), OC cliente(1), Fecha(2), Fecha asig.(3), Cliente(4),
    #         PDF(5), Moneda(6), TRM(7), Vincular Cot.(8), Registrada por(9)
    oc_count = 0
    oc_skipped = 0
    for r in oc_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        fecha_str = get_col(r, 2)
        fecha_asig_str = get_col(r, 3)
        cliente_uuid = get_col(r, 4)
        moneda = get_col(r, 6)
        trm_val = parse_number(get_col(r, 7))
        vincular_cot = get_col(r, 8)

        if not consecutivo or not cliente_uuid:
            oc_skipped += 1
            continue

        fecha = parse_date(fecha_str)
        if not fecha:
            oc_skipped += 1
            continue

        fecha_asig = parse_date(fecha_asig_str)

        client_name = CLIENT_MAP.get(cliente_uuid, '')
        if not client_name:
            oc_skipped += 1
            continue

        if not moneda or moneda.strip() == '':
            moneda = 'COP'

        trm_sql = f"{trm_val}" if trm_val > 0 else "NULL"
        fecha_asig_sql = f"'{fecha_asig}'" if fecha_asig else "NULL"
        cot_ref_sql = escape_sql(vincular_cot) if vincular_cot else "NULL"

        sql_lines.append(f"""INSERT INTO oc_clientes (empresa_id, consecutivo, cliente_id, fecha, fecha_asignacion, moneda, trm, cotizacion_ref, estado, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       {escape_sql(consecutivo)},
       c.id,
       '{fecha}',
       {fecha_asig_sql},
       {escape_sql(moneda)},
       {trm_sql},
       {cot_ref_sql},
       'recibida',
       {escape_sql(row_id)}
FROM clientes c
WHERE c.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND (c.nombre ILIKE {escape_sql('%' + client_name + '%')}
       OR c.nombre_corto ILIKE {escape_sql('%' + client_name + '%')})
LIMIT 1;""")
        oc_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- OC Clientes inserted: {oc_count}, skipped: {oc_skipped}")
    sql_lines.append("")

    # =========================================================
    # Step 3: Insert detalle_oc_clientes
    # =========================================================
    sql_lines.append("-- Step 3: Insert detalle OC Clientes")
    sql_lines.append("-- =============================================================")
    # Header: Row ID(0), Cantidad(1), OC cliente(2), N° Cot.(3), Código parte(4),
    #         Precio unitario(5), Moneda(6), TRM(7), Tipo orden(8), Fecha Requerida(9),
    #         Asignada a(10), Confirmada(11), Reconocido en(12)
    det_count = 0
    det_skipped = 0
    for r in ocp_rows:
        det_row_id = get_col(r, 0)
        cantidad = parse_number(get_col(r, 1))
        oc_ref_id = get_col(r, 2)  # AppSheet Row ID of parent OC
        precio_unitario = parse_number(get_col(r, 5))
        moneda = get_col(r, 6)
        trm_val = parse_number(get_col(r, 7))
        tipo_orden = get_col(r, 8)

        if not oc_ref_id or oc_ref_id not in oc_id_to_consecutivo:
            det_skipped += 1
            continue

        if cantidad <= 0:
            cantidad = 1

        if not moneda or moneda.strip() == '':
            moneda = 'COP'

        subtotal_val = cantidad * precio_unitario
        trm_sql = f"{trm_val}" if trm_val > 0 else "NULL"
        tipo_orden_sql = escape_sql(tipo_orden) if tipo_orden else "NULL"

        sql_lines.append(f"""INSERT INTO detalle_oc_clientes (empresa_id, oc_cliente_id, descripcion, cantidad, precio_unitario, subtotal, moneda, trm, tipo_orden, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       oc.id,
       'Producto migrado AppSheet',
       {cantidad},
       {precio_unitario:.2f},
       {subtotal_val:.2f},
       {escape_sql(moneda)},
       {trm_sql},
       {tipo_orden_sql},
       {escape_sql(det_row_id)}
FROM oc_clientes oc
WHERE oc.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND oc.appsheet_row_id = {escape_sql(oc_ref_id)}
LIMIT 1;""")
        det_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- Detalles OC inserted: {det_count}, skipped: {det_skipped}")
    sql_lines.append("")

    # =========================================================
    # Step 4: Update OC totals from detalles
    # =========================================================
    sql_lines.append("-- Step 4: Update OC Clientes totals from detalles")
    sql_lines.append("""
UPDATE oc_clientes oc SET
  subtotal = COALESCE(d.sum_subtotal, 0),
  total = COALESCE(d.sum_subtotal, 0)
FROM (
  SELECT oc_cliente_id,
         SUM(subtotal) as sum_subtotal
  FROM detalle_oc_clientes
  WHERE appsheet_row_id IS NOT NULL
  GROUP BY oc_cliente_id
) d
WHERE oc.id = d.oc_cliente_id
  AND oc.appsheet_row_id IS NOT NULL;
""")

    # =========================================================
    # Step 5: Insert Remisiones
    # =========================================================
    sql_lines.append("-- Step 5: Insert Remisiones")
    sql_lines.append("-- =============================================================")
    # Header: Row ID(0), Remisión(1), Fecha Entrega(2), Empresa(3), Fecha Remisión(4),
    #         OC cliente(5), Observaciones(6), PDF filename(7), Creada por(8),
    #         Registro fotográfico(9), Guía de transporte(10), Proveedor de transporte(11),
    #         Revision(12), Aum. Revision(13)
    rem_count = 0
    rem_skipped = 0
    for r in rem_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        fecha_entrega_str = get_col(r, 2)
        cliente_uuid = get_col(r, 3)  # "Empresa" column = client UUID
        fecha_remision_str = get_col(r, 4)
        oc_cliente_ref = get_col(r, 5)  # AppSheet Row ID of linked OC
        observaciones = get_col(r, 6)
        guia_transporte = get_col(r, 10)
        proveedor_transporte = get_col(r, 11)

        if not consecutivo or not cliente_uuid:
            rem_skipped += 1
            continue

        fecha_remision = parse_date(fecha_remision_str)
        fecha_entrega = parse_date(fecha_entrega_str)
        if not fecha_remision:
            if fecha_entrega:
                fecha_remision = fecha_entrega
            else:
                rem_skipped += 1
                continue

        client_name = CLIENT_MAP.get(cliente_uuid, '')
        if not client_name:
            rem_skipped += 1
            continue

        fecha_entrega_sql = f"'{fecha_entrega}'" if fecha_entrega else "NULL"
        obs_sql = escape_sql(observaciones) if observaciones else "NULL"
        guia_sql = escape_sql(guia_transporte) if guia_transporte else "NULL"
        prov_trans_sql = escape_sql(proveedor_transporte) if proveedor_transporte else "NULL"

        # Link to oc_clientes by appsheet_row_id if reference exists
        if oc_cliente_ref and oc_cliente_ref in oc_id_to_consecutivo:
            oc_link_sql = f"(SELECT id FROM oc_clientes WHERE appsheet_row_id = {escape_sql(oc_cliente_ref)} AND empresa_id = (SELECT id FROM empresas LIMIT 1) LIMIT 1)"
        else:
            oc_link_sql = "NULL"

        sql_lines.append(f"""INSERT INTO remisiones (empresa_id, consecutivo, cliente_id, fecha, fecha_entrega, oc_cliente_id, observaciones, guia_transporte, proveedor_transporte, appsheet_row_id)
SELECT (SELECT id FROM empresas LIMIT 1),
       {escape_sql(consecutivo)},
       c.id,
       '{fecha_remision}',
       {fecha_entrega_sql},
       {oc_link_sql},
       {obs_sql},
       {guia_sql},
       {prov_trans_sql},
       {escape_sql(row_id)}
FROM clientes c
WHERE c.empresa_id = (SELECT id FROM empresas LIMIT 1)
  AND (c.nombre ILIKE {escape_sql('%' + client_name + '%')}
       OR c.nombre_corto ILIKE {escape_sql('%' + client_name + '%')})
LIMIT 1;""")
        rem_count += 1

    sql_lines.append("")
    sql_lines.append(f"-- Remisiones inserted: {rem_count}, skipped: {rem_skipped}")
    sql_lines.append("")

    # =========================================================
    # Step 6: Verification
    # =========================================================
    sql_lines.append("-- Step 6: Verification")
    sql_lines.append("SELECT 'OC Clientes migradas' as tabla, COUNT(*) as total FROM oc_clientes WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("SELECT 'Detalles OC migrados' as tabla, COUNT(*) as total FROM detalle_oc_clientes WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("SELECT 'Remisiones migradas' as tabla, COUNT(*) as total FROM remisiones WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("")
    sql_lines.append("SELECT 'Top 5 clientes por OC' as info, c.nombre, COUNT(*) as total")
    sql_lines.append("FROM oc_clientes oc JOIN clientes c ON oc.cliente_id = c.id")
    sql_lines.append("WHERE oc.appsheet_row_id IS NOT NULL GROUP BY c.nombre ORDER BY total DESC LIMIT 5;")
    sql_lines.append("")
    sql_lines.append("SELECT 'Top 5 clientes por remisiones' as info, c.nombre, COUNT(*) as total")
    sql_lines.append("FROM remisiones r JOIN clientes c ON r.cliente_id = c.id")
    sql_lines.append("WHERE r.appsheet_row_id IS NOT NULL GROUP BY c.nombre ORDER BY total DESC LIMIT 5;")
    sql_lines.append("")
    sql_lines.append("SELECT 'OC por año' as info, EXTRACT(YEAR FROM fecha)::int as año, COUNT(*) as total")
    sql_lines.append("FROM oc_clientes WHERE appsheet_row_id IS NOT NULL GROUP BY año ORDER BY año;")
    sql_lines.append("")
    sql_lines.append("SELECT 'Remisiones por año' as info, EXTRACT(YEAR FROM fecha)::int as año, COUNT(*) as total")
    sql_lines.append("FROM remisiones WHERE appsheet_row_id IS NOT NULL GROUP BY año ORDER BY año;")
    sql_lines.append("")
    sql_lines.append("SELECT 'Total valor OC Clientes' as info, TO_CHAR(SUM(total), 'FM$999,999,999,999') as valor")
    sql_lines.append("FROM oc_clientes WHERE appsheet_row_id IS NOT NULL;")
    sql_lines.append("")
    sql_lines.append("COMMIT;")

    # Write SQL file
    with open(OUTPUT_SQL, 'w') as f:
        f.write('\n'.join(sql_lines))

    print(f"\nSQL generated: {OUTPUT_SQL}")
    print(f"  OC Clientes: {oc_count} inserts ({oc_skipped} skipped)")
    print(f"  Detalles OC: {det_count} inserts ({det_skipped} skipped)")
    print(f"  Remisiones: {rem_count} inserts ({rem_skipped} skipped)")
    print(f"  Total SQL lines: {len(sql_lines)}")


if __name__ == '__main__':
    main()
