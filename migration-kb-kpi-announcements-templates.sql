BEGIN;

-- Knowledge Base Categories
CREATE TABLE IF NOT EXISTS kb_categories (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  color VARCHAR(7) DEFAULT '#6366f1',
  orden INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kb_categories_empresa ON kb_categories(empresa_id);

-- Knowledge Base Articles
CREATE TABLE IF NOT EXISTS kb_articles (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  contenido TEXT NOT NULL,
  categoria_id INT,
  estado VARCHAR(20) DEFAULT 'borrador',
  autor VARCHAR(255),
  vistas INT DEFAULT 0,
  tags TEXT,
  es_publico BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kb_articles_empresa ON kb_articles(empresa_id);
CREATE INDEX IF NOT EXISTS idx_kb_articles_categoria ON kb_articles(categoria_id);
CREATE INDEX IF NOT EXISTS idx_kb_articles_estado ON kb_articles(estado);

-- KPI Definitions
CREATE TABLE IF NOT EXISTS kpi_definitions (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  modulo VARCHAR(50) NOT NULL,
  metrica VARCHAR(50) NOT NULL,
  agregacion VARCHAR(20) NOT NULL,
  meta DECIMAL(15,2),
  color VARCHAR(10) DEFAULT '#3b82f6',
  unidad VARCHAR(20) DEFAULT 'unidad',
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kpi_definitions_empresa ON kpi_definitions(empresa_id);

-- KPI Snapshots
CREATE TABLE IF NOT EXISTS kpi_snapshots (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  kpi_id INT NOT NULL,
  valor DECIMAL(15,2) NOT NULL,
  periodo VARCHAR(20) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_kpi_snapshots_kpi ON kpi_snapshots(kpi_id);
CREATE INDEX IF NOT EXISTS idx_kpi_snapshots_empresa ON kpi_snapshots(empresa_id);

-- Announcements
CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY,
  empresa_id UUID,
  titulo VARCHAR(200) NOT NULL,
  contenido TEXT NOT NULL,
  tipo VARCHAR(20) DEFAULT 'info',
  estado VARCHAR(20) DEFAULT 'activo',
  es_global BOOLEAN DEFAULT FALSE,
  expira TIMESTAMPTZ,
  autor VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_announcements_empresa ON announcements(empresa_id);
CREATE INDEX IF NOT EXISTS idx_announcements_estado ON announcements(estado);

-- Document Templates
CREATE TABLE IF NOT EXISTS doc_templates (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  tipo VARCHAR(50) NOT NULL,
  modulo VARCHAR(50) NOT NULL,
  contenido_html TEXT NOT NULL,
  variables JSONB,
  activo BOOLEAN DEFAULT TRUE,
  es_default BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_doc_templates_empresa ON doc_templates(empresa_id);
CREATE INDEX IF NOT EXISTS idx_doc_templates_modulo ON doc_templates(modulo);

COMMIT;
