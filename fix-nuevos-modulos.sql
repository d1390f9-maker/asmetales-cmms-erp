-- ==============================================
-- SQL Migration: Nuevos módulos ASM·360°
-- Módulos: Aprendizaje, Notificaciones, Backups, Import/Export
-- Fecha: 2026-12-24
-- ==============================================

-- 1. MÓDULO APRENDIZAJE PARA TÉCNICOS
CREATE TABLE IF NOT EXISTS documentos_tecnicos (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER NOT NULL,
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT,
    tipo VARCHAR(50) NOT NULL DEFAULT 'manual',
    modelo_equipo VARCHAR(100),
    marca VARCHAR(100),
    categoria VARCHAR(100),
    url_archivo VARCHAR(500),
    nombre_archivo VARCHAR(100),
    formato VARCHAR(20),
    tamano_mb DECIMAL(10,2),
    tags TEXT,
    activo BOOLEAN DEFAULT true,
    activo_id INTEGER,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. MÓDULO NOTIFICACIONES Y ALERTAS
CREATE TABLE IF NOT EXISTS notificaciones (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER NOT NULL,
    usuario_id INTEGER,
    tipo VARCHAR(50) NOT NULL,
    prioridad VARCHAR(20) NOT NULL DEFAULT 'media',
    titulo VARCHAR(200) NOT NULL,
    mensaje TEXT NOT NULL,
    enlace VARCHAR(200),
    leida BOOLEAN DEFAULT false,
    leida_en TIMESTAMP,
    canal VARCHAR(20) DEFAULT 'sistema',
    enviada BOOLEAN DEFAULT false,
    enviada_en TIMESTAMP,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS alertas_config (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER NOT NULL,
    tipo_alerta VARCHAR(50) NOT NULL,
    activa BOOLEAN DEFAULT true,
    dias_anticipacion INTEGER DEFAULT 7,
    notificar_sistema BOOLEAN DEFAULT true,
    notificar_email BOOLEAN DEFAULT false,
    notificar_whatsapp BOOLEAN DEFAULT false,
    emails_destino TEXT,
    telefonos_destino TEXT,
    hora_envio VARCHAR(10) DEFAULT '08:00',
    created_at TIMESTAMP DEFAULT NOW()
);

-- 3. MÓDULO BACKUPS
CREATE TABLE IF NOT EXISTS backups (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER,
    nombre VARCHAR(200) NOT NULL,
    tipo VARCHAR(20) NOT NULL DEFAULT 'completo',
    estado VARCHAR(20) DEFAULT 'en_progreso',
    tamano_mb DECIMAL(10,2),
    ruta_archivo VARCHAR(500),
    error TEXT,
    duracion_segundos INTEGER,
    tablas_respaldadas INTEGER,
    registros_totales INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS backup_config (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER UNIQUE,
    activo BOOLEAN DEFAULT true,
    frecuencia VARCHAR(10) DEFAULT 'diario',
    hora_ejecucion VARCHAR(10) DEFAULT '02:00',
    retencion_dias INTEGER DEFAULT 30,
    max_backups INTEGER DEFAULT 10,
    notificar_email BOOLEAN DEFAULT false,
    email_notificacion VARCHAR(200),
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insertar configuraciones por defecto
INSERT INTO alertas_config (empresa_id, tipo_alerta, activa, dias_anticipacion)
SELECT e.id, tipo, true, 7
FROM empresas e
CROSS JOIN (VALUES ('pm_vencido'), ('factura_vencer'), ('inventario_bajo'), ('ot_pendiente')) AS t(tipo)
WHERE NOT EXISTS (
    SELECT 1 FROM alertas_config ac WHERE ac.empresa_id = e.id AND ac.tipo_alerta = t.tipo
);

INSERT INTO backup_config (empresa_id, activo, frecuencia, hora_ejecucion, retencion_dias, max_backups)
SELECT e.id, true, 'diario', '02:00', 30, 10
FROM empresas e
WHERE NOT EXISTS (
    SELECT 1 FROM backup_config bc WHERE bc.empresa_id = e.id
);

-- Verificación
SELECT 'documentos_tecnicos' as tabla, COUNT(*) as check FROM information_schema.tables WHERE table_name = 'documentos_tecnicos'
UNION ALL
SELECT 'notificaciones', COUNT(*) FROM information_schema.tables WHERE table_name = 'notificaciones'
UNION ALL
SELECT 'alertas_config', COUNT(*) FROM information_schema.tables WHERE table_name = 'alertas_config'
UNION ALL
SELECT 'backups', COUNT(*) FROM information_schema.tables WHERE table_name = 'backups'
UNION ALL
SELECT 'backup_config', COUNT(*) FROM information_schema.tables WHERE table_name = 'backup_config';
