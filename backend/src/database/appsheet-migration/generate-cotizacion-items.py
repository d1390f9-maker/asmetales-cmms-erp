#!/usr/bin/env python3
"""
Migrate cotizacion line items from AppSheet → detalle_cotizaciones + recalculate totals.

Source: Google Sheets API exports (cached from previous session)
"""

import json
from datetime import datetime

ITEMS_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-aqgxhfnhaxnj.txt'
PRODUCTS_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-sfcuyeffihap.txt'
COTIZACIONES_JSON = '/root/.claude/projects/-home-user/759d03f9-a101-5f54-9fb8-b9399932124a/tool-results/mcp-Google_Sheets-get_values-iubobndvcqml.txt'
OUTPUT_SQL = '/home/user/asmetales-cmms-erp/fix-cotizaciones-items.sql'


def escape_sql(val):
    if val is None:
        return 'NULL'
    s = str(val).replace("'", "''").strip()
    return f"'{s}'" if s else 'NULL'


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
    # Load data
    with open(ITEMS_JSON) as f:
        items_data = json.load(f)
    with open(PRODUCTS_JSON) as f:
        prod_data = json.load(f)
    with open(COTIZACIONES_JSON) as f:
        cot_data = json.load(f)

    item_rows = items_data['values'][1:]
    prod_rows = prod_data['values'][1:]
    cot_rows = cot_data['values'][1:]

    # Build product map: Row ID → description
    product_map = {}
    for r in prod_rows:
        row_id = get_col(r, 0)
        desc = get_col(r, 3, 'Sin descripción')
        desc2 = get_col(r, 4)
        full_desc = f"{desc} - {desc2}" if desc2 else desc
        if len(full_desc) > 300:
            full_desc = full_desc[:297] + '...'
        product_map[row_id] = full_desc

    # Build cotizacion map: Row ID → consecutivo
    cot_map = {}
    cot_iva_map = {}
    for r in cot_rows:
        row_id = get_col(r, 0)
        consecutivo = get_col(r, 1)
        iva_pct = get_col(r, 14, '19%')
        if row_id and consecutivo:
            cot_map[row_id] = consecutivo
            cot_iva_map[row_id] = parse_number(iva_pct)

    print(f"Products: {len(product_map)}")
    print(f"Cotizaciones: {len(cot_map)}")
    print(f"Items to process: {len(item_rows)}")

    # Generate SQL
    sql = []
    sql.append("-- =============================================================")
    sql.append("-- Fix: Migrate cotizacion line items from AppSheet")
    sql.append(f"-- Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    sql.append(f"-- Items source: {len(item_rows)} rows")
    sql.append("-- =============================================================")
    sql.append("")
    sql.append("BEGIN;")
    sql.append("")
    sql.append("-- Clean existing migrated items")
    sql.append("DELETE FROM detalle_cotizaciones WHERE empresa_id = (SELECT id FROM empresas LIMIT 1);")
    sql.append("")

    inserted = 0
    skipped = 0
    missing_cot = 0
    missing_prod = 0

    for r in item_rows:
        cot_ref = get_col(r, 3)  # N° Cot. = AppSheet Row ID of parent cotizacion
        cantidad = parse_number(get_col(r, 1))
        precio = parse_number(get_col(r, 5))
        prod_ref = get_col(r, 4)  # Código parte = AppSheet Row ID of product

        if not cot_ref or cot_ref not in cot_map:
            missing_cot += 1
            continue

        consecutivo = cot_map[cot_ref]
        iva_pct = cot_iva_map.get(cot_ref, 19)
        if iva_pct == 0:
            iva_pct = 19

        descripcion = product_map.get(prod_ref, 'Producto sin descripción')

        if cantidad <= 0:
            cantidad = 1
        subtotal = cantidad * precio

        sql.append(f"""INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       {escape_sql(descripcion)},
       {cantidad},
       {precio},
       {iva_pct},
       {subtotal:.2f}
FROM cotizaciones c
WHERE c.appsheet_row_id = {escape_sql(cot_ref)}
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;""")
        inserted += 1

    sql.append("")
    sql.append(f"-- Items inserted: {inserted}, skipped (no cot): {missing_cot}")
    sql.append("")

    # Recalculate totals for all cotizaciones
    sql.append("-- Recalculate cotizacion totals from detalles")
    sql.append("""
UPDATE cotizaciones cot SET
  subtotal = COALESCE(d.sum_subtotal, 0),
  iva = COALESCE(d.sum_iva, 0),
  total = COALESCE(d.sum_subtotal, 0) + COALESCE(d.sum_iva, 0)
FROM (
  SELECT cotizacion_id,
         SUM(subtotal) as sum_subtotal,
         SUM(subtotal * iva_pct / 100) as sum_iva
  FROM detalle_cotizaciones
  GROUP BY cotizacion_id
) d
WHERE cot.id = d.cotizacion_id;
""")

    # Verification
    sql.append("-- Verification")
    sql.append("SELECT 'Detalles cotizaciones' as tabla, COUNT(*) as total FROM detalle_cotizaciones;")
    sql.append("SELECT 'Cotizaciones con valor > 0' as check, COUNT(*) FROM cotizaciones WHERE total > 0;")
    sql.append("SELECT 'Top 5 cotizaciones por valor' as info, consecutivo, subtotal, iva, total FROM cotizaciones ORDER BY total DESC LIMIT 5;")
    sql.append("SELECT 'Valor total cotizado' as kpi, TO_CHAR(SUM(total), 'FM$999,999,999,999') as valor FROM cotizaciones WHERE total > 0;")
    sql.append("")
    sql.append("COMMIT;")

    with open(OUTPUT_SQL, 'w') as f:
        f.write('\n'.join(sql))

    print(f"\nSQL generated: {OUTPUT_SQL}")
    print(f"  Items: {inserted} inserts")
    print(f"  Skipped (no cotizacion match): {missing_cot}")
    print(f"  Skipped (no product): {missing_prod}")


if __name__ == '__main__':
    main()
