#!/bin/bash
# ============================================================
# ASM·360° Suite — Despliegue de Produccion
# Ejecutar como usuario 'asmetales' (NO root)
# Uso: bash 02-deploy.sh [dominio]
#   Ejemplo: bash 02-deploy.sh asm360.miempresa.com
#   Sin dominio: despliega en modo IP directa (HTTP)
# ============================================================
set -euo pipefail

DOMAIN="${1:-}"
REPO_URL="https://github.com/d1390f9-maker/asmetales-cmms-erp.git"
APP_DIR="$HOME/asmetales-cmms-erp"

echo "================================================"
echo "  ASM·360° Suite — Despliegue de Produccion"
echo "================================================"
echo ""

# --- Validar Docker ---
if ! docker info &>/dev/null; then
  echo "ERROR: Docker no disponible. Ejecutar primero 01-server-setup.sh como root"
  exit 1
fi

# --- Clonar o actualizar repositorio ---
echo "[1/6] Obteniendo codigo fuente..."
if [ -d "$APP_DIR" ]; then
  cd "$APP_DIR"
  git pull origin main
  echo "  Repositorio actualizado"
else
  git clone "$REPO_URL" "$APP_DIR"
  cd "$APP_DIR"
  echo "  Repositorio clonado"
fi

# --- Generar credenciales seguras ---
echo "[2/6] Configurando variables de entorno..."
if [ ! -f "$APP_DIR/.env" ]; then
  DB_PASS=$(openssl rand -hex 24)
  JWT_SEC=$(openssl rand -hex 64)

  if [ -n "$DOMAIN" ]; then
    CORS_VAL="https://$DOMAIN"
    API_URL="https://$DOMAIN/api"
  else
    SERVER_IP=$(curl -s ifconfig.me 2>/dev/null || hostname -I | awk '{print $1}')
    CORS_VAL="http://$SERVER_IP"
    API_URL="http://$SERVER_IP/api"
  fi

  cat > "$APP_DIR/.env" << ENVFILE
# ASM·360° Suite — Produccion
# Generado: $(date -u +"%Y-%m-%d %H:%M UTC")

# Base de datos
DB_HOST=postgres
DB_PORT=5432
DB_USER=asmetales
DB_PASSWORD=$DB_PASS
DB_NAME=asmetales_prod

# JWT
JWT_SECRET=$JWT_SEC

# Backend
NODE_ENV=production
PORT=4100
CORS_ORIGIN=$CORS_VAL

# Frontend
NEXT_PUBLIC_API_URL=$API_URL
ENVFILE

  echo "  .env creado con credenciales seguras"
  echo "  DB_PASSWORD: $DB_PASS"
  echo "  (Guardar estas credenciales en un lugar seguro)"
  echo ""
else
  echo "  .env ya existe, conservando valores actuales"
fi

# --- Configurar SSL si hay dominio ---
if [ -n "$DOMAIN" ]; then
  echo "[3/6] Configurando SSL para $DOMAIN..."
  mkdir -p "$APP_DIR/nginx/certs"

  if [ ! -f "$APP_DIR/nginx/certs/fullchain.pem" ]; then
    echo "  Intentando obtener certificado Let's Encrypt..."
    echo "  NOTA: El dominio $DOMAIN debe apuntar a la IP de este servidor"
    echo ""

    if command -v certbot &>/dev/null; then
      sudo certbot certonly --standalone --non-interactive --agree-tos \
        --email admin@$DOMAIN -d "$DOMAIN" 2>/dev/null && {
        sudo cp "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" "$APP_DIR/nginx/certs/"
        sudo cp "/etc/letsencrypt/live/$DOMAIN/privkey.pem" "$APP_DIR/nginx/certs/"
        sudo chown -R "$(whoami)" "$APP_DIR/nginx/certs/"
        echo "  Certificado SSL obtenido"
      } || {
        echo "  ADVERTENCIA: No se pudo obtener certificado SSL"
        echo "  Verificar que el DNS de $DOMAIN apunte a este servidor"
        echo "  Puedes ejecutar manualmente:"
        echo "    sudo certbot certonly --standalone -d $DOMAIN"
        echo "  Y luego copiar los certificados a nginx/certs/"
        DOMAIN=""
      }
    else
      echo "  certbot no instalado. Instalando..."
      sudo apt-get install -y -qq certbot
      sudo certbot certonly --standalone --non-interactive --agree-tos \
        --email admin@$DOMAIN -d "$DOMAIN" 2>/dev/null && {
        sudo cp "/etc/letsencrypt/live/$DOMAIN/fullchain.pem" "$APP_DIR/nginx/certs/"
        sudo cp "/etc/letsencrypt/live/$DOMAIN/privkey.pem" "$APP_DIR/nginx/certs/"
        sudo chown -R "$(whoami)" "$APP_DIR/nginx/certs/"
        echo "  Certificado SSL obtenido"
      } || {
        echo "  ADVERTENCIA: No se pudo obtener certificado SSL, continuando sin HTTPS"
        DOMAIN=""
      }
    fi
  else
    echo "  Certificados SSL ya existen"
  fi

  # Generar nginx.conf con HTTPS
  if [ -n "$DOMAIN" ] && [ -f "$APP_DIR/nginx/certs/fullchain.pem" ]; then
    cat > "$APP_DIR/nginx/nginx.conf" << NGINXSSL
