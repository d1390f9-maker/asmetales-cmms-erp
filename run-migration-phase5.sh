#!/bin/bash
# =============================================================
# Phase 5 Migration: Remisiones + OC Clientes from AppSheet
#
# Run inside server: docker compose exec or direct psql
# Usage: ./run-migration-phase5.sh
# =============================================================

set -e

DB_NAME="asmetales_prod"
DB_USER="asmetales"
SQL_DIR="backend/src/database/appsheet-migration"

echo "=========================================="
echo "Phase 5: Remisiones + OC Clientes Migration"
echo "=========================================="
echo ""

# Detect environment: Docker or local
if command -v docker &> /dev/null && docker ps --format '{{.Names}}' 2>/dev/null | grep -q postgres; then
    PSQL_CMD="docker compose -f docker-compose.prod.yml exec -T postgres psql -U $DB_USER -d $DB_NAME"
    echo "[INFO] Using Docker PostgreSQL"
else
    PSQL_CMD="psql -U $DB_USER -d $DB_NAME"
    echo "[INFO] Using local PostgreSQL"
fi

echo ""
echo "Step 0: Pre-migration check..."
echo "------------------------------"
$PSQL_CMD -c "SELECT 'Empresas' as tabla, COUNT(*) FROM empresas;"
$PSQL_CMD -c "SELECT 'Clientes' as tabla, COUNT(*) FROM clientes;"
$PSQL_CMD -c "SELECT 'OC Clientes (antes)' as tabla, COUNT(*) FROM oc_clientes;" 2>/dev/null || echo "  Table oc_clientes does not exist yet (will be created)"
$PSQL_CMD -c "SELECT 'Remisiones (antes)' as tabla, COUNT(*) FROM remisiones;" 2>/dev/null || echo "  Table remisiones does not exist yet (will be created)"

echo ""
echo "Step 1: Running Phase 5 SQL migration..."
echo "-----------------------------------------"
$PSQL_CMD < "$SQL_DIR/phase5-remisiones-oc.sql"

echo ""
echo "Step 2: Post-migration verification"
echo "------------------------------------"
$PSQL_CMD -c "SELECT 'OC Clientes migradas' as resultado, COUNT(*) as total FROM oc_clientes WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "SELECT 'Detalles OC migrados' as resultado, COUNT(*) as total FROM detalle_oc_clientes WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "SELECT 'Remisiones migradas' as resultado, COUNT(*) as total FROM remisiones WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "
SELECT 'OC por año' as info, EXTRACT(YEAR FROM fecha)::int as año, COUNT(*) as total
FROM oc_clientes WHERE appsheet_row_id IS NOT NULL
GROUP BY año ORDER BY año;
"
$PSQL_CMD -c "
SELECT 'Remisiones por año' as info, EXTRACT(YEAR FROM fecha)::int as año, COUNT(*) as total
FROM remisiones WHERE appsheet_row_id IS NOT NULL
GROUP BY año ORDER BY año;
"
$PSQL_CMD -c "
SELECT 'Total valor OC Clientes' as info, TO_CHAR(SUM(total), 'FM\$999,999,999,999') as valor
FROM oc_clientes WHERE appsheet_row_id IS NOT NULL;
"

echo ""
echo "=========================================="
echo "Phase 5 migration complete!"
echo "=========================================="
echo ""
echo "Next: rebuild frontend+backend to see the data"
echo "  docker compose -f docker-compose.prod.yml up -d --build backend frontend"
