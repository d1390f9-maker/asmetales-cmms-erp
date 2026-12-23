#!/bin/bash
echo "=== Phase 3: Plan Maestro Backhus + Códigos + Planes PM + Usuario Gerente ==="
echo ""

# Step 0: CREATE TABLES if they don't exist (synchronize=false in production)
echo "Step 0: Creating tables if they don't exist..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
-- codigos_servicio
CREATE TABLE IF NOT EXISTS codigos_servicio (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
  codigo VARCHAR(20) NOT NULL,
  nombre VARCHAR(200) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  descripcion TEXT,
  aplica_cmms BOOLEAN DEFAULT true,
  aplica_erp BOOLEAN DEFAULT true,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- planes_mantenimiento
CREATE TABLE IF NOT EXISTS planes_mantenimiento (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
  activo_id UUID NOT NULL REFERENCES activos_cmms(id) ON DELETE CASCADE,
  nombre VARCHAR(300) NOT NULL,
  tipo VARCHAR(50) DEFAULT 'preventivo',
  frecuencia_valor INTEGER NOT NULL,
  frecuencia_unidad VARCHAR(20) DEFAULT 'dias',
  ultima_ejecucion DATE,
  proxima_ejecucion DATE,
  frecuencia_horas INTEGER,
  ultimo_horometro INTEGER,
  costo_estimado DECIMAL(15,2),
  procedimiento TEXT,
  actividades JSONB,
  estado VARCHAR(50) DEFAULT 'activo',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- roles (needed for user creation)
CREATE TABLE IF NOT EXISTS roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  color VARCHAR(20) DEFAULT '#3b82f6',
  permisos JSONB DEFAULT '[]'::jsonb,
  es_predefinido BOOLEAN DEFAULT false,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- proveedores
CREATE TABLE IF NOT EXISTS proveedores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
  nit VARCHAR(50),
  nombre VARCHAR(200) NOT NULL,
  contacto VARCHAR(200),
  email VARCHAR(200),
  telefono VARCHAR(50),
  direccion TEXT,
  ciudad VARCHAR(100),
  pais VARCHAR(100) DEFAULT 'Colombia',
  categorias TEXT,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
SQL
echo "✓ Tables verified/created"
echo ""

# Step 1: Ensure extra columns exist
echo "Step 1: Ensuring required columns exist..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS aplica_cmms BOOLEAN DEFAULT true;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS aplica_erp BOOLEAN DEFAULT true;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS activo BOOLEAN DEFAULT true;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS frecuencia_horas INTEGER;
ALTER TABLE codigos_servicio ADD COLUMN IF NOT EXISTS tiempo_estimado_horas DECIMAL(10,2);
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS actividades JSONB;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS procedimiento TEXT;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS frecuencia_horas INTEGER;
ALTER TABLE planes_mantenimiento ADD COLUMN IF NOT EXISTS ultimo_horometro INTEGER;
SQL
echo "✓ Columns verified"
echo ""

# Step 2: Run Plan Maestro v3 migration (22 models + CARRETES HD, 72 activos)
echo "Step 2: Loading Plan Maestro v3 data (22 models, 72 activos, ~466 plans)..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod < backend/src/database/appsheet-migration/phase3-plan-maestro-v3.sql
echo ""

# Step 3: Create read-only role and user for Héctor Fabio Muñoz
echo "Step 3: Creating Gerente (Solo Lectura) role and user..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
DO $$
DECLARE
  v_empresa_id UUID;
  v_rol_id UUID;
  v_user_id UUID;
BEGIN
  SELECT id INTO v_empresa_id FROM empresas LIMIT 1;

  -- Create read-only role (all modules: ver only)
  INSERT INTO roles (id, empresa_id, nombre, descripcion, color, permisos, es_predefinido, activo)
  VALUES (
    gen_random_uuid(), v_empresa_id,
    'Gerente (Solo Lectura)',
    'Acceso de visualización a todos los módulos del sistema',
    '#6366f1',
    '["dashboard:ver","activos:ver","ot:ver","planes-pm:ver","fallas:ver","codigos-servicio:ver","facturacion:ver","cotizaciones:ver","pos:ver","clientes:ver","ordenes-servicio:ver","productos:ver","inventario:ver","kardex:ver","compras:ver","nomina:ver","produccion:ver","contabilidad:ver","tesoreria:ver","cartera:ver","activos-fijos:ver","proyectos:ver"]'::jsonb,
    true, true
  )
  ON CONFLICT DO NOTHING
  RETURNING id INTO v_rol_id;

  -- If role already existed, get its id
  IF v_rol_id IS NULL THEN
    SELECT id INTO v_rol_id FROM roles WHERE empresa_id = v_empresa_id AND nombre = 'Gerente (Solo Lectura)' LIMIT 1;
  END IF;

  -- Create user (skip if email already exists)
  IF NOT EXISTS (SELECT 1 FROM usuarios WHERE email = 'hector.munoz@asm360.com.co') THEN
    INSERT INTO usuarios (id, empresa_id, rol_id, nombre, email, password_hash, cargo, activo, es_super_admin)
    VALUES (
      gen_random_uuid(), v_empresa_id, v_rol_id,
      'Héctor Fabio Muñoz',
      'hector.munoz@asm360.com.co',
      '$2b$10$9yQ8QBvNQZSPCFESdB2H4.EacQigL7Prw84wFDTfkaAU14MFrKpgG',
      'Gerente General',
      true, false
    )
    RETURNING id INTO v_user_id;
    RAISE NOTICE 'Usuario creado: Héctor Fabio Muñoz (id: %)', v_user_id;
  ELSE
    RAISE NOTICE 'Usuario hector.munoz@asm360.com.co ya existe';
  END IF;

  RAISE NOTICE 'Rol asignado: Gerente (Solo Lectura) (id: %)', v_rol_id;
END $$;
SQL
echo "✓ User and role created"
echo ""

# Step 4: Verify
echo "Step 4: Verification..."
docker compose -f docker-compose.prod.yml exec -T postgres psql -U asmetales -d asmetales_prod <<'SQL'
SELECT 'Códigos de Servicio' as tabla, COUNT(*) as total FROM codigos_servicio WHERE codigo LIKE 'PM-%' OR codigo LIKE 'HD-%';
SELECT 'Planes Mantenimiento' as tabla, COUNT(*) as total FROM planes_mantenimiento;
SELECT split_part(nombre, ' — ', 1) as tipo_plan, COUNT(*) as cantidad FROM planes_mantenimiento GROUP BY split_part(nombre, ' — ', 1) ORDER BY split_part(nombre, ' — ', 1);
SELECT '---' as "---";
SELECT 'Usuarios' as tabla, COUNT(*) as total FROM usuarios;
SELECT nombre, email, cargo, activo FROM usuarios ORDER BY nombre;
SELECT nombre as rol, descripcion FROM roles WHERE nombre LIKE '%Gerente%';
SQL

echo ""
echo "=== Phase 3 complete! ==="
echo "Now rebuild: docker compose -f docker-compose.prod.yml up -d --build backend frontend"
