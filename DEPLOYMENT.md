# ASM·360° Suite — Guia de Despliegue

## Arquitectura del Sistema

```
                    ┌─────────────────────────────────────────────┐
                    │              SERVIDOR / VPS                  │
                    │                                             │
  Internet ──▶ :80/:443 ──▶ ┌─────────┐                          │
                            │  NGINX  │  Rate limiting            │
                            │ Reverse │  Security headers         │
                            │  Proxy  │  Gzip compression         │
                            └────┬────┘                           │
                       ┌─────────┴─────────┐                      │
                       ▼                   ▼                      │
                 ┌──────────┐       ┌───────────┐                 │
                 │ Frontend │       │  Backend   │                │
                 │ Next.js  │       │  NestJS    │                │
                 │  :3000   │       │   :4100    │                │
                 └──────────┘       └─────┬─────┘                 │
                                         ▼                        │
                                   ┌───────────┐                  │
                                   │PostgreSQL │                  │
                                   │   :5432   │                  │
                                   └───────────┘                  │
                    └─────────────────────────────────────────────┘
```

## Requisitos del Servidor

| Componente | Minimo | Recomendado |
|-----------|--------|-------------|
| CPU | 1 vCPU | 2 vCPU |
| RAM | 2 GB | 4 GB |
| Disco | 20 GB SSD | 40 GB SSD |
| OS | Ubuntu 22.04+ / Debian 12+ | Ubuntu 24.04 LTS |
| Docker | 24+ | 27+ |
| Docker Compose | v2 (integrado en Docker) | v2 |

Proveedores recomendados para Colombia: DigitalOcean ($12-24/mes), Hetzner ($4-8/mes), AWS Lightsail ($10-20/mes).

---

## 1. Desarrollo Local (sin Docker)

```bash
# Clonar repositorio
git clone https://github.com/d1390f9-maker/asmetales-cmms-erp.git
cd asmetales-cmms-erp

# Instalar PostgreSQL 16 localmente
# Ubuntu/Debian:
sudo apt install postgresql-16
sudo -u postgres createuser asmetales -P   # password: asmetales_dev_2026
sudo -u postgres createdb asmetales_dev -O asmetales

# Backend
cd backend
npm install
npm run seed          # Cargar datos demo
npm run start:dev     # http://localhost:4100

# Frontend (en otra terminal)
cd frontend
npm install
npm run dev -- -p 4200   # http://localhost:4200

# Login demo: admin@asmetales.com / admin123
```

---

## 2. Desarrollo Local (Docker)

```bash
git clone https://github.com/d1390f9-maker/asmetales-cmms-erp.git
cd asmetales-cmms-erp

# Levantar los 3 servicios
docker compose up --build -d

# Verificar que todo este sano
docker compose ps
# Los 3 contenedores deben mostrar (healthy)

# Cargar datos demo (primera vez)
cd backend && npm install && npm run seed
# O desde dentro del contenedor:
# docker exec -it asmetales-cmms-erp-backend-1 sh
# npm run seed  <-- requiere ts-node, solo funciona si se instala

# Acceder
# Frontend: http://localhost:4200
# Backend API: http://localhost:4100/api
# Swagger: http://localhost:4100/api/docs
# Login: admin@asmetales.com / admin123

# Detener
docker compose down

# Detener y borrar datos
docker compose down -v   # CUIDADO: borra la base de datos
```

---

## 3. Despliegue en Produccion

### 3.1 Preparar el servidor

```bash
# Conectar al servidor
ssh root@tu-servidor-ip

# Instalar Docker (Ubuntu 24.04)
curl -fsSL https://get.docker.com | sh
systemctl enable docker

# Crear usuario de aplicacion
useradd -m -s /bin/bash asmetales
usermod -aG docker asmetales
su - asmetales
```

### 3.2 Clonar y configurar

```bash
git clone https://github.com/d1390f9-maker/asmetales-cmms-erp.git
cd asmetales-cmms-erp

# Crear archivo de variables de entorno
cp .env.example .env
```

### 3.3 Editar variables de produccion

```bash
nano .env
```

```env
# Base de datos
DB_HOST=postgres
DB_PORT=5432
DB_USER=asmetales
DB_PASSWORD=GenerarContraSegura_$(openssl rand -hex 16)
DB_NAME=asmetales_prod

# JWT — CAMBIAR OBLIGATORIAMENTE
JWT_SECRET=$(openssl rand -hex 64)

# Backend
NODE_ENV=production
PORT=4100
CORS_ORIGIN=https://asm360.tudominio.com

# Frontend
NEXT_PUBLIC_API_URL=https://asm360.tudominio.com/api
```

Generar valores seguros:
```bash
# Password DB
echo "DB_PASSWORD=$(openssl rand -hex 24)"

# JWT Secret
echo "JWT_SECRET=$(openssl rand -hex 64)"
```

### 3.4 Configurar dominio y SSL

