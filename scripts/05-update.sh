#!/bin/bash
# ============================================================
# ASM·360° Suite — Actualizar Sistema
# Ejecutar como usuario 'asmetales'
# Uso: bash 05-update.sh
# ============================================================
set -euo pipefail

APP_DIR="$HOME/asmetales-cmms-erp"
cd "$APP_DIR"

echo "================================================"
echo "  ASM·360° Suite — Actualizacion"
echo "================================================"
echo ""

# Verificar que los servicios esten corriendo
if ! docker compose -f docker-compose.prod.yml ps --quiet 2>/dev/null | head -1 | grep -q .; then
  echo "ERROR: Los servicios no estan corriendo"
  echo "Ejecutar primero: bash scripts/02-deploy.sh"
  exit 1
fi

# Backup antes de actualizar
echo "[1/4] Creando backup preventivo..."
bash scripts/04-backup.sh 2>/dev/null || echo "  ADVERTENCIA: No se pudo crear backup"

# Traer cambios
echo ""
echo "[2/4] Obteniendo ultimos cambios..."
git pull origin main
echo ""

# Reconstruir
echo "[3/4] Reconstruyendo imagenes..."
docker compose -f docker-compose.prod.yml build --quiet 2>&1 | tail -3
echo ""

# Reiniciar con zero-downtime (rolling)
echo "[4/4] Reiniciando servicios..."
docker compose -f docker-compose.prod.yml up -d
sleep 10

# Verificar
HEALTH=$(curl -sf http://localhost:4100/api/health 2>/dev/null || echo '{"status":"error"}')
STATUS=$(echo "$HEALTH" | grep -o '"status":"[^"]*"' | cut -d'"' -f4)

echo ""
echo "================================================"
if [ "$STATUS" = "ok" ]; then
  echo "  Actualizacion exitosa"
  echo "  Version: $(git log --oneline -1)"
else
  echo "  ADVERTENCIA: Health check fallo"
  echo "  Revisar logs: docker compose -f docker-compose.prod.yml logs -f"
fi
echo "================================================"
echo ""
