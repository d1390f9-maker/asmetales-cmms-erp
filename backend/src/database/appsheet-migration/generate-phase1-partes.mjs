#!/usr/bin/env node
import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const dir = dirname(fileURLToPath(import.meta.url));
const tsv = readFileSync(join(dir, 'partes-data.tsv'), 'utf8');
const data = tsv.trim().split('\n').map(l => l.split('\t'));

function esc(v) {
  if (!v || !(v = v.replace(/\.+$/, '').trim()) || v === '.' || v === '-' || v === '0') return 'NULL';
  return "'" + v.replace(/'/g, "''") + "'";
}
function escNN(v) {
  if (!v || !(v = v.replace(/\.+$/, '').trim())) return "''";
  return "'" + v.replace(/'/g, "''") + "'";
}

let sql = `-- Phase 1 Migration: Partes → Productos
-- Generated ${new Date().toISOString()}
-- ${data.length} parts from AppSheet SuiteManager

BEGIN;

DO $$ DECLARE
  eid UUID;
BEGIN
  SELECT id INTO eid FROM empresas LIMIT 1;
  IF eid IS NULL THEN RAISE EXCEPTION 'No empresa found'; END IF;

  DELETE FROM productos WHERE empresa_id = eid;
  RAISE NOTICE 'Cleared existing products for empresa %', eid;

`;

const seen = new Set();
let count = 0;
for (const [sai, code, name, desc] of data) {
  if (!code && !name) continue;
  const c = (code || name).replace(/\.+$/, '').trim();
  if (!c) continue;
  const key = c.toUpperCase();
  if (seen.has(key)) continue;
  seen.add(key);
  const n = (name || code).trim();
  const obs = sai && sai.trim() ? 'Código SAI: ' + sai.replace(/\.+$/, '').trim() : '';
  sql += `  INSERT INTO productos (id, empresa_id, codigo, nombre, descripcion, tipo, categoria, unidad_medida, precio_unitario, iva_pct, activo, observaciones)
  VALUES (gen_random_uuid(), eid, ${escNN(c)}, ${escNN(n)}, ${esc(desc)}, 'repuesto', 'repuesto_backhus', 'und', 0, 19, true, ${esc(obs)});\n`;
  count++;
}

sql += `
  RAISE NOTICE 'Inserted ${count} products';
END $$;

COMMIT;
`;

writeFileSync(join(dir, 'phase1-partes.sql'), sql);
console.log('Generated phase1-partes.sql');
console.log(count + ' products (' + (data.length - count) + ' skipped)');
