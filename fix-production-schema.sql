-- =============================================================
-- ASM-360° Suite — Fix de esquema para producción
-- Ejecutar en la DB asmetales_prod
-- Fecha: 2026-12-24
-- =============================================================
-- Problema: synchronize está deshabilitado en producción,
-- las nuevas columnas y tablas no fueron creadas automáticamente.
-- =============================================================

BEGIN;

-- =============================================
-- 1. CLIENTES — agregar columna token_acceso
-- =============================================
ALTER TABLE clientes ADD COLUMN IF NOT EXISTS token_acceso VARCHAR(100);
-- Agregar constraint unique solo si no existe
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'UQ_clientes_token_acceso'
  ) THEN
    ALTER TABLE clientes ADD CONSTRAINT "UQ_clientes_token_acceso" UNIQUE (token_acceso);
  END IF;
END $$;

-- =============================================
-- 2. COTIZACIONES — agregar proveedor_id y tipo_documento
-- =============================================
ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS proveedor_id UUID;
ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS tipo_documento VARCHAR(20) DEFAULT 'venta';
-- Hacer cliente_id nullable (si era NOT NULL)
ALTER TABLE cotizaciones ALTER COLUMN cliente_id DROP NOT NULL;
-- FK a proveedores
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'FK_cotizaciones_proveedor'
  ) THEN
    ALTER TABLE cotizaciones ADD CONSTRAINT "FK_cotizaciones_proveedor"
      FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE CASCADE;
  END IF;
END $$;

-- =============================================
-- 3. REMISIONES — agregar proveedor_id y tipo_documento
-- =============================================
ALTER TABLE remisiones ADD COLUMN IF NOT EXISTS proveedor_id UUID;
ALTER TABLE remisiones ADD COLUMN IF NOT EXISTS tipo_documento VARCHAR(20) DEFAULT 'venta';
-- Hacer cliente_id nullable
ALTER TABLE remisiones ALTER COLUMN cliente_id DROP NOT NULL;
-- FK a proveedores
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'FK_remisiones_proveedor'
  ) THEN
    ALTER TABLE remisiones ADD CONSTRAINT "FK_remisiones_proveedor"
      FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE CASCADE;
  END IF;
END $$;

-- =============================================
-- 4. FACTURAS — agregar proveedor_id y tipo_documento
-- =============================================
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS proveedor_id UUID;
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS tipo_documento VARCHAR(20) DEFAULT 'venta';
-- Hacer cliente_id nullable
ALTER TABLE facturas ALTER COLUMN cliente_id DROP NOT NULL;
-- FK a proveedores
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'FK_facturas_proveedor'
  ) THEN
    ALTER TABLE facturas ADD CONSTRAINT "FK_facturas_proveedor"
      FOREIGN KEY (proveedor_id) REFERENCES proveedores(id) ON DELETE CASCADE;
  END IF;
END $$;

-- =============================================
-- 5. CODIGOS DE SERVICIO — crear tabla
-- =============================================
CREATE TABLE IF NOT EXISTS codigos_servicio (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  codigo VARCHAR(20) NOT NULL,
  nombre VARCHAR(200) NOT NULL,
  categoria VARCHAR(50) NOT NULL,
  descripcion TEXT,
  aplica_cmms BOOLEAN DEFAULT true,
  aplica_erp BOOLEAN DEFAULT true,
  activo BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FK_codigos_servicio_empresa" FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE
);

-- =============================================
-- 6. LECTURAS HOROMETRO — crear tabla
-- =============================================
CREATE TABLE IF NOT EXISTS lecturas_horometro (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  activo_id UUID NOT NULL,
  cliente_id UUID,
  horas_actuales DECIMAL(10,2) NOT NULL,
  horas_anteriores DECIMAL(10,2) DEFAULT 0,
  fecha_lectura TIMESTAMP NOT NULL,
  fecha_anterior TIMESTAMP,
  promedio_diario DECIMAL(6,2),
  observaciones TEXT,
  registrado_por VARCHAR(200),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FK_lecturas_horometro_empresa" FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  CONSTRAINT "FK_lecturas_horometro_activo" FOREIGN KEY (activo_id) REFERENCES activos_cmms(id) ON DELETE CASCADE,
  CONSTRAINT "FK_lecturas_horometro_cliente" FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL
);