events {
    worker_connections 1024;
}

http {
    upstream backend {
        server backend:4100;
    }

    upstream frontend {
        server frontend:3000;
    }

    limit_req_zone \$binary_remote_addr zone=api:10m rate=30r/s;
    limit_req_zone \$binary_remote_addr zone=login:10m rate=5r/m;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
    gzip_min_length 1000;

    server {
        listen 80;
        server_name $DOMAIN;
        return 301 https://\$server_name\$request_uri;
    }

    server {
        listen 443 ssl;
        server_name $DOMAIN;

        ssl_certificate /etc/nginx/certs/fullchain.pem;
        ssl_certificate_key /etc/nginx/certs/privkey.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;
        ssl_prefer_server_ciphers on;

        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

        client_max_body_size 50m;

        location /api/auth/login {
            limit_req zone=login burst=3 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        location /api/ {
            limit_req zone=api burst=50 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }

        location / {
            proxy_pass http://frontend;
            proxy_set_header Host \$host;
            proxy_set_header X-Real-IP \$remote_addr;
            proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto \$scheme;
        }
    }
}
NGINXSSL
    echo "  nginx.conf actualizado con HTTPS para $DOMAIN"
  fi
else
  echo "[3/6] Sin dominio, desplegando en modo HTTP (IP directa)"
fi

# --- Construir imagenes ---
echo "[4/6] Construyendo imagenes Docker (esto toma 2-5 minutos)..."
cd "$APP_DIR"
docker compose -f docker-compose.prod.yml build --quiet 2>&1 | tail -3
echo "  Imagenes construidas"

# --- Levantar servicios ---
echo "[5/6] Iniciando servicios..."
docker compose -f docker-compose.prod.yml up -d
sleep 10

echo "[6/6] Verificando despliegue..."
echo ""

# Health check
MAX_WAIT=60
WAITED=0
while [ $WAITED -lt $MAX_WAIT ]; do
  if curl -sf http://localhost:4100/api/health >/dev/null 2>&1; then
    break
  fi
  sleep 5
  WAITED=$((WAITED + 5))
  echo "  Esperando backend... (${WAITED}s)"
done

HEALTH=$(curl -sf http://localhost:4100/api/health 2>/dev/null || echo '{"status":"error"}')
DB_STATUS=$(echo "$HEALTH" | grep -o '"database":"[^"]*"' | cut -d'"' -f4)

echo ""
echo "================================================"
if [ "$DB_STATUS" = "connected" ]; then
  echo "  DESPLIEGUE EXITOSO"
else
  echo "  DESPLIEGUE CON ADVERTENCIAS"
  echo "  Base de datos: $DB_STATUS"
fi
echo "================================================"
echo ""
echo "  Contenedores:"
docker compose -f docker-compose.prod.yml ps --format "table {{.Name}}\t{{.Status}}" 2>/dev/null || \
  docker compose -f docker-compose.prod.yml ps
echo ""

if [ -n "$DOMAIN" ] && [ -f "$APP_DIR/nginx/certs/fullchain.pem" ]; then
  echo "  URL: https://$DOMAIN"
else
  SERVER_IP=$(curl -s ifconfig.me 2>/dev/null || hostname -I | awk '{print $1}')
  echo "  URL: http://$SERVER_IP"
fi

echo ""
echo "  Siguiente paso: cargar datos iniciales"
echo "  bash scripts/03-seed.sh"
echo ""
echo "  Login: admin@asm360.com.co / admin123"
echo "  IMPORTANTE: Cambiar password del admin despues del primer login"
echo ""
