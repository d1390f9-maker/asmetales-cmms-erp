-- Fix: Add missing columns that TypeORM entity defines but production DB lacks
-- These columns were added to the entity after synchronize was disabled in production

ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS subtipo VARCHAR(50);
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS codigo_servicio_id UUID;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS solicitante VARCHAR(200);
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS tecnico_responsable VARCHAR(200);
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS fecha_programada TIMESTAMP;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS costo_mano_obra DECIMAL(15,2) DEFAULT 0;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS costo_repuestos DECIMAL(15,2) DEFAULT 0;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS costo_externo DECIMAL(15,2) DEFAULT 0;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS horometro_apertura INTEGER;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS observaciones TEXT;
ALTER TABLE ordenes_trabajo ADD COLUMN IF NOT EXISTS fotos JSONB;

-- Also fix productos table missing column from Phase 1
ALTER TABLE productos ADD COLUMN IF NOT EXISTS observaciones TEXT;
