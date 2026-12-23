#!/bin/bash
echo "=== Phase 3: Plan Maestro Backhus → Códigos de Servicio + Planes PM ==="
echo ""

# Step 1: Fix missing columns (codigos_servicio and planes_mantenimiento)
echo "Step 1: Ensuring required columns exist..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
-- Ensure codigos_servicio table exists with all columns
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS aplica_cmms BOOLEAN DEFAULT true;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS aplica_erp BOOLEAN DEFAULT true;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS activo BOOLEAN DEFAULT true;

-- Ensure planes_mantenimiento has actividades JSONB column
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS actividades JSONB;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS procedimiento TEXT;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS frecuencia_horas INTEGER;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS ultimo_horometro INTEGER;
SQL
echo "✓ Columns verified"
echo ""

# Step 2: Run Plan Maestro migration
echo "Step 2: Loading Plan Maestro data..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod < backend/src/database/appsheet-migration/phase3-plan-maestro.sql
echo ""

# Step 3: Verify
echo "Step 3: Verification..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
SELECT 'Códigos de Servicio' as tabla, COUNT(*) as total FROM codigos_servicio WHERE codigo LIKE 'PM-%';
SELECT 'Planes Mantenimiento' as tabla, COUNT(*) as total FROM planes_mantenimiento;
SELECT nombre, frecuencia_horas as horas, costo_estimado as costo FROM planes_mantenimiento ORDER BY frecuencia_horas;
SQL

echo ""
echo "=== Phase 3 complete! ==="
echo "Now deploy: docker compose -f docker-compose.prod.yml up -d --build backend frontend"
