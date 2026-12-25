-- Migración: Agregar cliente_id a planes_mantenimiento y registros_falla
-- Propósito: Identificación directa del cliente en módulos que interactúan con equipos del cliente

-- 1. Agregar columna cliente_id a planes_mantenimiento
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS cliente_id UUID;
ALTER TABLE planes_mantenimiento
  ADD CONSTRAINT fk_pm_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL;

-- 2. Agregar columna cliente_id a registros_falla
ALTER TABLE registros_falla ADD COLUMN IF NOT EXISTS cliente_id UUID;
ALTER TABLE registros_falla
  ADD CONSTRAINT fk_falla_cliente FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL;

-- 3. Poblar cliente_id desde la relación con activos (datos existentes)
UPDATE planes_mantenimiento pm
SET cliente_id = a.cliente_id
FROM activos_cmms a
WHERE pm.activo_id = a.id
  AND a.cliente_id IS NOT NULL
  AND pm.cliente_id IS NULL;

UPDATE registros_falla rf
SET cliente_id = a.cliente_id
FROM activos_cmms a
WHERE rf.activo_id = a.id
  AND a.cliente_id IS NOT NULL
  AND rf.cliente_id IS NULL;

-- Verificación
SELECT 'planes_mantenimiento' AS tabla, COUNT(*) AS total, COUNT(cliente_id) AS con_cliente FROM planes_mantenimiento
UNION ALL
SELECT 'registros_falla', COUNT(*), COUNT(cliente_id) FROM registros_falla;
