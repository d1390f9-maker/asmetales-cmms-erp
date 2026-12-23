#!/bin/bash
echo "=== Paso 1: Agregar columnas faltantes ==="
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod -f - < backend/src/database/appsheet-migration/fix-missing-columns.sql
echo ""
echo "=== Paso 2: Migración de Órdenes de Trabajo ==="
echo "Insertando 336 OTs desde SmartInspection..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod -f - < backend/src/database/appsheet-migration/phase2-ordenes-trabajo.sql
echo ""
echo "=== Verificación ==="
docker compose -f docker-compose.prod.yml exec postgres psql -U asmetales -d asmetales_prod -c "SELECT estado, COUNT(*) FROM ordenes_trabajo GROUP BY estado ORDER BY COUNT(*) DESC;"
echo "Done!"
