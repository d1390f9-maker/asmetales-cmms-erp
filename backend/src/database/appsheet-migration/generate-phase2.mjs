import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, 'data');

const part1 = JSON.parse(readFileSync(join(dataDir, 'informes-part1.json'), 'utf8'));
const part2 = JSON.parse(readFileSync(join(dataDir, 'informes-part2.json'), 'utf8'));
const part3 = JSON.parse(readFileSync(join(dataDir, 'informes-part3.json'), 'utf8'));

const allOTs = [...part1.values, ...part2.values, ...part3.values];
console.log(`Total OTs: ${allOTs.length}`);

const statusMap = {
  'N4IFS9SxWo4uAWVSn6sEW8': 'cerrada',
  'ztpQQiieqe4nuDvcribChb': 'cerrada',
  'VVkWtsqssQ4WeNj6eBVheb': 'cerrada',
  'IzYLEjDm6v4ki4ZQb1ACR3': 'cancelada',
  'WQaC8S3ofY4peqoEmzs970': 'en_proceso',
  'R3YjJAaZEx43Ip3wAbyFZb': 'en_proceso',
  'YglO_3d-_f4ueGSI1oinF4': 'abierta',
  'eAGWt62Pv04BQ9cZjrQJL5': 'abierta',
  '87QleWcdoD4WIzuSCSt88a': 'abierta',
  'pDlmIQH16U4Nu59YayWEw5': 'abierta',
};

function extractSerial(pdfName) {
  if (!pdfName || !pdfName.trim()) return null;
  const parts = pdfName.split(' - ');
  if (parts.length < 2) return null;
  let serial = parts[1].trim();
  if (serial.includes(',')) serial = serial.split(',')[0].trim();
  return serial || null;
}

function esc(val) {
  if (val === undefined || val === null || val === '') return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function escNotNull(val) {
  return `'${String(val).replace(/'/g, "''")}'`;
}

function convertDate(dateStr) {
  if (!dateStr || dateStr.trim() === '') return null;
  const p = dateStr.trim().split('/');
  if (p.length !== 3) return null;
  return `${p[2]}-${p[0].padStart(2,'0')}-${p[1].padStart(2,'0')}`;
}

function getTipoSubtipo(alcance) {
  if (!alcance) return { tipo: 'correctivo', subtipo: null };
  const l = alcance.toLowerCase();
  if (l.includes('mantenimiento preventivo')) return { tipo: 'preventivo', subtipo: null };
  if (l.includes('inspección técnica') || l.includes('inspeccion tecnica')) return { tipo: 'preventivo', subtipo: 'inspeccion' };
  if (l.includes('mantenimiento de emergencia')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('mantenimiento correctivo')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('mantenimiento de garantía')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('comisionamiento') || l.includes('entrega')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('conexiones eléctricas') || l.includes('corregir conexiones')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('balanceo dinámico')) return { tipo: 'correctivo', subtipo: null };
  if (l.includes('instalación')) return { tipo: 'correctivo', subtipo: null };
  return { tipo: 'correctivo', subtipo: null };
}

let sql = `-- Phase 2: Migración de Órdenes de Trabajo (SmartInspection → ordenes_trabajo)
-- Generated: ${new Date().toISOString()}
-- Total OTs: ${allOTs.length}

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

`;

let inserted = 0, orphaned = 0, skipped = 0;

for (const row of allOTs) {
  const consecutivo = row[1];
  if (!consecutivo) { skipped++; continue; }

  const fechaInicio = convertDate(row[2]);
  const fechaFin = convertDate(row[3]);
  const objeto = (row[4] || '').substring(0, 500);
  const alcance = row[5] || '';
  const info = row[6] || '';
  const horas = parseFloat(row[7]) || 0;
  const pdfName = row[8] || '';
  const estadoUuid = row[13] || '';
  const estado = statusMap[estadoUuid] || 'abierta';
  const { tipo, subtipo } = getTipoSubtipo(alcance);
  const serial = extractSerial(pdfName);

  const createdAt = fechaFin || fechaInicio;

  if (serial) {
    sql += `  -- ${consecutivo} (${serial})
  INSERT INTO ordenes_trabajo (id, empresa_id, consecutivo, activo_id, cliente_id, tipo, subtipo, prioridad, estado, descripcion, diagnostico, trabajos_realizados, fecha_inicio, fecha_fin, horas_trabajo, created_at, updated_at)
  SELECT gen_random_uuid(), v_emp_id, ${escNotNull(consecutivo)}, a.id, a.cliente_id, ${escNotNull(tipo)}, ${esc(subtipo)}, 'media', ${escNotNull(estado)}, ${esc(objeto)}, ${esc(info)}, ${esc(alcance)}, ${fechaInicio ? `'${fechaInicio}'::timestamp` : 'NULL'}, ${fechaFin ? `'${fechaFin}'::timestamp` : 'NULL'}, ${horas}, ${createdAt ? `'${createdAt}'::timestamp` : 'NOW()'}, NOW()
  FROM activos_cmms a WHERE a.empresa_id = v_emp_id AND a.codigo = ${escNotNull(serial)} LIMIT 1;
  v_count := v_count + 1;
`;
    inserted++;
  } else {
    // activo_id is NOT NULL — skip OTs without a machine
    sql += `  -- SKIPPED: ${consecutivo} (sin máquina identificada)\n`;
    orphaned++;
  }
}

sql += `
  RAISE NOTICE 'Phase 2 migration completed: % OTs with machine, % orphaned', v_count, v_orphan;
END $$;

COMMIT;
`;

const outPath = join(__dirname, 'phase2-ordenes-trabajo.sql');
writeFileSync(outPath, sql);
console.log(`SQL written: ${outPath}`);
console.log(`  With machine: ${inserted}`);
console.log(`  Orphaned: ${orphaned}`);
console.log(`  Skipped: ${skipped}`);
console.log(`  Total: ${allOTs.length}`);
