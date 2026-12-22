#!/bin/bash
set -e

DOMAIN="asm360.com.co"
EMAIL="d1390f9@gmail.com"
PROJECT_DIR="/home/asmetales/asmetales-cmms-erp"
CERTS_DIR="$PROJECT_DIR/nginx/certs"

echo "=== SSL Setup for $DOMAIN ==="

# Install certbot
apt-get update -qq
apt-get install -y certbot

# Stop nginx to free port 80
cd "$PROJECT_DIR"
docker compose -f docker-compose.prod.yml stop nginx 2>/dev/null || true

# Get certificate
certbot certonly --standalone \
  -d "$DOMAIN" \
  -d "www.$DOMAIN" \
  --email "$EMAIL" \
  --agree-tos \
  --non-interactive

# Copy certs to project
mkdir -p "$CERTS_DIR"
cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem "$CERTS_DIR/"
cp /etc/letsencrypt/live/$DOMAIN/privkey.pem "$CERTS_DIR/"
chown -R asmetales:asmetales "$CERTS_DIR"

echo "=== SSL certificates installed ==="
echo "Now restart as asmetales user:"
echo "  su - asmetales"
echo "  cd asmetales-cmms-erp"
echo "  docker compose -f docker-compose.prod.yml up -d"
echo ""
echo "Site will be available at: https://$DOMAIN"
