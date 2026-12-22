#!/bin/bash
# ============================================================
# ASM·360° Suite — Preparacion del Servidor
# Ejecutar como root en un VPS Ubuntu 22.04+ / Debian 12+ limpio
# Uso: curl -sSL <url-raw-de-este-script> | bash
#   o: bash 01-server-setup.sh
# ============================================================
set -euo pipefail

echo "================================================"
echo "  ASM·360° Suite — Preparacion del Servidor"
echo "================================================"
echo ""

# --- Validar que somos root ---
if [ "$(id -u)" -ne 0 ]; then
  echo "ERROR: Ejecutar como root (sudo bash $0)"
  exit 1
fi

# --- Variables ---
APP_USER="asmetales"
APP_DIR="/home/$APP_USER/asmetales-cmms-erp"
SWAP_SIZE="2G"

echo "[1/7] Actualizando sistema operativo..."
apt-get update -qq
apt-get upgrade -y -qq
apt-get install -y -qq curl wget git ufw fail2ban unzip htop ncdu

echo "[2/7] Configurando swap ($SWAP_SIZE)..."
if [ ! -f /swapfile ]; then
  fallocate -l $SWAP_SIZE /swapfile
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
  echo "  Swap activado: $SWAP_SIZE"
else
  echo "  Swap ya existe, omitiendo"
fi

echo "[3/7] Instalando Docker..."
if ! command -v docker &>/dev/null; then
  curl -fsSL https://get.docker.com | sh
  systemctl enable docker
  systemctl start docker
  echo "  Docker $(docker --version | cut -d' ' -f3) instalado"
else
  echo "  Docker ya instalado: $(docker --version | cut -d' ' -f3)"
fi

echo "[4/7] Creando usuario de aplicacion: $APP_USER..."
if ! id "$APP_USER" &>/dev/null; then
  useradd -m -s /bin/bash "$APP_USER"
  usermod -aG docker "$APP_USER"
  echo "  Usuario $APP_USER creado y agregado al grupo docker"
else
  usermod -aG docker "$APP_USER"
  echo "  Usuario $APP_USER ya existe, agregado al grupo docker"
fi

echo "[5/7] Configurando firewall (UFW)..."
ufw --force reset >/dev/null 2>&1
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp    comment 'SSH'
ufw allow 80/tcp    comment 'HTTP'
ufw allow 443/tcp   comment 'HTTPS'
ufw --force enable
echo "  Firewall: SSH(22), HTTP(80), HTTPS(443) permitidos"

echo "[6/7] Configurando fail2ban..."
cat > /etc/fail2ban/jail.local << 'JAIL'
[DEFAULT]
bantime = 3600
findtime = 600
maxretry = 5

[sshd]
enabled = true
port = ssh
logpath = %(sshd_log)s
maxretry = 3
bantime = 7200
JAIL
systemctl enable fail2ban
systemctl restart fail2ban
echo "  fail2ban: SSH protegido (3 intentos, ban 2h)"

echo "[7/7] Configurando limites del sistema..."
# Aumentar limites de archivos abiertos para Docker
cat > /etc/security/limits.d/docker.conf << 'LIMITS'
*  soft  nofile  65536
*  hard  nofile  65536
LIMITS

# Optimizaciones de red para servidor web
cat > /etc/sysctl.d/99-asmetales.conf << 'SYSCTL'
net.core.somaxconn = 65535
net.ipv4.tcp_max_syn_backlog = 65535
net.ipv4.ip_local_port_range = 1024 65535
vm.swappiness = 10
SYSCTL
sysctl -p /etc/sysctl.d/99-asmetales.conf >/dev/null 2>&1

echo ""
echo "================================================"
echo "  Servidor preparado exitosamente"
echo "================================================"
echo ""
echo "  Siguiente paso:"
echo "  su - $APP_USER"
echo "  bash scripts/02-deploy.sh"
echo ""
echo "  O si descargaste los scripts en /root:"
echo "  cp scripts/* /home/$APP_USER/"
echo "  chown $APP_USER:$APP_USER /home/$APP_USER/*.sh"
echo "  su - $APP_USER"
echo "  bash 02-deploy.sh"
echo ""
