BEGIN;

-- Calendar Events
CREATE TABLE IF NOT EXISTS calendar_events (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  descripcion VARCHAR(500),
  tipo VARCHAR(50) NOT NULL,
  inicio TIMESTAMPTZ NOT NULL,
  fin TIMESTAMPTZ NOT NULL,
  todo_el_dia BOOLEAN DEFAULT FALSE,
  entidad_tipo VARCHAR(50),
  entidad_id INT,
  responsable_id INT,
  color VARCHAR(10) DEFAULT '#3b82f6',
  recurrencia VARCHAR(50),
  completado BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_calendar_events_empresa ON calendar_events(empresa_id);
CREATE INDEX IF NOT EXISTS idx_calendar_events_inicio ON calendar_events(inicio);

-- Cost Centers
CREATE TABLE IF NOT EXISTS cost_centers (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  codigo VARCHAR(20) NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  padre_id INT,
  responsable_id INT,
  presupuesto DECIMAL(15,2) DEFAULT 0,
  ejecutado DECIMAL(15,2) DEFAULT 0,
  activo BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cost_centers_empresa ON cost_centers(empresa_id);

-- Cost Allocations
CREATE TABLE IF NOT EXISTS cost_allocations (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  centro_costo_id INT NOT NULL,
  entidad_tipo VARCHAR(50) NOT NULL,
  entidad_id INT NOT NULL,
  monto DECIMAL(15,2) NOT NULL,
  concepto VARCHAR(255),
  fecha DATE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_cost_allocations_centro ON cost_allocations(centro_costo_id);
CREATE INDEX IF NOT EXISTS idx_cost_allocations_empresa ON cost_allocations(empresa_id);

-- Custom Dashboards
CREATE TABLE IF NOT EXISTS custom_dashboards (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  usuario_id INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  descripcion VARCHAR(255),
  es_compartido BOOLEAN DEFAULT FALSE,
  es_default BOOLEAN DEFAULT FALSE,
  layout JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_custom_dashboards_empresa ON custom_dashboards(empresa_id);
CREATE INDEX IF NOT EXISTS idx_custom_dashboards_usuario ON custom_dashboards(usuario_id);

-- Approval Chains
CREATE TABLE IF NOT EXISTS approval_chains (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  modulo VARCHAR(50) NOT NULL,
  activo BOOLEAN DEFAULT TRUE,
  pasos JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_approval_chains_empresa ON approval_chains(empresa_id);

-- Approval Requests
CREATE TABLE IF NOT EXISTS approval_requests (
  id SERIAL PRIMARY KEY,
  empresa_id UUID NOT NULL,
  chain_id INT NOT NULL,
  entidad_tipo VARCHAR(50) NOT NULL,
  entidad_id INT NOT NULL,
  solicitante_id INT NOT NULL,
  monto DECIMAL(15,2),
  paso_actual INT DEFAULT 1,
  estado VARCHAR(20) DEFAULT 'pendiente',
  historial JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_approval_requests_empresa ON approval_requests(empresa_id);
CREATE INDEX IF NOT EXISTS idx_approval_requests_estado ON approval_requests(estado);

COMMIT;