**Opcion A: Certbot (Let's Encrypt) — Recomendado**

```bash
# Instalar certbot
sudo apt install certbot

# Obtener certificado (el servidor debe tener puerto 80 libre)
sudo certbot certonly --standalone -d asm360.tudominio.com

# Copiar certificados donde nginx los espera
mkdir -p nginx/certs
sudo cp /etc/letsencrypt/live/asm360.tudominio.com/fullchain.pem nginx/certs/
sudo cp /etc/letsencrypt/live/asm360.tudominio.com/privkey.pem nginx/certs/
sudo chown -R $(whoami) nginx/certs/
```

Actualizar `nginx/nginx.conf` para HTTPS:

```nginx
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

    limit_req_zone $binary_remote_addr zone=api:10m rate=30r/s;
    limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;

    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml;
    gzip_min_length 1000;

    # Redirigir HTTP a HTTPS
    server {
        listen 80;
        server_name asm360.tudominio.com;
        return 301 https://$server_name$request_uri;
    }

    server {
        listen 443 ssl;
        server_name asm360.tudominio.com;

        ssl_certificate /etc/nginx/certs/fullchain.pem;
        ssl_certificate_key /etc/nginx/certs/privkey.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers HIGH:!aNULL:!MD5;

        # Security headers
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;
        add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

        client_max_body_size 50m;

        # API
        location /api/ {
            limit_req zone=api burst=50 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }

        # Login rate limit (5 intentos/minuto)
        location /api/auth/login {
            limit_req zone=login burst=3 nodelay;
            proxy_pass http://backend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        }

        # Frontend
        location / {
            proxy_pass http://frontend;
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
        }
    }
}
```

**Opcion B: Sin dominio (IP directa)**

Usar el `nginx.conf` existente tal cual. El sistema sera accesible en `http://IP-DEL-SERVIDOR/`.

### 3.5 Desplegar

```bash
# Levantar produccion
docker compose -f docker-compose.prod.yml up -d --build

# Verificar estado
docker compose -f docker-compose.prod.yml ps

# Ver logs
docker compose -f docker-compose.prod.yml logs -f

# Cargar datos iniciales (solo primera vez)
# Opcion: ejecutar seed desde maquina local apuntando al servidor
# O copiar los archivos de seed al contenedor y ejecutar
```

### 3.6 Verificar despliegue

```bash
# Health check del backend
curl https://asm360.tudominio.com/api/health

# Respuesta esperada:
# {"status":"ok","timestamp":"...","uptime":...,"database":"connected","version":"0.1.0"}

# Verificar contenedores
docker compose -f docker-compose.prod.yml ps
# Todos deben mostrar (healthy)
```

---

## 4. Operaciones

### Backups de Base de Datos

```bash
# Backup manual
docker exec asmetales-cmms-erp-postgres-1 \
  pg_dump -U asmetales asmetales_prod > backup_$(date +%Y%m%d_%H%M%S).sql

# Restaurar
cat backup_20261222_120000.sql | docker exec -i asmetales-cmms-erp-postgres-1 \
  psql -U asmetales asmetales_prod
```

**Backup automatico (cron)**:
```bash
# Agregar a crontab: backup diario a las 2am
crontab -e

0 2 * * * docker exec asmetales-cmms-erp-postgres-1 pg_dump -U asmetales asmetales_prod | gzip > /home/asmetales/backups/db_$(date +\%Y\%m\%d).sql.gz
```

### Actualizar el Sistema

```bash
cd asmetales-cmms-erp

# Traer cambios
git pull origin main

# Reconstruir y reiniciar
docker compose -f docker-compose.prod.yml up -d --build

# Si cambio el schema de base de datos:
# En produccion, synchronize esta deshabilitado.
# Usar migraciones TypeORM (pendiente de implementar)
```

### Renovar Certificado SSL

```bash
# Certbot renueva automaticamente, pero para forzar:
sudo certbot renew

# Copiar certificados nuevos
sudo cp /etc/letsencrypt/live/asm360.tudominio.com/fullchain.pem nginx/certs/
sudo cp /etc/letsencrypt/live/asm360.tudominio.com/privkey.pem nginx/certs/

# Reiniciar nginx
docker compose -f docker-compose.prod.yml restart nginx
```

### Monitoreo

```bash
# Estado de contenedores
docker compose -f docker-compose.prod.yml ps

# Logs en tiempo real
docker compose -f docker-compose.prod.yml logs -f backend

# Uso de recursos
docker stats

# Health check programatico
curl -sf https://asm360.tudominio.com/api/health | jq .status
```

### Reiniciar servicios

```bash
# Todo
docker compose -f docker-compose.prod.yml restart

# Solo backend (despues de un cambio de config)
docker compose -f docker-compose.prod.yml restart backend

# Reconstruir solo frontend (cambios de UI)
docker compose -f docker-compose.prod.yml up -d --build frontend
```

---

## 5. Rate Limiting y Seguridad

| Endpoint | Limite | Burst |
|----------|--------|-------|
| POST /api/auth/login | 5 req/min | 3 |
| /api/* (general) | 30 req/seg | 50 |
| Uploads | 50 MB max | — |

Headers de seguridad incluidos:
- `X-Frame-Options: SAMEORIGIN` — previene clickjacking
- `X-Content-Type-Options: nosniff` — previene MIME sniffing
- `X-XSS-Protection: 1; mode=block` — proteccion XSS legacy
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Strict-Transport-Security` — fuerza HTTPS (solo con SSL)

---

## 6. Puertos y Servicios

| Servicio | Puerto Interno | Puerto Externo | Notas |
|----------|---------------|----------------|-------|
| PostgreSQL | 5432 | — (no expuesto en prod) | Solo accesible dentro de Docker |
| Backend NestJS | 4100 | — (via nginx) | API REST + Swagger |
| Frontend Next.js | 3000 | — (via nginx) | SSR + standalone |
| Nginx | 80, 443 | 80, 443 | Punto de entrada unico |
| Swagger Docs | — | /api/docs | Solo en NODE_ENV=development |

---

## 7. Variables de Entorno — Referencia

| Variable | Requerida | Default | Descripcion |
|----------|-----------|---------|-------------|
| `DB_HOST` | Si | postgres | Host de PostgreSQL |
| `DB_PORT` | No | 5432 | Puerto de PostgreSQL |
| `DB_USER` | Si | asmetales | Usuario de base de datos |
| `DB_PASSWORD` | Si | — | Password de base de datos |
| `DB_NAME` | Si | asmetales_dev | Nombre de la base de datos |
| `JWT_SECRET` | Si | — | Secreto para tokens JWT (min 32 chars) |
| `NODE_ENV` | No | development | development / production |
| `PORT` | No | 4100 | Puerto del backend |
| `CORS_ORIGIN` | No | * | Origen permitido para CORS |
| `NEXT_PUBLIC_API_URL` | Si | — | URL completa del API (incluye /api) |
| `HOSTNAME` | No | 0.0.0.0 | Bind address de Next.js (Docker) |

---

## 8. CI/CD (GitHub Actions)

El pipeline `.github/workflows/ci.yml` se ejecuta en cada push/PR a `main`:

1. **Backend**: `npm ci` → `tsc --noEmit` (typecheck) → `npm run build`
2. **Frontend**: `npm ci` → `npm run build`
3. **Docker**: Build test de ambas imagenes

Para despliegue automatico al servidor, agregar un job de deploy:

```yaml
  deploy:
    needs: [backend, frontend, docker]
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main' && github.event_name == 'push'
    steps:
      - name: Deploy to server
        uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.SERVER_HOST }}
          username: ${{ secrets.SERVER_USER }}
          key: ${{ secrets.SERVER_SSH_KEY }}
          script: |
            cd ~/asmetales-cmms-erp
            git pull origin main
            docker compose -f docker-compose.prod.yml up -d --build
```

Secretos requeridos en GitHub (Settings → Secrets):
- `SERVER_HOST`: IP o dominio del servidor
- `SERVER_USER`: Usuario SSH (asmetales)
- `SERVER_SSH_KEY`: Llave privada SSH

---

## 9. Troubleshooting

| Problema | Causa | Solucion |
|----------|-------|----------|
| Frontend crashea al iniciar en Docker | Falta `HOSTNAME=0.0.0.0` | Agregar env var en docker-compose |
| `npm ci` falla con peer deps | NestJS 11 peer conflict | `.npmrc` con `legacy-peer-deps=true` |
| Backend no conecta a DB | PostgreSQL no esta healthy | `docker compose logs postgres` |
| Login no funciona | No se ejecuto seed | `cd backend && npm run seed` |
| CORS error en browser | `CORS_ORIGIN` no coincide con URL | Verificar variable en .env |
| Health check falla | Backend aun iniciando | Esperar 30s, verificar logs |
| Swagger no aparece | `NODE_ENV=production` | Swagger solo disponible en dev |
| `NEXT_PUBLIC_API_URL` no toma efecto | Es variable de build-time | Reconstruir frontend imagen |

---

## 10. Checklist Pre-Produccion

- [ ] Cambiar `DB_PASSWORD` a una contrasena segura
- [ ] Generar `JWT_SECRET` con `openssl rand -hex 64`
- [ ] Configurar dominio DNS apuntando al servidor
- [ ] Obtener certificado SSL (Let's Encrypt)
- [ ] Actualizar `nginx.conf` con configuracion HTTPS
- [ ] Establecer `CORS_ORIGIN` al dominio real
- [ ] Establecer `NEXT_PUBLIC_API_URL` al dominio real con /api
- [ ] Ejecutar seed de datos iniciales (o migrar datos reales)
- [ ] Cambiar password del usuario admin
- [ ] Configurar backup automatico de base de datos
- [ ] Verificar health check: `curl https://dominio/api/health`
- [ ] Probar login desde navegador
- [ ] Configurar renovacion automatica de SSL
- [ ] (Futuro) Configurar migraciones TypeORM para cambios de schema
- [ ] (Futuro) Certificacion DIAN para facturacion electronica real
