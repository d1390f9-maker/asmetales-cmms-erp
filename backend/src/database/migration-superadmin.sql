-- ============================================================
-- ASM·360° Suite — Cambio de Super Admin
-- Fecha: 2026-12-22
-- Contenido:
--   Actualizar admin@asm360.com.co → diego.gonzalez@asm360.com.co
--   Nuevo password: hash bcrypt
-- ============================================================

BEGIN;

-- Actualizar email y password del super admin existente
UPDATE usuarios
SET email = 'diego.gonzalez@asm360.com.co',
    password_hash = '$2b$10$r7/YTmk3itLGA4sTsvEXEe1Fkm4nSI8jYDGkH4bNRrgLnFDe7l1FK',
    nombre = 'Diego Gonzalez'
WHERE email = 'admin@asm360.com.co';

-- Verificar
SELECT id, nombre, email, es_super_admin, cargo
FROM usuarios
WHERE email = 'diego.gonzalez@asm360.com.co';

COMMIT;
