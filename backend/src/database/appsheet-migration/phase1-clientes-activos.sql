-- ASM·360° Phase 1 Migration: Clientes + Activos from AppSheet
-- Generated: 2026-12-23T02:39:04.574Z
-- Run with: psql -U asmetales -d asmetales_dev -f phase1.sql

BEGIN;

-- Step 1: Store empresa_id
DO $$
DECLARE
  eid UUID;
BEGIN
  SELECT id INTO eid FROM empresas LIMIT 1;
  IF eid IS NULL THEN
    RAISE EXCEPTION 'No empresa found';
  END IF;

  -- Step 2: Clear seed data
  DELETE FROM activos_cmms WHERE empresa_id = eid;
  DELETE FROM clientes WHERE empresa_id = eid;

  -- Step 3: Insert 109 real clients
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGRÍCOLA CHISPITA', NULL, NULL, NULL, '100% ANTICIPADO', 'CHISPITA', 'PANAMÁ', 'COCLE', 'EL HATO DE SAN JUAN DE DIOS', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGROFORESTAL UUMBAL CHIAPAS', '00AUC11107015D0', 'Carretera villahermosa escarcega, 29960 Palenque, Chis. México', '(+52) 993 319 1380', '30% ANTICIPADO - 70% EX-WORKS', 'UUMBAL', 'MEXICO', 'CHIAPAS', 'PALENQUE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGROPARTS.', '900.497.470-6', 'Av. 3 Nte. # 40- 209, Cali, Valle del Cauca', '(+57) 602 654 08 45', '100% ANTICIPADO', 'AGROPARTS', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ALDEAVERDE', NULL, 'Bejuco #4, Col. El Carrizal, Querétaro, QRO 76030', '+(52) 442 1612737', '50% ANTICIPADO - 50% EX-WORKS', 'ALDEAVERDE', 'MEXICO', 'QUERETARO', 'SANTIAGO DE QUERETARO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ASMETALES', '805.029.638-5', 'Calle 36a # 4 - 33', '(+57) 602 3451344', '100% ANTICIPADO', 'ASMETALES', 'COLOMBIA', 'VALLE', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AV COMPOSTING', NULL, NULL, NULL, '100% ANTICIPADO', 'AV COMPOSTING', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BERGMANN', NULL, NULL, NULL, '50% ANTICIPADO - 50% EX-WORKS', 'BERGMANN', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOAGRÍCOLA DEL LLANO S.A. E.S.P.', '822.000.268', 'Relleno Sanitario Kirpas', NULL, '30 DÍAS', 'BIOAGRICOLA', 'COLOMBIA', 'META', 'VILLAVICENCIO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIO-FEED LIMITADA.', NULL, 'Concilio Vaticano II #6080, Vitacura, Santiago - Chile', '(+56) 9 9829 1791', '50% ANTICIPADO - 50% EX-WORKS', 'BIO-FEED', 'CHILE', 'REGION METROPOLITANA', 'SANTIAGO DE CHILE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'CARBONES DEL CERREJON LIMITED.', '860.069.804', 'Calle 100 # 21-64 - Bogotá', '(+57) 601 595 55 55', '30 DÍAS', 'CERREJON', 'COLOMBIA', 'CUNDINAMARCA', 'BOGOTA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'COLREMAQ SUGAR CANE SAS.', NULL, NULL, NULL, '100% ANTICIPADO', 'COLREMAQ', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'COLSUGAR', '900.255.214', 'Km. 6 Vía Cencar - Aeropuerto Palmira', '(+57) 602 6694689', '100% ANTICIPADO', 'COLSUGAR', 'COLOMBIA', 'VALLE', 'PALMIRA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'CONIX', NULL, NULL, NULL, '100% ANTICIPADO', 'CONIX', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EGGERSMANN SERVICE GMBH', NULL, NULL, NULL, '30 DAYS', 'EGGERSMANN SERVICE', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ENTREPALMAS', '800.174.659', 'Manzana E, casa 12, Barrio Canaima - Vía Pedro Daza - San Martin - Meta', NULL, '30% ANTICIPADO - 70% EX-WORKS', 'ENTREPALMAS', 'COLOMBIA', 'META', 'SAN MARTIN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'GALAGRO', NULL, 'Cr42 84-05 Itagüí, Medellín', '(+57) 604 362 08 88', '100% ANTICIPADO', 'GALAGRO', 'COLOMBIA', 'ANTIOQUIA', 'LA VIRGINIA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'GRANJA INTEGRAL', NULL, NULL, NULL, '100% ANTICIPADO', 'GRANJA INTEGRAL', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'HYDROCARE', NULL, 'Cra. 36 # 7 -52', '3336025074', '50% ANTICIPADO - 50% EX-WORKS', 'HYDROCARE', 'COLOMBIA', 'VALLE', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'IMECOL SAS', NULL, NULL, NULL, '100% ANTICIPADO', 'IMECOL', 'COLOMBIA', 'VALLE', 'PALMIRA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'IMPORTAREX', NULL, 'Carrera 6 # 24 - 46, Cali - Valle', '(+57) 6022 6618787', '100% ANTICIPADO', 'IMPORTAREX', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INCUBADORA SANTANDER S.A', '890.200.474-5', 'Km. 4 Vía Villarica Caloto, Colombia', '(+57) 602 485 63 40', '30 DÍAS', 'INCUBADORA', 'COLOMBIA', 'CAUCA', 'LA ARROBLEDA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INDUSTRIAS DEL PATIO', NULL, NULL, NULL, '100% ANTICIPADO', 'INDUSTRIAS DEL PATIO', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO DEL CAUCA SAS.', '891.300.237-9', 'Cra9 # 28 – 103', '(+57) 602 418 30 00', '30 DÍAS', 'INCAUCA', 'COLOMBIA', 'CAUCA', 'ORTIGAL', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO MANUELITA', '891.300.241-9', 'Km 7 Vía Palmira - Cerrito', '(+57) 602 687 89 00', '30 DÍAS', 'MANUELITA', 'COLOMBIA', 'VALLE', 'ROZO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO MAYAGÜEZ S.A', '890.302.594-9', 'KM 2 Vía Florida Candelaria - Valle', '(+57) 602 260 81 00', '30 DÍAS', 'MAYAGÜEZ', 'COLOMBIA', 'VALLE', 'CANDELARIA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO PROVIDENCIA S.A', '891.300.238-6', 'Carretera Central El Cerrito - Palmira', '(+57) 602 438 49 50', '30 DÍAS', 'PROVIDENCIA', 'COLOMBIA', 'VALLE', 'CERRITO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO RISARALDA S.A', '891.401.705-8', 'Cr 7 19-48 Edificio Banco Popular P 8 Oficinas', '(+57) 606 335 24 75/6', '30 DÍAS', 'RISARALDA', 'COLOMBIA', 'RISARALDA', 'LA VIRGINIA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INTEGRATIVA AGROPECUARIA SAS.', '901.071.157', 'Vía Chinchina Bodega 1 Entrada Alto Tablazo', '(+57) 310 627 84 22', '30% DE ANTICIPO Y 70% AL MOMENTO DE LA ENTREGA', 'INTEGRATIVA', 'COLOMBIA', 'CALDAS', 'ARAUCA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'LGA AGROSERVICIOS EIRL', '20556021661', 'Cal. Cesar Vallejo Nro. 1248 Urb. Los Pinares, Los Olivos, Lima, Perú', '(+51) 447 30 30', '50% ANTICIPADO - 50% EX-WORKS', 'LGA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'PROTISA', NULL, 'Km. 45 Autop. Norte Bogotá - Tunja Vereda San Martín - Gachancipá Cundinamarca', NULL, '50% ANTICIPADO - 50% EX-WORKS', 'PROTISA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'SANTA ANITA NAPOLES S.A.', '900.211.167-1', 'Calle 70N # 3CN-275 Bodega 2', '(+57) 602 685 66 66', '30 DÍAS', 'SANTA ANITA', 'COLOMBIA', 'VALLE', 'PRADERA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'VEOLIA ASEO CALI S.A E.S.P.', '900234847', 'Carrera 39 No. 15 - 49  Acopi - Yumbo', '(+57) 316 521 85 81', '30 DÍAS', 'VEOLIA', 'COLOMBIA', 'VALLE', 'LA PAILA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'XCARET HOTELES.', NULL, NULL, NULL, '100% ANTICIPADO', 'XCARET', 'MEXICO', 'QUINTANA ROO', 'PLAYA DEL CARMEN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'KNO INGENIERÍA', '800.208.128-0', 'Calle 36 # 7-70 Bodega 1', '(+57) 602 443 65 22', '30 DÍAS', 'KNO', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INDUSTRIAS LEUNDA', '890.305.010-3', 'Carrera 37 # 14-80 - Acopi Yumbo', '(+57) 602 664 42 89', '30 DÍAS', 'LEUNDA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIO ORGANICOS SA', '800.233.256', 'Km 5 Vía Antigua Girardota al Hatillo - Girardota/Antioquia', '(+57) 312 258 89 48', '100% ANTICIPADO', 'BIO ORGANICOS', 'COLOMBIA', 'ANTIOQUIA', 'GIRARDOTA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'CA-TEKOM - DEVOLUCIÓN', NULL, NULL, NULL, '100% ANTICIPADO', 'CA-TEKOM', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BODYESTIN SAS - DEVOLUCIÓN', NULL, NULL, NULL, '100% ANTICIPADO', 'BODYESTIN', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'LJPROCENTER - DEVOLUCIÓN', NULL, NULL, NULL, '100% ANTICIPADO', 'LJPROCENTER', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'POLITECNICO - MEXICO', NULL, 'Av. Luis Enrique Erro S/N, Nueva Industrial Vallejo, Gustavo A. Madero, 07738 Ciudad de México, CDMX, México', NULL, '50% ANTICIPADO - 50% EX-WORKS', 'POLITECNICO', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'PALMAS DEL CESAR S.A.', NULL, 'Calle 35 # 17 - 56 Oficina 1501, Edificio Davivienda, Bucaramanga, Santander', NULL, '30% ANTICIPADO - 70% EX-WORKS', 'PALMAS DEL CESAR', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'CÍA. GENERAL DE ACEROS', '860.069.182-1', NULL, NULL, '100% ANTICIPADO', 'CGA', 'COLOMBIA', NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOCARBONO SAS ESP', '901.067.025-0', 'Km 14 vía Mosquera - La Mesa Finca San Cayetano', '(+57) 311 501 93 84', '50% ANTICIPADO - 50% EX-WORKS', 'BIOCARBONO', 'COLOMBIA', 'CUNDINAMARCA', 'BOJACA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ACEROSCOL - DEVOLUCIÓN', NULL, NULL, NULL, '100% ANTICIPADO', 'ACEROSCOL', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BANCO DE OCCIDENTE', '890.300.279-4', 'Calle 19 No 9-50 Of 501, Pereira', '(+57) 606 340 22 85', '30% ANTICIPADO - 70% EX-WORKS', 'BANCO DE OCCIDENTE', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'LUMATECH', NULL, 'Taller Central - República Oriental del Uruguay 1764 Cañuelas . Bs As', '011-5930-3873', '30% ANTICIPADO - 70% EX-WORKS', 'LUMATECH', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGROCOSTA - DEVOLUCIÓN', '890.103.075', 'Carrera 67B # via 40 - 21 Barrio modelo', '3114157777', '100% ANTICIPADO', 'AGROCOSTA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EGGERSMANN GMBH', NULL, 'Rothenschlatt 18, 26203 Wardenburg - - GERMANY', '(+49) (0) 4407 9133 0', '30 DAYS', 'EGGERSMANN', 'ALEMANIA', 'OLDENBURG', 'WARDENBURG', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'Blastech Mining S A S', '901388980-7', 'CR 52 CL 86 57 AP604AED', '3216990423', '100% ANTICIPADO', 'BLASTECH', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EJEMPLO', NULL, NULL, NULL, '30 DÍAS', 'EJEMPLO', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'CONSORCIO LAGUNA RIO FRIO', '901834507', 'CEN INDUSTRIAL Y LOGISTICO SAN JORGE BODEGA 16', '6076159848', '100% ANTICIPADO', 'CORTO TIEMPO', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGRÍCOLA DEL ALTO.', '900.425.220-3', 'VDA LAGUNETA KM 14 VIA PEREIRA ARMENIA FCA LA FORTALEZA', '3156320095', '30% ANTICIPADO - 70% EX-WORKS', 'ADA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INVERSIONES AGROTERRA S.A.S.', '901.342.230-3', 'Av. 4 Oeste # 7 - 143, Cali, Valle', '(+57) 316 635 84 46', '50% ANTICIPADO - 50% EX-WORKS', 'AGROTERRA', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'FUNDELEC LTDA.', '800.070.184', 'Av. 6 oeste # 32 - 05', '(602)8828630', '100% ANTICIPADO', 'FUNDELEC', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'MULTIPARTS SERVICE S.A.S.', '9013799721', 'CALLE 35 NORTE 3G 70', '602 4082127', '100% ANTICIPADO', 'MULTIPARTS SERVICE', NULL, NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'COFERTIL S.A.S.', '901.597.129-1', 'TRON OCC KM 18 VDA SAN JOSE BG 46', '3505568293', '50% ANTICIPADO - 50% EX-WORKS', 'COFERTIL', 'COLOMBIA', 'CUNDINAMARCA', 'VDA SAN JOSE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGRICOL', NULL, NULL, NULL, '100% ANTICIPADO', 'AGRICOL', 'COLOMBIA', 'VALLE', 'VILLA RICA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AGRICOLA SUPER LTDA', '88680500', 'CAMINO LA ESTRELLA 401 SECTOR PUNTA DE CORTES', '72 2356800', '100% ANTICIPADO', 'AGROSUPER', 'CHILE', 'MELIPILLA', 'MELIPILLA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOSKA SA', NULL, NULL, NULL, '100% ANTICIPADO', 'BIOSKA SA', 'GUATEMALA', 'ESCUINTLA', 'LA DEMOCRACIA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'DACSA', NULL, NULL, NULL, '100% ANTICIPADO', 'DACSA', 'HONDURAS', 'FRANCISCO MORAZÁN', 'TALANGA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EMCALI', NULL, NULL, NULL, '100% ANTICIPADO', 'EMCALI', 'COLOMBIA', 'VALLE', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EPACEM', NULL, NULL, NULL, '100% ANTICIPADO', 'EPACEM', 'ECUADOR', 'SANTO DOMINGO', 'SANTO DOMINGO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EQUITEC', NULL, NULL, NULL, '100% ANTICIPADO', 'EQUITEC', 'COLOMBIA', 'HUILA', 'NEIVA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EVAS AMBIENTALES', NULL, NULL, NULL, '100% ANTICIPADO', 'EVAS AMBIENTALES', 'COLOMBIA', 'ANTIOQUIA', 'MEDELLIN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EXTRACTORA SAN SEBASTIANO', NULL, NULL, NULL, '100% ANTICIPADO', 'SAN SEBASTIANO', 'COLOMBIA', 'META', 'VIA RUBIALES', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'FRIGORIFICO GUADALUPE', NULL, NULL, NULL, '100% ANTICIPADO', 'FRIGORIFICO GUADALUPE', 'COLOMBIA', 'CUNDINAMARCA', 'BOGOTA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'GIPSA', NULL, NULL, NULL, '100% ANTICIPADO', 'GIPSA', 'MEXICO', 'NUEVO LEON', 'LINARES', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'MEZCALES ARTESANALES CASA LUMBRE.', 'MAC1810267S9', 'Carretera Federal a San Pedro, Benito Juarez No. 3, Lomas de Axocopan, Atlixco, Puebla.CP 74365', '5215580097389', '100% ANTICIPADO', 'CASA LUMBRE', 'MEXICO', 'AXOCOPAN', 'PUEBLA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'POLIGROW', NULL, NULL, NULL, '100% ANTICIPADO', 'POLIGROW', 'COLOMBIA', 'META', 'MAPIRIPAN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'PRONACA', NULL, NULL, NULL, '100% ANTICIPADO', 'PRONACA', 'ECUADOR', 'SANTO DOMINGO', 'SANTO DOMINGO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'RILESUR', '76.671.390-4', NULL, NULL, '100% ANTICIPADO', 'RILESUR', 'CHILE', 'VALDIVIA', 'PAILLACO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'VOLTA - ECOMAULE SPA', '99539220-8', 'Américo Vespucio 0800, Quilicura. Santiago, Chile.', NULL, '100% ANTICIPADO', 'VOLTA', 'CHILE', 'REGIÓN DEL MAULE', 'CAMARICO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'COMPONENTES INDUSTRIALES', NULL, '13 Avenida 17-38, Zona 10 Guatemala, Ciudad 01010, C.A.', '+502 2312-1700', '50% ANTICIPADO - 50% EX-WORKS', 'COMPONENTES', 'GUATEMALA', 'GUATEMALA', 'CIUDAD DE GUATEMALA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'TERRASABIA AGRO SAS', '901476414-7', 'Carrera 32  6 SUR 45 UN BOSQUES DE LA CASCADA 1107', '3175009758', '30% ANTICIPADO - 70% EX-WORKS', 'TERRASABIA', 'COLOMBIA', 'ANTIOQUIA', 'MEDELLIN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOTERRA', NULL, NULL, NULL, '50% ANTICIPADO - 50% EX-WORKS', 'BIOTERRA', 'URUGUAY', 'MONTEVIDEO', 'MONTEVIDEO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'VITATERRA.', NULL, 'DORADOS DEL SOL, URUGUAY', NULL, '50% ANTICIPADO - 50% EX-WORKS', 'VITATERRA', 'URUGUAY', 'MONTEVIDEO', 'MONTEVIDEO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AVICOLA PRODHIN', NULL, NULL, NULL, '50% ANTICIPADO - 50% EX-WORKS', 'PRODHIN', 'URUGUAY', 'MONTEVIDEO', 'MONTEVIDEO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'PATRON SPIRITS.', NULL, NULL, NULL, '50% ANTICIPADO - 50% EX-WORKS', 'PATRON', 'MEXICO', 'JALISCO', 'ATOTONILCO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ERCAST SUR S.A', '30-71776119-3', '43 ENTRE 183 Y 184 4421, LISANDRO OLMOS (SUDESTE) 1901 - BUENOS AIRES', NULL, '70% ANTICIPADO - 30% EX-WORKS', 'ERCAST SUR', 'ARGENTINA', 'PROVINCIA DE BUENOS AIRES', 'BUENOS AIRES', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'TECNISERVICIOS DIESEL S.A.S', '901274631-1', 'KILOMETRO 18 VIA ESPINAL', '3182840607', '100% ANTICIPADO', 'TECNISERVICIOS', 'COLOMBIA', 'TOLIMA', 'ESPINAL', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INGENIO SAN CARLOS', '891.900.129-6', 'KILOMETRO 7 VIA RIOFRIO PALOMESTIZO', '(602) 2311515', '40% ANTICIPADO - 60% EX-WORKS', 'SAN CARLOS', 'COLOMBIA', 'VALLE DEL CAUCA', 'RIOFRIO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIO-ABONOS GAIA S.A.S', '811043227-1', 'Vda la Tolva FCA las Tapias', '3176364611', '30% ANTICIPADO - 70% EX-WORKS', 'GAIA', 'COLOMBIA', 'ANTIOQUIA', NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'RECONSTRUCTORA SERVIRODAJES S.A.S', '800212675-3', 'Carrera 30 #   10 - 249, Yumbo', '3137978824', '100% ANTICIPADO', 'SERVIRODAJES', 'COLOMBIA', 'VALLE DEL CAUCA', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EMPRESA DE ASEO DE BUCARAMANGA SA E.S.P.', '804006674', 'PAR INTERCAMBIADOR VIAL AV QUEBRADA SECA CON CRA 15 MD CCIAL 1 BRR GRANADA', '6077000488', '30% ANTICIPADO - 70% EX-WORKS', 'EMAB', 'COLOMBIA', 'SANTANDER', 'BUCARAMANGA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'DELIFLOR AMERICAS SAS', '901544539', 'LT B FCA MANZANARES KM 3 VIA RIONEGRO', '3227316256', '30% ANTICIPADO - 70% EX-WORKS', 'DELIFLOR', 'COLOMBIA', 'ANTIOQUIA', 'RIO NEGRO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'TRANSPORTES AVITRANS.', NULL, NULL, NULL, '100% ANTICIPADO', 'AVITRANS', 'CHILE', 'VALPARAISO', 'QUILPUE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AVICOLA EL GUAMITO S.A.S.', '890209157', 'Kilometro 5 Via Palenque, Florida Blanca, Parque Industrial La Fortuna Bodega , Giron Santander.', '3115895957', '50% ANTICIPADO - 50% EX-WORKS', 'GUAMITO', 'COLOMBIA', 'SANTANDER', 'FLORIDA BLANCA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'I+D CONSULTING S.S', '3071 85 88 363', 'Patagonia (Argentina)', '2804608886', '30% ANTICIPADO - 70% EX-WORKS', 'I+D CONSULTING', 'ARGENTINA', 'PATAGONIA', 'PATAGONIA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'GENVAL SAS', '900586301', 'CL 98 21 50 OF 902', '6017436210', '30% ANTICIPADO - 70% EX-WORKS', 'GENVAL SAS', 'COLOMBIA', 'BOGOTA DC', 'BOGOTA DC', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'Julian David Muñoz Suarez', '1049635356-1', NULL, '320 8429607', '30% ANTICIPADO - 70% EX-WORKS', 'Julian David Muñoz Suarez', 'Colombia', 'Boyaca', 'Tunja', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'COMPAÑÍA PALMA TICA S.A.', NULL, NULL, NULL, '100% ANTICIPADO', 'PALMA TICA', 'COSTA RICA', NULL, NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'EMPRESA PUBLICA DE ALCANTARILLADO DE SANTANDER S.A E.S.P', '900.115.931', 'CL 24 23 68 BRR ALARCON', '6076059377', '30% ANTICIPADO - 70% EX-WORKS', 'EMPAS S.A', 'Colombia', 'Santander', 'Bucaramanga', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'Oscar Andrés Díaz León', '1095813137', 'Meta, Colombia', NULL, '30% ANTICIPADO - 70% EX-WORKS', 'Oscar Andrés Díaz León', 'Colombia', 'Meta', NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'HONDUPALMA', '18039002001811', NULL, NULL, '50% ANTICIPADO - 50% EX-WORKS', 'HONDUPALMA', 'HONDURAS', 'YORO', 'GUAYMITAS', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ASMETALES INGENIERIA SAS', '901679595', 'CALLE 36A No. 4-33 Barrio las Delicias', '3153719785', '30 DÍAS', 'ASMETALES INGENIERIA SAS', 'COLOMBIA', 'VALLE DEL CAUCA', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'TRACTO SERVICIOS Y REPUESTOS ZOMAC SAS', '901606591', 'CALLE 6 No. 11-21 CENTRO', '3164733888', '100% ANTICIPADO', '1', 'COLOMBIA', 'VALLE DEL CAUCA', 'PRADERA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'TECNOLACGROUP S.A', '155716212-2-2021', 'Capellanía Coclé.', NULL, '70% ANTICIPADO - 30% EX-WORKS', 'TECNOLACGROUP S.A', 'Panamá', 'Capellanía Coclé.', 'Capellanía Coclé.', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'GLOBAL PARTS AND EQUIPMENT SAS', '901534041-2', 'CARRERA  35A 13 91', '314833200', '100% ANTICIPADO', 'GLOBAL PARTS AND EQUIPMENT SAS', 'COLOMBIA', 'VALLE DEL CAUCA', 'CALI', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AVÍCOLA NACIONAL S.A. - AVINAL', '8909116251', 'La Unión - Antioquia', NULL, '30% ANTICIPADO - 70% EX-WORKS', 'AVINAL', 'COLOMBIA', 'ANTIOQUIA', 'LA UNIÓN', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'MOLINA HYDRAULICS SAS', '900.861.53-4', 'AVENIDA 3 NORTE 32N 63', '(602)3797717', '100% ANTICIPADO', 'MOLINA HIDRAULICS SAS', 'Colombia', 'VAC', NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOPROCESOS S.A.S.', '811.046.761-7', 'TV 5 D CR 39 174 IN 401', '3116307644', '100% ANTICIPADO', 'BP COLOMBIA', 'COLOMBIA', 'ANTIOQUIA', 'MEDELLÍNE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'INDUSTRIAS OLEOPALMA S.A.', NULL, 'TAPACHULA, CHIAPAS, MÉXICO.', '52 916 3458150', '50% ANTICIPADO - 50% EX-WORKS', 'OLEOPALMA', 'MEXICO', 'CHIAPAS', 'PALENQUE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'AVICOLA TRIPLE A S.A.S.', '900.294.923-9', 'Km 25 vía Ibagué-Espinal. Departamento de Tolima', NULL, '70% ANTICIPADO - 30% EX-WORKS', 'TRIPLE A', 'COLOMBIA', 'TOLIMA', 'IBAGUE', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'VEOLIA ASEO BUGA S.A. E.S.P.', '815000649', 'CALLE 6 10-80', '6012283583', '30 DÍAS', 'VEOLIA ASEO BUGA S.A. E.S.P.', 'COLOMBIA', 'VALLE', 'BUGA', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'ACEITES MANUELITA SAS.', '900015051-6', 'CENTRO COMERCIAL VILLACENTRO VILLAVICENCIO META', '(608)6611666', '30 DÍAS', 'MANUELITA ACEITES Y ENERGIA SAS', 'Colombia', 'META', 'VILLAVICENCIO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'BIOSOIL S.A.S E.SP', '901.566.486-3', 'Km 2, Vereda Flor de Damas, Cuchara Larga, Cartago, Valle', '3104129565', '30% ANTICIPADO - 70% EX-WORKS', 'BIOSOIL', 'COLOMBIA', 'VALLE DEL CAUCA', 'CARTAGO', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'MAINPORT SPA', '78.120.054-9', 'Parcela 20-A Santa Rosa Esmeralda, Melipilla', '56958351778', '100% ANTICIPADO', 'MAINPORT SPA', 'CHILE', 'Parcela 20-A Santa Rosa Esmeralda, Melipilla', 'Melipilla', true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'IMPORTADORA EL GRAN TORNILLO SAS', '8903195359', 'CARRERA 5 No: 24 45', '6028823114', '100% ANTICIPADO', 'IMPORTADORA EL GRAN TORNILLO SAS', 'COLOMBIA', 'VALLE DEL CAUCA', NULL, true);
  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)
  VALUES (eid, 'SERVICIO DE MANTENCIONES NACHA LTDA', '76.517.669-7', NULL, NULL, '100% ANTICIPADO', 'NACHA LTDA', 'CHILE', NULL, NULL, true);

  -- Step 4: Insert 74 machines as activos_cmms
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '14 28 EMCALI', 'BACKHUS 14 28 SN:14 28 EMCALI', 'BACKHUS', '14 28', '14 28 EMCALI', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EMCALI' AND empresa_id = eid LIMIT 1), 'fuera_servicio', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '14 28 GUADALUPE', 'BACKHUS 14 28 SN:14 28 GUADALUPE', 'BACKHUS', '14 28', '14 28 GUADALUPE', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'FRIGORIFICO GUADALUPE' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '13798', 'BACKHUS 15 30 SN:13798', 'BACKHUS', '15 30', '13798', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EQUITEC' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '265', 'BACKHUS 15 50 SN:265', 'BACKHUS', '15 50', '265', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EVAS AMBIENTALES' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '894', 'BACKHUS 16 30 SN:894', 'BACKHUS', '16 30', '894', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'GALAGRO' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '876', 'BACKHUS 16 30 SN:876', 'BACKHUS', '16 30', '876', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'BIOAGRÍCOLA DEL LLANO S.A. E.S.P.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '848', 'BACKHUS 16 30 SN:848', 'BACKHUS', '16 30', '848', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'SANTA ANITA NAPOLES S.A.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '992', 'BACKHUS 16 30 SN:992', 'BACKHUS', '16 30', '992', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'PRONACA' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '996', 'BACKHUS 16 30 SN:996', 'BACKHUS', '16 30', '996', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'PRONACA' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '828', 'BACKHUS 16 30 SN:828', 'BACKHUS', '16 30', '828', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'PRONACA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '786', 'BACKHUS 16 36 SN:786', 'BACKHUS', '16 36', '786', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'COFERTIL S.A.S.' AND empresa_id = eid LIMIT 1), 'operativo', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '103280', 'BACKHUS 16 55 SN:103280', 'BACKHUS', '16 55', '103280', 'volteadora', 'maquinaria_pesada', '103280', (SELECT id FROM clientes WHERE nombre = 'INGENIO DEL CAUCA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '105980', 'BACKHUS 16 55 SN:105980', 'BACKHUS', '16 55', '105980', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO DEL CAUCA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '410', 'BACKHUS 16 55 SN:410', 'BACKHUS', '16 55', '410', 'volteadora', 'maquinaria_pesada', '923858', (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, 'R55 1', 'BACKHUS 17 55 SN:R55 1', 'BACKHUS', '17 55', 'R55 1', 'volteadora', 'maquinaria_pesada', '928300', (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'dado_baja', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '448 06', 'BACKHUS 16 55 SN:448 06', 'BACKHUS', '16 55', '448 06', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'dado_baja', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '442', 'BACKHUS 16 55 SN:442', 'BACKHUS', '16 55', '442', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'dado_baja', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '515', 'BACKHUS 17 50 SN:515', 'BACKHUS', '17 50', '515', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'ENTREPALMAS' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '892', 'BACKHUS 17 50 SN:892', 'BACKHUS', '17 50', '892', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EXTRACTORA SAN SEBASTIANO' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '915', 'BACKHUS 17 50 SN:915', 'BACKHUS', '17 50', '915', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INCUBADORA SANTANDER S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '716', 'BACKHUS 17 55 SN:716', 'BACKHUS', '17 55', '716', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'dado_baja', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, 'R55 2', 'BACKHUS 17 55 SN:R55 2', 'BACKHUS', '17 55', 'R55 2', 'volteadora', 'maquinaria_pesada', '6902', (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '969', 'BACKHUS 21 43 SN:969', 'BACKHUS', '21 43', '969', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INTEGRATIVA AGROPECUARIA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1000', 'BACKHUS 21 55 SN:1000', 'BACKHUS', '21 55', '1000', 'volteadora', 'maquinaria_pesada', '928597', (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1167', 'BACKHUS A 30 SN:1167', 'BACKHUS', 'A 30', '1167', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'BIOSOIL S.A.S E.SP' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1468', 'BACKHUS A 38 SN:1468', 'BACKHUS', 'A 38', '1468', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'XCARET HOTELES.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1157', 'BACKHUS A 50 SN:1157', 'BACKHUS', 'A 50', '1157', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INCUBADORA SANTANDER S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1105', 'BACKHUS A 55 SN:1105', 'BACKHUS', 'A 55', '1105', 'volteadora', 'maquinaria_pesada', '120758', (SELECT id FROM clientes WHERE nombre = 'INGENIO DEL CAUCA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1335', 'BACKHUS A 55 SN:1335', 'BACKHUS', 'A 55', '1335', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1556', 'BACKHUS A 55 SN:1556', 'BACKHUS', 'A 55', '1556', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1164', 'BACKHUS A 55 SN:1164', 'BACKHUS', 'A 55', '1164', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1190', 'BACKHUS A 60 SN:1190', 'BACKHUS', 'A 60', '1190', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGROFORESTAL UUMBAL CHIAPAS' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1200', 'BACKHUS A 75 SN:1200', 'BACKHUS', 'A 75', '1200', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGRICOLA SUPER LTDA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1281', 'BACKHUS B 55 SN:1281', 'BACKHUS', 'B 55', '1281', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'VEOLIA ASEO CALI S.A E.S.P.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1282', 'BACKHUS B 55 SN:1282', 'BACKHUS', 'B 55', '1282', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'VEOLIA ASEO CALI S.A E.S.P.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '827', 'BACKHUS ECOFEB 36 SN:827', 'BACKHUS', 'ECOFEB 36', '827', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGRICOL' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, 'ECOFEB 36 EPACEM', 'BACKHUS ECOFEB 36 SN:ECOFEB 36 EPACEM', 'BACKHUS', 'ECOFEB 36', 'ECOFEB 36 EPACEM', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EPACEM' AND empresa_id = eid LIMIT 1), 'en_reparacion', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '937', 'BACKHUS HD 110 16S SN:937', 'BACKHUS', 'HD 110 16S', '937', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'ASMETALES' AND empresa_id = eid LIMIT 1), 'fuera_servicio', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '442 HD', 'BACKHUS HD 90 15S SN:442 HD', 'BACKHUS', 'HD 90 15S', '442 HD', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '441 HD', 'BACKHUS HD 90 15S SN:441 HD', 'BACKHUS', 'HD 90 15S', '441 HD', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '897', 'BACKHUS HD 90 20M SN:897', 'BACKHUS', 'HD 90 20M', '897', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'EXTRACTORA SAN SEBASTIANO' AND empresa_id = eid LIMIT 1), 'fuera_servicio', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, 'HD 90 20S 1', 'BACKHUS HD 90 20S SN:HD 90 20S 1', 'BACKHUS', 'HD 90 20S', 'HD 90 20S 1', 'volteadora', 'maquinaria_pesada', '103281', (SELECT id FROM clientes WHERE nombre = 'INGENIO DEL CAUCA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, 'HD 90 20S 2', 'BACKHUS HD 90 20S SN:HD 90 20S 2', 'BACKHUS', 'HD 90 20S', 'HD 90 20S 2', 'volteadora', 'maquinaria_pesada', '108303', (SELECT id FROM clientes WHERE nombre = 'INGENIO DEL CAUCA SAS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '410 HD', 'BACKHUS HD 90 20S SN:410 HD', 'BACKHUS', 'HD 90 20S', '410 HD', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'fuera_servicio', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '743', 'BACKHUS HD 90 20S SN:743', 'BACKHUS', 'HD 90 20S', '743', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '548', 'BACKHUS HD 90 20S SN:548', 'BACKHUS', 'HD 90 20S', '548', 'volteadora', 'maquinaria_pesada', '921035', (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1079', 'BACKHUS HD 90 20S SN:1079', 'BACKHUS', 'HD 90 20S', '1079', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '686', 'FORUS SE 250 SN:686', 'FORUS', 'SE 250', '686', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'GIPSA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1488', 'BACKHUS A 55 SN:1488', 'BACKHUS', 'A 55', '1488', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MANUELITA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1512', 'BACKHUS HD 90 20S SN:1512', 'BACKHUS', 'HD 90 20S', '1512', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MANUELITA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1461', 'BACKHUS B 55 SN:1461', 'BACKHUS', 'B 55', '1461', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'VOLTA - ECOMAULE SPA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1506', 'BACKHUS A 30 SN:1506', 'BACKHUS', 'A 30', '1506', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGRÍCOLA CHISPITA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1507', 'BACKHUS A 30 SN:1507', 'BACKHUS', 'A 30', '1507', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'MEZCALES ARTESANALES CASA LUMBRE.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1612', 'BACKHUS A 55 SN:1612', 'BACKHUS', 'A 55', '1612', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO PROVIDENCIA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1537', 'BACKHUS A 40 SN:1537', 'BACKHUS', 'A 40', '1537', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'BIOSKA SA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1598', 'BACKHUS A 48 SN:1598', 'BACKHUS', 'A 48', '1598', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'DACSA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1634', 'BACKHUS A 38 SN:1634', 'BACKHUS', 'A 38', '1634', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'SANTA ANITA NAPOLES S.A.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1646', 'BACKHUS A 75 SN:1646', 'BACKHUS', 'A 75', '1646', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'RILESUR' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1339', 'BACKHUS A 30 SN:1339', 'BACKHUS', 'A 30', '1339', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'ALDEAVERDE' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1657', 'BACKHUS A 38 SN:1657', 'BACKHUS', 'A 38', '1657', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'XCARET HOTELES.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1665', 'BACKHUS A 40 SN:1665', 'BACKHUS', 'A 40', '1665', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'BIOTERRA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1566', 'BACKHUS A 30 SN:1566', 'BACKHUS', 'A 30', '1566', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'VITATERRA.' AND empresa_id = eid LIMIT 1), 'fuera_servicio', false, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1571', 'BACKHUS A 30 SN:1571', 'BACKHUS', 'A 30', '1571', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AVICOLA PRODHIN' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1659', 'BACKHUS A 50 SN:1659', 'BACKHUS', 'A 50', '1659', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'PATRON SPIRITS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '00656CS5303320', 'SEM SEM656D SN:00656CS5303320', 'SEM', 'SEM656D', '00656CS5303320', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'VEOLIA ASEO CALI S.A E.S.P.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1673', 'BACKHUS A 55 SN:1673', 'BACKHUS', 'A 55', '1673', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO RISARALDA S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1690', 'BACKHUS A 45 SN:1690', 'BACKHUS', 'A 45', '1690', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'TRANSPORTES AVITRANS.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1684', 'BACKHUS A 38 SN:1684', 'BACKHUS', 'A 38', '1684', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AVICOLA EL GUAMITO S.A.S.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '810', 'BACKHUS 17 43 SN:810', 'BACKHUS', '17 43', '810', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'HONDUPALMA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '814', 'BACKHUS 17 55 SN:814', 'BACKHUS', '17 55', '814', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGRICOLA SUPER LTDA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1706', 'BACKHUS HD 90 20S SN:1706', 'BACKHUS', 'HD 90 20S', '1706', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1724', 'BACKHUS A 45 SN:1724', 'BACKHUS', 'A 45', '1724', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'SANTA ANITA NAPOLES S.A.' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1719', 'BACKHUS A 75 SN:1719', 'BACKHUS', 'A 75', '1719', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'AGRICOLA SUPER LTDA' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);
  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)
  VALUES (eid, '1762', 'BACKHUS A 55 SN:1762', 'BACKHUS', 'A 55', '1762', 'volteadora', 'maquinaria_pesada', NULL, (SELECT id FROM clientes WHERE nombre = 'INGENIO MAYAGÜEZ S.A' AND empresa_id = eid LIMIT 1), 'operativo', true, 0, 0);

  RAISE NOTICE 'Phase 1 migration complete: % clients, % machines', 109, 74;
END $$;

COMMIT;

-- Verify counts:
SELECT 'Clientes' as tabla, COUNT(*) as total FROM clientes
UNION ALL SELECT 'Activos', COUNT(*) FROM activos_cmms
UNION ALL SELECT 'Productos', COUNT(*) FROM productos;