#!/bin/bash
# ============================================================
# Phase 6 Migration: Registro de horas + Configuraciones + Recargos + Compensatorios
# FINAL MIGRATION PHASE
# ============================================================

set -e

SQL_FILE="backend/src/database/appsheet-migration/phase6-horas-configuraciones.sql"
DB_NAME="asmetales_prod"

echo "============================================================"
echo "  Phase 6: FINAL Migration - Horas + Configuraciones"
echo "============================================================"
echo ""

# Check SQL file exists
if [ ! -f "$SQL_FILE" ]; then
    echo "ERROR: SQL file not found: $SQL_FILE"
    exit 1
fi

LINE_COUNT=$(wc -l < "$SQL_FILE")
echo "SQL file: $SQL_FILE ($LINE_COUNT lines)"
echo ""

# Detect environment (Docker or local)
if docker compose -f docker-compose.prod.yml ps postgres 2>/dev/null | grep -q "running"; then
    echo "Detected: Docker environment (production)"
    EXEC_CMD="docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d $DB_NAME"
elif docker compose ps postgres 2>/dev/null | grep -q "running"; then
    echo "Detected: Docker environment (development)"
    EXEC_CMD="docker compose exec -T postgres psql -U asmetales -d $DB_NAME"
else
    echo "Detected: Local PostgreSQL"
    EXEC_CMD="psql -U asmetales -d $DB_NAME"
fi

echo ""
echo "--- Pre-migration check ---"
echo "Checking if tables already exist..."
$EXEC_CMD -c "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'registro_horas') AS registro_horas_exists;" 2>/dev/null || true
$EXEC_CMD -c "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'configuraciones_equipo') AS config_equipo_exists;" 2>/dev/null || true
$EXEC_CMD -c "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'recargos_horas_extra') AS recargos_exists;" 2>/dev/null || true
$EXEC_CMD -c "SELECT EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'compensatorios') AS compensatorios_exists;" 2>/dev/null || true

echo ""
echo "--- Executing Phase 6 migration ---"
echo "This will create 4 new tables and insert 1,062 records..."
echo ""

$EXEC_CMD < "$SQL_FILE"

echo ""
echo "--- Post-migration verification ---"
$EXEC_CMD -c "
SELECT 'registro_horas' AS tabla, COUNT(*) AS total FROM registro_horas WHERE empresa_id = '11111111-1111-1111-1111-111111111111'
UNION ALL
SELECT 'configuraciones_equipo', COUNT(*) FROM configuraciones_equipo WHERE empresa_id = '11111111-1111-1111-1111-111111111111'
UNION ALL
SELECT 'recargos_horas_extra', COUNT(*) FROM recargos_horas_extra WHERE empresa_id = '11111111-1111-1111-1111-111111111111'
UNION ALL
SELECT 'compensatorios', COUNT(*) FROM compensatorios WHERE empresa_id = '11111111-1111-1111-1111-111111111111'
ORDER BY tabla;
"

echo ""
echo "============================================================"
echo "  Phase 6 migration complete!"
echo "  TODAS LAS FASES DE MIGRACIÓN COMPLETADAS"
echo "============================================================"
echo ""
echo "Tables created:"
echo "  - registro_horas (949 records)"
echo "  - configuraciones_equipo (33 records)"
echo "  - recargos_horas_extra (13 records)"
echo "  - compensatorios (67 records)"
echo ""
echo "Next: Deploy the application"
echo "  docker compose -f docker-compose.prod.yml up -d --build backend frontend"
