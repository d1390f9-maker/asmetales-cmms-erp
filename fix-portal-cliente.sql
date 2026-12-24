-- Agregar cliente_id a tabla usuarios para vincular usuarios con clientes
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS cliente_id UUID REFERENCES clientes(id) ON DELETE SET NULL;

-- Verificación
SELECT column_name, data_type FROM information_schema.columns
WHERE table_name = 'usuarios' AND column_name = 'cliente_id';
