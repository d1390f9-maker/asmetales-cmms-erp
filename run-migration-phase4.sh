#!/bin/bash
# =============================================================
# Phase 4 Migration: Cotizaciones + Facturas from AppSheet
#
# Run inside server: docker compose exec or direct psql
# Usage: ./run-migration-phase4.sh
# =============================================================

set -e

DB_NAME="asmetales_prod"
DB_USER="asmetales"
SQL_DIR="backend/src/database/appsheet-migration"

echo "=========================================="
echo "Phase 4: Cotizaciones + Facturas Migration"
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
$PSQL_CMD -c "SELECT 'Cotizaciones (antes)' as tabla, COUNT(*) FROM cotizaciones;" 2>/dev/null || echo "  Table cotizaciones does not exist yet (will be created)"
$PSQL_CMD -c "SELECT 'Facturas (antes)' as tabla, COUNT(*) FROM facturas;" 2>/dev/null || echo "  Table facturas does not exist yet (will be created)"

echo ""
echo "Step 1: Running Phase 4 SQL migration..."
echo "-----------------------------------------"
$PSQL_CMD < "$SQL_DIR/phase4-cotizaciones-facturas.sql"

echo ""
echo "Step 2: Post-migration verification"
echo "------------------------------------"
$PSQL_CMD -c "SELECT 'Cotizaciones migradas' as resultado, COUNT(*) as total FROM cotizaciones WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "SELECT 'Facturas migradas' as resultado, COUNT(*) as total FROM facturas WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "SELECT 'Detalles factura' as resultado, COUNT(*) as total FROM detalle_facturas WHERE appsheet_row_id IS NOT NULL;"
$PSQL_CMD -c "
SELECT 'Cotizaciones por estado' as info, estado, COUNT(*) as total
FROM cotizaciones WHERE appsheet_row_id IS NOT NULL
GROUP BY estado ORDER BY total DESC;
"
$PSQL_CMD -c "
SELECT 'Facturas por año' as info, EXTRACT(YEAR FROM fecha)::int as año, COUNT(*) as total
FROM facturas WHERE appsheet_row_id IS NOT NULL
GROUP BY año ORDER BY año;
"

echo ""
echo "=========================================="
echo "Phase 4 migration complete!"
echo "=========================================="
echo ""
echo "Next: rebuild frontend+backend to see the data"
echo "  docker compose -f docker-compose.prod.yml up -d --build backend frontend"
