-- Migration: Enterprise Features (Apeiron Suite)
-- Tables: attachments, comments, activity_timeline, saved_filters, widget_configs,
--         scheduled_reports, usage_records, data_retention_policies, ip_whitelist,
--         bulk_operations, tags, entity_tags, sla_definitions, sla_incidents,
--         form_definitions, form_submissions, workflows, workflow_logs,
--         threshold_alerts, threshold_alert_history

BEGIN;

-- 1. Attachments
CREATE TABLE IF NOT EXISTS attachments (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  nombre_original VARCHAR(255),
  nombre_archivo VARCHAR(255),
  mime_type VARCHAR(100),
  tamano INTEGER DEFAULT 0,
  ruta VARCHAR(500),
  subido_por VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 2. Comments
CREATE TABLE IF NOT EXISTS comments (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  contenido TEXT,
  autor VARCHAR(100),
  autor_id INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 3. Activity Timeline
CREATE TABLE IF NOT EXISTS activity_timeline (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  accion VARCHAR(30),
  descripcion TEXT,
  cambios JSONB,
  usuario VARCHAR(100),
  usuario_id INTEGER,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 4. Saved Filters
CREATE TABLE IF NOT EXISTS saved_filters (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  usuario_id INTEGER,
  modulo VARCHAR(50),
  nombre VARCHAR(100),
  filtros JSONB,
  es_default BOOLEAN DEFAULT FALSE,
  compartido BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 5. Widget Configs
CREATE TABLE IF NOT EXISTS widget_configs (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  usuario_id INTEGER,
  layout JSONB,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 6. Scheduled Reports
CREATE TABLE IF NOT EXISTS scheduled_reports (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  usuario_id INTEGER,
  nombre VARCHAR(100),
  modulo VARCHAR(50),
  formato VARCHAR(20) DEFAULT 'csv',
  filtros JSONB,
  frecuencia VARCHAR(20) DEFAULT 'semanal',
  email_destino VARCHAR(255),
  activo BOOLEAN DEFAULT TRUE,
  ultima_ejecucion TIMESTAMP,
  proxima_ejecucion TIMESTAMP,
  ejecuciones_totales INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 7. Usage Records (Metering)
CREATE TABLE IF NOT EXISTS usage_records (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  metrica VARCHAR(50),
  valor DECIMAL(15,2) DEFAULT 0,
  unidad VARCHAR(20),
  periodo VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 8. Data Retention Policies
CREATE TABLE IF NOT EXISTS data_retention_policies (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50),
  dias_retencion INTEGER DEFAULT 365,
  auto_eliminar BOOLEAN DEFAULT FALSE,
  archivar_antes BOOLEAN DEFAULT FALSE,
  activa BOOLEAN DEFAULT TRUE,
  ultima_limpieza TIMESTAMP,
  registros_eliminados INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 9. IP Whitelist
CREATE TABLE IF NOT EXISTS ip_whitelist (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  ip_address VARCHAR(45),
  descripcion VARCHAR(100),
  activa BOOLEAN DEFAULT TRUE,
  creado_por VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 10. Bulk Operations
CREATE TABLE IF NOT EXISTS bulk_operations (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  entidad VARCHAR(50),
  accion VARCHAR(30),
  ids JSONB,
  parametros JSONB,
  total INTEGER DEFAULT 0,
  exitosos INTEGER DEFAULT 0,
  fallidos INTEGER DEFAULT 0,
  estado VARCHAR(20) DEFAULT 'completado',
  ejecutado_por VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 11. Tags
CREATE TABLE IF NOT EXISTS tags (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(50),
  color VARCHAR(7) DEFAULT '#6366f1',
  created_at TIMESTAMP DEFAULT NOW()
);

-- 12. Entity Tags
CREATE TABLE IF NOT EXISTS entity_tags (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  tag_id INTEGER REFERENCES tags(id),
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER
);

-- 13. SLA Definitions
CREATE TABLE IF NOT EXISTS sla_definitions (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100),
  tipo_servicio VARCHAR(50),
  cliente_id INTEGER,
  tiempo_respuesta_horas INTEGER,
  tiempo_resolucion_horas INTEGER,
  estado VARCHAR(20) DEFAULT 'activo',
  objetivo_cumplimiento DECIMAL(5,2) DEFAULT 95,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 14. SLA Incidents
CREATE TABLE IF NOT EXISTS sla_incidents (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  sla_id INTEGER REFERENCES sla_definitions(id),
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  inicio TIMESTAMP,
  primera_respuesta TIMESTAMP,
  resolucion TIMESTAMP,
  respuesta_en_sla BOOLEAN DEFAULT FALSE,
  resolucion_en_sla BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 15. Form Definitions
CREATE TABLE IF NOT EXISTS form_definitions (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100),
  descripcion VARCHAR(255),
  modulo VARCHAR(50),
  campos JSONB,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 16. Form Submissions
CREATE TABLE IF NOT EXISTS form_submissions (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  form_id INTEGER REFERENCES form_definitions(id),
  datos JSONB,
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  enviado_por VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);

-- 17. Workflows
CREATE TABLE IF NOT EXISTS workflows (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100),
  descripcion VARCHAR(255),
  trigger_entidad VARCHAR(50),
  trigger_evento VARCHAR(30),
  condiciones JSONB,
  acciones JSONB,
  activo BOOLEAN DEFAULT TRUE,
  ejecuciones INTEGER DEFAULT 0,
  ultima_ejecucion TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 18. Workflow Logs
CREATE TABLE IF NOT EXISTS workflow_logs (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  workflow_id INTEGER REFERENCES workflows(id),
  entidad_tipo VARCHAR(50),
  entidad_id INTEGER,
  resultado VARCHAR(20),
  detalle TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- 19. Threshold Alerts
CREATE TABLE IF NOT EXISTS threshold_alerts (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100),
  metrica VARCHAR(50),
  operador VARCHAR(20),
  valor_umbral DECIMAL(15,2),
  severidad VARCHAR(20) DEFAULT 'media',
  notificar_a TEXT,
  activa BOOLEAN DEFAULT TRUE,
  veces_disparada INTEGER DEFAULT 0,
  ultima_vez TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- 20. Threshold Alert History
CREATE TABLE IF NOT EXISTS threshold_alert_history (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  alert_id INTEGER REFERENCES threshold_alerts(id),
  valor_actual DECIMAL(15,2),
  valor_umbral DECIMAL(15,2),
  detalle TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_attachments_empresa ON attachments(empresa_id);
CREATE INDEX IF NOT EXISTS idx_attachments_entity ON attachments(entidad_tipo, entidad_id);
CREATE INDEX IF NOT EXISTS idx_comments_empresa ON comments(empresa_id);
CREATE INDEX IF NOT EXISTS idx_comments_entity ON comments(entidad_tipo, entidad_id);
CREATE INDEX IF NOT EXISTS idx_timeline_empresa ON activity_timeline(empresa_id);
CREATE INDEX IF NOT EXISTS idx_timeline_entity ON activity_timeline(entidad_tipo, entidad_id);
CREATE INDEX IF NOT EXISTS idx_saved_filters_empresa ON saved_filters(empresa_id);
CREATE INDEX IF NOT EXISTS idx_scheduled_reports_empresa ON scheduled_reports(empresa_id);
CREATE INDEX IF NOT EXISTS idx_usage_records_empresa ON usage_records(empresa_id);
CREATE INDEX IF NOT EXISTS idx_retention_empresa ON data_retention_policies(empresa_id);
CREATE INDEX IF NOT EXISTS idx_ip_whitelist_empresa ON ip_whitelist(empresa_id);
CREATE INDEX IF NOT EXISTS idx_bulk_ops_empresa ON bulk_operations(empresa_id);
CREATE INDEX IF NOT EXISTS idx_tags_empresa ON tags(empresa_id);
CREATE INDEX IF NOT EXISTS idx_entity_tags_empresa ON entity_tags(empresa_id);
CREATE INDEX IF NOT EXISTS idx_entity_tags_entity ON entity_tags(entidad_tipo, entidad_id);
CREATE INDEX IF NOT EXISTS idx_sla_defs_empresa ON sla_definitions(empresa_id);
CREATE INDEX IF NOT EXISTS idx_sla_incidents_empresa ON sla_incidents(empresa_id);
CREATE INDEX IF NOT EXISTS idx_form_defs_empresa ON form_definitions(empresa_id);
CREATE INDEX IF NOT EXISTS idx_form_subs_empresa ON form_submissions(empresa_id);
CREATE INDEX IF NOT EXISTS idx_workflows_empresa ON workflows(empresa_id);
CREATE INDEX IF NOT EXISTS idx_workflow_logs_empresa ON workflow_logs(empresa_id);
CREATE INDEX IF NOT EXISTS idx_threshold_alerts_empresa ON threshold_alerts(empresa_id);
CREATE INDEX IF NOT EXISTS idx_threshold_history_empresa ON threshold_alert_history(empresa_id);

COMMIT;

SELECT 'Migración Enterprise Features completada - 20 tablas + 23 índices' AS resultado;
