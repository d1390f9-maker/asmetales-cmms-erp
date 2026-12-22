-- ============================================================
-- ASM·360° Suite — Inicializar inventario para productos migrados
-- Crea un registro de inventario en bodega 'Principal' para
-- cada producto que no tenga uno, con cantidad 0.
-- ============================================================

BEGIN;

DO $$
DECLARE
  v_empresa_id UUID;
  v_count INTEGER;
BEGIN
  SELECT id INTO v_empresa_id FROM empresas WHERE razon_social ILIKE '%asmetales%' LIMIT 1;
  IF v_empresa_id IS NULL THEN
    RAISE EXCEPTION 'Empresa Asmetales not found';
  END IF;

  -- Insertar registro de inventario solo para productos que no tienen uno
  INSERT INTO inventario (id, empresa_id, producto_id, bodega, cantidad, stock_minimo, stock_maximo, ubicacion)
  SELECT gen_random_uuid(), v_empresa_id, p.id, 'Principal', 0, 0, 0, NULL
  FROM productos p
  WHERE p.empresa_id = v_empresa_id
    AND NOT EXISTS (
      SELECT 1 FROM inventario i
      WHERE i.producto_id = p.id
        AND i.empresa_id = v_empresa_id
    );

  GET DIAGNOSTICS v_count = ROW_COUNT;
  RAISE NOTICE 'Inserted % inventory records for products', v_count;
END
$$;

COMMIT;

-- Verificación
SELECT
  'inventario' AS tabla,
  COUNT(*) AS total
FROM inventario
UNION ALL
SELECT
  'productos' AS tabla,
  COUNT(*) AS total
FROM productos;
