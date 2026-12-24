-- ==============================================
-- Fix: empresa_id INTEGER → UUID en tablas nuevas
-- Las tablas fueron creadas con empresa_id INTEGER
-- pero empresas.id es UUID
-- ==============================================

-- 1. documentos_tecnicos
ALTER TABLE documentos_tecnicos ALTER COLUMN empresa_id TYPE UUID USING empresa_id::text::uuid;

-- 2. notificaciones
ALTER TABLE notificaciones ALTER COLUMN empresa_id TYPE UUID USING empresa_id::text::uuid;

-- 3. alertas_config
ALTER TABLE alertas_config ALTER COLUMN empresa_id TYPE UUID USING empresa_id::text::uuid;

-- 4. backups
ALTER TABLE backups ALTER COLUMN empresa_id TYPE UUID USING empresa_id::text::uuid;

-- 5. backup_config
ALTER TABLE backup_config ALTER COLUMN empresa_id TYPE UUID USING empresa_id::text::uuid;

-- Insertar configuraciones por defecto (ahora con tipo correcto)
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
SELECT 'alertas_config' as tabla, COUNT(*) as registros FROM alertas_config
UNION ALL
SELECT 'backup_config', COUNT(*) FROM backup_config;
