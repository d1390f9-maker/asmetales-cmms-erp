#!/bin/bash
set -e
echo "=== ASM·360° Suite - Phase 1 Migration ==="
echo ""
echo "Running Clientes + Activos migration..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod < backend/src/database/appsheet-migration/phase1-clientes-activos.sql
echo ""
echo "Running Partes → Productos migration..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod < backend/src/database/appsheet-migration/phase1-partes.sql
echo ""
echo "=== Phase 1 Migration Complete ==="
echo "Migrated: 109 clientes, 74 activos, ~850 productos"