-- =============================================
-- 7. INSPECCIONES 360 — crear tabla
-- =============================================
CREATE TABLE IF NOT EXISTS inspecciones_360 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  consecutivo VARCHAR(20) NOT NULL UNIQUE,
  activo_id UUID NOT NULL,
  cliente_id UUID,
  fecha_inspeccion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  horas_equipo DECIMAL(10,2) DEFAULT 0,
  inspector VARCHAR(200),
  estado VARCHAR(20) DEFAULT 'borrador',
  estado_general VARCHAR(50),
  observaciones_generales TEXT,
  calificacion_global DECIMAL(3,1),
  cotizacion_id UUID,
  ot_id UUID,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "FK_inspecciones_360_empresa" FOREIGN KEY (empresa_id) REFERENCES empresas(id) ON DELETE CASCADE,
  CONSTRAINT "FK_inspecciones_360_activo" FOREIGN KEY (activo_id) REFERENCES activos_cmms(id) ON DELETE CASCADE,
  CONSTRAINT "FK_inspecciones_360_cliente" FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE SET NULL
);

-- =============================================
-- 8. DETALLE INSPECCIONES 360 — crear tabla
-- =============================================
CREATE TABLE IF NOT EXISTS detalle_inspecciones_360 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL,
  inspeccion_id UUID NOT NULL,
  categoria VARCHAR(100) NOT NULL,
  punto_inspeccion VARCHAR(300) NOT NULL,
  estado VARCHAR(20) DEFAULT 'na',
  observacion TEXT,
  foto_url TEXT,
  requiere_accion BOOLEAN DEFAULT false,
  accion_recomendada TEXT,
  orden INTEGER DEFAULT 0,
  CONSTRAINT "FK_detalle_inspecciones_360_inspeccion" FOREIGN KEY (inspeccion_id) REFERENCES inspecciones_360(id) ON DELETE CASCADE
);

-- =============================================
-- 9. Marcar documentos existentes como tipo 'venta'
-- =============================================
UPDATE cotizaciones SET tipo_documento = 'venta' WHERE tipo_documento IS NULL;
UPDATE remisiones SET tipo_documento = 'venta' WHERE tipo_documento IS NULL;
UPDATE facturas SET tipo_documento = 'venta' WHERE tipo_documento IS NULL;

COMMIT;

-- Verificación
SELECT 'clientes.token_acceso' AS check, COUNT(*) FROM information_schema.columns WHERE table_name='clientes' AND column_name='token_acceso';
SELECT 'cotizaciones.proveedor_id' AS check, COUNT(*) FROM information_schema.columns WHERE table_name='cotizaciones' AND column_name='proveedor_id';
SELECT 'remisiones.tipo_documento' AS check, COUNT(*) FROM information_schema.columns WHERE table_name='remisiones' AND column_name='tipo_documento';
SELECT 'facturas.tipo_documento' AS check, COUNT(*) FROM information_schema.columns WHERE table_name='facturas' AND column_name='tipo_documento';
SELECT 'codigos_servicio' AS check, COUNT(*) FROM information_schema.tables WHERE table_name='codigos_servicio';
SELECT 'lecturas_horometro' AS check, COUNT(*) FROM information_schema.tables WHERE table_name='lecturas_horometro';
SELECT 'inspecciones_360' AS check, COUNT(*) FROM information_schema.tables WHERE table_name='inspecciones_360';
SELECT 'detalle_inspecciones_360' AS check, COUNT(*) FROM information_schema.tables WHERE table_name='detalle_inspecciones_360';
