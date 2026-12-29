-- ============================================
-- Apeiron Suite — Migración SaaS: Licencias & Audit Log
-- Ejecutar en producción antes del deploy
-- ============================================

-- 1. Tabla de planes
CREATE TABLE IF NOT EXISTS planes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nombre VARCHAR(100) NOT NULL,
  clave VARCHAR(50) UNIQUE NOT NULL,
  descripcion TEXT,
  precio_licencia DECIMAL(15,2) DEFAULT 0,
  precio_implementacion DECIMAL(15,2) DEFAULT 0,
  precio_suscripcion_mensual DECIMAL(15,2) DEFAULT 0,
  modulos_incluidos JSONB DEFAULT '[]',
  max_usuarios INT DEFAULT -1,
  max_activos INT DEFAULT -1,
  activo BOOLEAN DEFAULT TRUE,
  orden INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 2. Tabla de suscripciones
CREATE TABLE IF NOT EXISTS suscripciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID NOT NULL REFERENCES empresas(id),
  plan_id UUID NOT NULL REFERENCES planes(id),
  estado VARCHAR(20) DEFAULT 'activa',
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE,
  fecha_proximo_pago DATE,
  monto_mensual DECIMAL(15,2) DEFAULT 0,
  modulos_adicionales JSONB DEFAULT '[]',
  metadata JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 3. Catálogo de módulos
