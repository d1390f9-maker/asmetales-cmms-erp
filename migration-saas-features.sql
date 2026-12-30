-- Migración: Features SaaS (2FA, sesiones, preferencias, API keys, webhooks, email templates, changelog, branding, password reset, CSV export)
-- Ejecutar como usuario 'asmetales' en la base 'asmetales_prod'

BEGIN;

-- === NUEVAS COLUMNAS EN USUARIOS ===
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS two_factor_secret VARCHAR;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS two_factor_enabled BOOLEAN DEFAULT false;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS reset_token VARCHAR;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS reset_token_expires TIMESTAMP;

-- === NUEVAS COLUMNAS EN EMPRESAS (branding) ===
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS favicon_url VARCHAR(500);
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS color_primario VARCHAR(7);
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS color_secundario VARCHAR(7);
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS nombre_app VARCHAR(100);

-- === TABLA: API KEYS ===
CREATE TABLE IF NOT EXISTS api_keys (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(200) NOT NULL,
  key_hash VARCHAR(64) NOT NULL UNIQUE,
  key_prefix VARCHAR(8) NOT NULL,
  permisos TEXT DEFAULT '',
  activa BOOLEAN DEFAULT true,
  ultimo_uso TIMESTAMP,
  uso_total INTEGER DEFAULT 0,
  expira_en TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT fk_api_keys_empresa FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
);

-- === TABLA: WEBHOOKS ===
CREATE TABLE IF NOT EXISTS webhooks (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  url VARCHAR(500) NOT NULL,
  eventos TEXT DEFAULT '',
  activo BOOLEAN DEFAULT true,
  secret VARCHAR(64),
  entregas_exitosas INTEGER DEFAULT 0,
  entregas_fallidas INTEGER DEFAULT 0,
  ultimo_envio TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT fk_webhooks_empresa FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
);

-- === TABLA: EMAIL TEMPLATES ===
CREATE TABLE IF NOT EXISTS email_templates (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  asunto VARCHAR(200) NOT NULL,
  cuerpo_html TEXT,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  CONSTRAINT fk_email_templates_empresa FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
);

-- === TABLA: USER SESSIONS ===
CREATE TABLE IF NOT EXISTS user_sessions (
  id SERIAL PRIMARY KEY,
  usuario_id UUID NOT NULL,
  empresa_id UUID NOT NULL,
  ip_address VARCHAR(45) NOT NULL,
  user_agent VARCHAR(500),
  dispositivo VARCHAR(50),
  ubicacion VARCHAR(100),
  activa BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  last_activity TIMESTAMP
);

-- === TABLA: USER PREFERENCES ===
CREATE TABLE IF NOT EXISTS user_preferences (
  id SERIAL PRIMARY KEY,
  usuario_id VARCHAR NOT NULL,
  idioma VARCHAR(10) DEFAULT 'es',
  tema VARCHAR(10) DEFAULT 'light',
  timezone VARCHAR(50) DEFAULT 'America/Bogota',
  notif_email BOOLEAN DEFAULT true,
  notif_push BOOLEAN DEFAULT true,
  notif_ot_asignada BOOLEAN DEFAULT true,
  notif_pm_vencido BOOLEAN DEFAULT true,
  notif_stock_bajo BOOLEAN DEFAULT true,
  notif_factura_vencer BOOLEAN DEFAULT true,
  formato_fecha VARCHAR(20) DEFAULT 'DD/MM/YYYY',
  pagina_inicio VARCHAR(100) DEFAULT '/dashboard',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- === TABLA: CHANGELOG ===
CREATE TABLE IF NOT EXISTS changelog (
  id SERIAL PRIMARY KEY,
  version VARCHAR(20) NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT NOT NULL,
  tipo VARCHAR(20) DEFAULT 'feature',
  fecha DATE NOT NULL DEFAULT CURRENT_DATE,
  publicado BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);

-- === SEED CHANGELOG INICIAL ===
INSERT INTO changelog (version, titulo, descripcion, tipo, fecha) VALUES
  ('1.5.0', 'Autenticación de dos factores (2FA)', 'Protege tu cuenta con códigos TOTP desde Google Authenticator o Authy.', 'security', '2026-12-30'),
  ('1.5.0', 'Gestión de sesiones activas', 'Visualiza y revoca sesiones desde cualquier dispositivo.', 'security', '2026-12-30'),
  ('1.5.0', 'Recuperación de contraseña', 'Flujo completo de forgot/reset password con token seguro.', 'feature', '2026-12-30'),
  ('1.5.0', 'Preferencias de usuario', 'Configura idioma, tema, zona horaria y notificaciones.', 'feature', '2026-12-30'),
  ('1.5.0', 'Exportación CSV', 'Descarga datos de 8 módulos en formato CSV compatible con Excel.', 'feature', '2026-12-30'),
  ('1.5.0', 'Dashboard de estado del sistema', 'Monitoreo en tiempo real: memoria, BD, uptime, tablas.', 'improvement', '2026-12-30'),
  ('1.5.0', 'API Keys y Webhooks', 'Integración programática con llaves API y webhooks para eventos.', 'feature', '2026-12-30'),
  ('1.5.0', 'Personalización de marca (branding)', 'Colores, logo, favicon y nombre de app por tenant.', 'feature', '2026-12-30'),
  ('1.5.0', 'Plantillas de email', 'Configura plantillas de correo transaccional por tipo de evento.', 'feature', '2026-12-30'),
  ('1.5.0', 'Analytics de plataforma', 'Dashboard de métricas: tenants, usuarios, países, suscripciones.', 'improvement', '2026-12-30')
ON CONFLICT DO NOTHING;

COMMIT;

SELECT 'Migración SaaS Features completada exitosamente' AS resultado;
