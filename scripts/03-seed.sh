#!/bin/bash
# ============================================================
# ASM·360° Suite — Cargar datos iniciales
# Ejecutar como usuario 'asmetales' despues de 02-deploy.sh
# Uso: bash 03-seed.sh
# ============================================================
set -euo pipefail

APP_DIR="$HOME/asmetales-cmms-erp"
cd "$APP_DIR"

echo "================================================"
echo "  ASM·360° Suite — Carga de Datos Iniciales"
echo "================================================"
echo ""

# Verificar que el backend este corriendo
if ! curl -sf http://localhost/api/health >/dev/null 2>&1 && ! curl -sf http://localhost:4100/api/health >/dev/null 2>&1; then
  echo "ERROR: El backend no esta respondiendo"
  echo "Ejecutar primero: bash scripts/02-deploy.sh"
  exit 1
fi

# Instalar dependencias locales para ejecutar seed
echo "[1/3] Instalando dependencias de seed..."
cd "$APP_DIR/backend"

if [ ! -d "node_modules" ]; then
  npm install --quiet 2>&1 | tail -3
fi

# Leer credenciales del .env
echo "[2/3] Leyendo configuracion..."
source "$APP_DIR/.env" 2>/dev/null || true

export DB_HOST="${DB_HOST:-localhost}"
export DB_PORT="${DB_PORT:-5432}"
export DB_USER="${DB_USER:-asmetales}"
export DB_PASSWORD="${DB_PASSWORD:-asmetales_dev_2026}"
export DB_NAME="${DB_NAME:-asmetales_prod}"

# Para conectar desde el host al PostgreSQL en Docker,
# necesitamos usar localhost y el puerto mapeado
# Pero en prod, postgres no expone el puerto al host
# Asi que ejecutamos el seed dentro del contenedor backend

echo "[3/3] Ejecutando seed..."

# Verificar si PostgreSQL esta accesible localmente
if pg_isready -h localhost -p 5432 -U "$DB_USER" 2>/dev/null; then
  # PostgreSQL accesible desde el host
  DB_HOST=localhost npx ts-node src/database/seed.ts
else
  # Ejecutar seed copiando los fuentes al contenedor
  CONTAINER=$(docker ps --filter "name=backend" --format "{{.Names}}" | head -1)
  if [ -z "$CONTAINER" ]; then
    echo "ERROR: Contenedor backend no encontrado"
    exit 1
  fi

  echo "  Ejecutando seed dentro del contenedor $CONTAINER..."

  # Copiar archivos de seed al contenedor
  docker cp src/database/seed.ts "$CONTAINER:/app/src/database/seed.ts" 2>/dev/null || true

  # Instalar ts-node temporalmente y ejecutar
  docker exec "$CONTAINER" sh -c "
    npm install -g ts-node typescript 2>/dev/null
    cd /app
    DB_HOST=postgres ts-node src/database/seed.ts 2>&1
  " || {
    echo ""
    echo "  Metodo alternativo: ejecutando seed con node compilado..."
    # Compilar seed localmente y ejecutar el JS
    cd "$APP_DIR/backend"
    npx tsc src/database/seed.ts --outDir /tmp/seed-build --esModuleInterop --module commonjs --target es2020 --resolveJsonModule --skipLibCheck 2>/dev/null || true
    if [ -f /tmp/seed-build/database/seed.js ]; then
      docker cp /tmp/seed-build/ "$CONTAINER:/app/seed-build/"
      docker exec "$CONTAINER" sh -c "DB_HOST=postgres node /app/seed-build/database/seed.js"
    else
      echo ""
      echo "  No se pudo ejecutar el seed automaticamente."
      echo "  Ejecutar manualmente:"
      echo "    cd $APP_DIR/backend"
      echo "    DB_HOST=localhost npm run seed"
      echo "  (Requiere que PostgreSQL este accesible en localhost:5432)"
      exit 1
    fi
  }
fi

echo ""
echo "================================================"
echo "  Datos iniciales cargados exitosamente"
echo "================================================"
echo ""
echo "  Datos demo:"
echo "  - 1 empresa (Asmetales Ingenieria S.A.S.)"
echo "  - 18 clientes con equipos Backhus"
echo "  - 52 equipos Backhus (A30, A50, A55, A75, CON60, CON80)"
echo "  - 20 productos/repuestos"
echo "  - 75 cuentas PUC (Plan Unico de Cuentas colombiano)"
echo "  - 3 cuentas bancarias"
echo "  - 8 facturas de ejemplo"
echo "  - 8 empleados"
echo "  - 1 resolucion DIAN"
echo ""
echo "  Login: admin@asmetales.com / admin123"
echo ""
