-- Migration: Multi-currency support in transactional tables
-- Run on production: psql -U asmetales_user -d asmetales_prod -f migration-multimoneda.sql

BEGIN;

-- Facturas
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS moneda_codigo VARCHAR(5) DEFAULT 'COP';
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS tasa_cambio DECIMAL(12,6) DEFAULT 1;
ALTER TABLE facturas ADD COLUMN IF NOT EXISTS total_moneda_reporte DECIMAL(18,2);

-- Cotizaciones
ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS moneda_codigo VARCHAR(5) DEFAULT 'COP';
ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS tasa_cambio DECIMAL(12,6) DEFAULT 1;
ALTER TABLE cotizaciones ADD COLUMN IF NOT EXISTS total_moneda_reporte DECIMAL(15,2);

-- Órdenes de compra
ALTER TABLE ordenes_compra ADD COLUMN IF NOT EXISTS moneda_codigo VARCHAR(5) DEFAULT 'COP';
ALTER TABLE ordenes_compra ADD COLUMN IF NOT EXISTS tasa_cambio DECIMAL(12,6) DEFAULT 1;
ALTER TABLE ordenes_compra ADD COLUMN IF NOT EXISTS total_moneda_reporte DECIMAL(18,2);

COMMIT;

SELECT 'Multi-currency migration completed' AS status;
