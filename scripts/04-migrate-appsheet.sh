#!/bin/bash
# ============================================================
# ASM·360° Suite — Migración de Datos AppSheet a Producción
# Ejecutar en el servidor Hetzner (178.156.220.49)
# ============================================================

set -e

echo "============================================"
echo "  ASM·360° Suite — Migración AppSheet"
echo "============================================"
echo ""

# Detectar contenedor postgres
PG_CONTAINER=$(docker ps -qf "name=postgres")
if [ -z "$PG_CONTAINER" ]; then
  echo "ERROR: Contenedor PostgreSQL no encontrado"
  echo "Ejecuta primero: docker compose -f docker-compose.prod.yml up -d"
  exit 1
fi
echo "PostgreSQL container: $PG_CONTAINER"
echo ""

# Paso 1: Pull últimos cambios
echo "── Paso 1: Descargar cambios de GitHub ──"
cd /home/asmetales/asmetales-cmms-erp
git pull
echo ""

# Paso 2: Fase 1 — Clientes + Partes + Eliminar gmail users
echo "── Paso 2: Fase 1 — 109 Clientes + 877 Partes ──"
docker exec -i "$PG_CONTAINER" psql -U asmetales asmetales_prod \
  < backend/src/database/migration-appsheet.sql
echo ""

# Paso 3: Fase 2 — 74 Máquinas SmartInspection
echo "── Paso 3: Fase 2 — 74 Máquinas Backhus ──"
docker exec -i "$PG_CONTAINER" psql -U asmetales asmetales_prod \
  < backend/src/database/migration-machines.sql
echo ""

# Paso 4: Cambio Super Admin
echo "── Paso 4: Actualizar Super Admin ──"
docker exec -i "$PG_CONTAINER" psql -U asmetales asmetales_prod \
  < backend/src/database/migration-superadmin.sql
echo ""

# Paso 5: Reconstruir backend + frontend
echo "── Paso 5: Reconstruir contenedores ──"
docker compose -f docker-compose.prod.yml up -d --build backend frontend
echo ""

# Paso 6: Esperar a que los servicios estén listos
echo "── Paso 6: Verificando servicios ──"
sleep 15
echo "Health check:"
curl -s http://localhost:4100/api/health | head -c 200
echo ""
echo ""

echo "============================================"
echo "  Migración completada"
echo "============================================"
echo ""
echo "  Datos migrados:"
echo "    - 109 clientes reales"
echo "    - 877 partes/repuestos Backhus"
echo "    - 74 máquinas en flota"
echo "    - Super admin: diego.gonzalez@asm360.com.co"
echo ""
echo "  Verificar en: https://asm360.com.co"
echo "============================================"
