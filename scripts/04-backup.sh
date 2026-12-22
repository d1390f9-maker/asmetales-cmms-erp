#!/bin/bash
# ============================================================
# ASM·360° Suite — Backup de Base de Datos
# Uso: bash 04-backup.sh
# Genera: ~/backups/asmetales_YYYYMMDD_HHMMSS.sql.gz
#
# Para cron (backup diario 2am):
#   crontab -e
#   0 2 * * * /home/asmetales/asmetales-cmms-erp/scripts/04-backup.sh
# ============================================================
set -euo pipefail

BACKUP_DIR="$HOME/backups"
CONTAINER=$(docker ps --filter "name=postgres" --format "{{.Names}}" | head -1)
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/asmetales_$TIMESTAMP.sql.gz"
KEEP_DAYS=30

# Leer configuracion
APP_DIR="$HOME/asmetales-cmms-erp"
source "$APP_DIR/.env" 2>/dev/null || true
DB_USER="${DB_USER:-asmetales}"
DB_NAME="${DB_NAME:-asmetales_prod}"

mkdir -p "$BACKUP_DIR"

if [ -z "$CONTAINER" ]; then
  echo "ERROR: Contenedor PostgreSQL no encontrado"
  exit 1
fi

# Realizar backup
docker exec "$CONTAINER" pg_dump -U "$DB_USER" "$DB_NAME" | gzip > "$BACKUP_FILE"

# Verificar
SIZE=$(du -sh "$BACKUP_FILE" | cut -f1)
echo "Backup: $BACKUP_FILE ($SIZE)"

# Limpiar backups antiguos
DELETED=$(find "$BACKUP_DIR" -name "asmetales_*.sql.gz" -mtime +$KEEP_DAYS -delete -print | wc -l)
if [ "$DELETED" -gt 0 ]; then
  echo "Limpieza: $DELETED backups antiguos eliminados (>$KEEP_DAYS dias)"
fi

# Listar backups existentes
TOTAL=$(ls -1 "$BACKUP_DIR"/asmetales_*.sql.gz 2>/dev/null | wc -l)
TOTAL_SIZE=$(du -sh "$BACKUP_DIR" 2>/dev/null | cut -f1)
echo "Total: $TOTAL backups ($TOTAL_SIZE)"