CREATE TABLE IF NOT EXISTS modulos_catalogo (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clave VARCHAR(50) UNIQUE NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion TEXT,
  categoria VARCHAR(20) DEFAULT 'cmms',
  icono VARCHAR(50),
  ruta_frontend VARCHAR(200),
  activo BOOLEAN DEFAULT TRUE,
  orden INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Audit log
CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  empresa_id UUID,
  usuario_id UUID,
  accion VARCHAR(50) NOT NULL,
  entidad VARCHAR(100) NOT NULL,
  entidad_id UUID,
  datos_anteriores JSONB,
  datos_nuevos JSONB,
  ip VARCHAR(50),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_log_empresa ON audit_log(empresa_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_log_entidad ON audit_log(entidad, entidad_id);
CREATE INDEX IF NOT EXISTS idx_suscripciones_empresa ON suscripciones(empresa_id);

-- 5. Campos de licencia en empresas
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS estado_licencia VARCHAR(20) DEFAULT 'trial';
ALTER TABLE empresas ADD COLUMN IF NOT EXISTS licencia_vence DATE;

-- 6. Seed: Módulos del catálogo
INSERT INTO modulos_catalogo (clave, nombre, categoria, ruta_frontend, orden) VALUES
  ('dashboard', 'Dashboard', 'cmms', '/dashboard', 1),
  ('activos', 'Activos', 'cmms', '/activos', 2),
  ('ordenes-trabajo', 'Órdenes de Trabajo', 'cmms', '/ordenes-trabajo', 3),
  ('planes-pm', 'Planes PM', 'cmms', '/planes-pm', 4),
  ('clientes', 'Clientes', 'cmms', '/clientes', 5),
  ('inventario', 'Inventario', 'cmms', '/inventario', 6),
  ('cotizaciones', 'Cotizaciones', 'cmms', '/cotizaciones', 7),
  ('horometro', 'Horómetro', 'cmms', '/horometro', 8),
  ('inspecciones', 'Inspecciones 360°', 'cmms', '/inspecciones', 9),
  ('matriz-pm', 'Matriz Programación PM', 'cmms', '/matriz-pm', 10),
  ('aprendizaje', 'Aprendizaje Técnico', 'cmms', '/aprendizaje', 11),
  ('notificaciones', 'Notificaciones/Alertas', 'cmms', '/notificaciones', 12),
  ('contabilidad', 'Contabilidad', 'erp', '/contabilidad', 13),
  ('facturacion', 'Facturación Electrónica', 'erp', '/facturacion', 14),
  ('cartera', 'Cartera', 'erp', '/cartera', 15),
  ('compras', 'Compras', 'erp', '/compras', 16),
  ('tesoreria', 'Tesorería', 'erp', '/tesoreria', 17),
  ('inventario-kardex', 'Kardex', 'erp', '/kardex', 18),
  ('nomina', 'Nómina', 'erp', '/nomina', 19),
  ('activos-fijos', 'Activos Fijos NIIF', 'erp', '/activos-fijos', 20),
  ('produccion', 'Producción/BOM', 'erp', '/produccion', 21),
  ('pos', 'Punto de Venta', 'erp', '/pos', 22),
  ('ordenes-servicio', 'Órdenes de Servicio', 'erp', '/ordenes-servicio', 23),
  ('proyectos', 'Proyectos', 'erp', '/proyectos', 24),
  ('remisiones', 'Remisiones', 'erp', '/remisiones', 25),
  ('registro-horas', 'Registro de Horas', 'erp', '/registro-horas', 26),
  ('codigos-servicio', 'Códigos de Servicio', 'erp', '/codigos-servicio', 27),
  ('oc-clientes', 'OC Clientes', 'erp', '/oc-clientes', 28),
  ('portal-cliente', 'Portal Cliente', 'admin', '/portal-cliente', 29),
  ('usuarios', 'Usuarios', 'admin', '/admin/usuarios', 30),
  ('roles', 'Roles y Permisos', 'admin', '/admin/roles', 31),
  ('config-dian', 'Configuración DIAN', 'admin', '/admin/configuracion-dian', 32),
  ('backups', 'Backups', 'admin', '/admin/backups', 33),
  ('import-export', 'Import/Export', 'admin', '/admin/import-export', 34),
  ('audit-log', 'Auditoría', 'admin', '/admin/audit-log', 35),
  ('licencias', 'Licencias', 'admin', '/admin/licencias', 36)
ON CONFLICT (clave) DO NOTHING;

-- 7. Seed: Planes comerciales
INSERT INTO planes (nombre, clave, descripcion, precio_licencia, precio_implementacion, precio_suscripcion_mensual, modulos_incluidos, max_usuarios, max_activos, orden) VALUES
  ('CMMS Starter', 'cmms-starter', 'Gestión de mantenimiento esencial',
   25000000, 15000000, 800000,
   '["dashboard","activos","ordenes-trabajo","planes-pm","clientes","inventario","cotizaciones","horometro","inspecciones","matriz-pm","aprendizaje","notificaciones"]',
   -1, 100, 1),
  ('ERP Core', 'erp-core', 'CMMS + módulos financieros y comerciales',
   60000000, 35000000, 1800000,
   '["dashboard","activos","ordenes-trabajo","planes-pm","clientes","inventario","cotizaciones","horometro","inspecciones","matriz-pm","aprendizaje","notificaciones","contabilidad","facturacion","cartera","compras","tesoreria","inventario-kardex"]',
   -1, 500, 2),
  ('Industrial Pro', 'industrial-pro', 'Suite completa CMMS+ERP para operaciones industriales',
   120000000, 70000000, 3500000,
   '["dashboard","activos","ordenes-trabajo","planes-pm","clientes","inventario","cotizaciones","horometro","inspecciones","matriz-pm","aprendizaje","notificaciones","contabilidad","facturacion","cartera","compras","tesoreria","inventario-kardex","nomina","activos-fijos","produccion","pos","ordenes-servicio","proyectos","remisiones","registro-horas","codigos-servicio","oc-clientes","portal-cliente","usuarios","roles","config-dian","backups","import-export"]',
   -1, -1, 3),
  ('Enterprise + IA', 'enterprise-ia', 'Industrial Pro + módulos de IA predictiva y analítica avanzada',
   200000000, 100000000, 5500000,
   '["dashboard","activos","ordenes-trabajo","planes-pm","clientes","inventario","cotizaciones","horometro","inspecciones","matriz-pm","aprendizaje","notificaciones","contabilidad","facturacion","cartera","compras","tesoreria","inventario-kardex","nomina","activos-fijos","produccion","pos","ordenes-servicio","proyectos","remisiones","registro-horas","codigos-servicio","oc-clientes","portal-cliente","usuarios","roles","config-dian","backups","import-export"]',
   -1, -1, 4)
ON CONFLICT (clave) DO NOTHING;

-- 8. Asignar Asmetales al plan Industrial Pro (Tenant #001)
DO $$
DECLARE
  v_empresa_id UUID;
  v_plan_id UUID;
BEGIN
  SELECT id INTO v_empresa_id FROM empresas LIMIT 1;
  SELECT id INTO v_plan_id FROM planes WHERE clave = 'industrial-pro';
  IF v_empresa_id IS NOT NULL AND v_plan_id IS NOT NULL THEN
    INSERT INTO suscripciones (empresa_id, plan_id, estado, fecha_inicio, monto_mensual)
    VALUES (v_empresa_id, v_plan_id, 'activa', CURRENT_DATE, 3500000)
    ON CONFLICT DO NOTHING;
    UPDATE empresas SET estado_licencia = 'activa', licencia_vence = CURRENT_DATE + INTERVAL '1 year'
    WHERE id = v_empresa_id;
  END IF;
END $$;

SELECT 'Migración SaaS completada' AS resultado;
