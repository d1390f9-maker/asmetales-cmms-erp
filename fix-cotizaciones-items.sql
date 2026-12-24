-- =============================================================
-- Fix: Migrate cotizacion line items from AppSheet
-- Generated: 2026-12-24 05:29:25
-- Items source: 2109 rows
-- =============================================================

BEGIN;

-- Clean existing migrated items
DELETE FROM detalle_cotizaciones WHERE empresa_id = (SELECT id FROM empresas LIMIT 1);

INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR DE ALARMAS Y ESTADO DE MOTOR Y CABLEADO BACKHUS 16.30 828',
       1.0,
       13187000.0,
       19.0,
       13187000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE MANDO DE MOTOR VOLVO (RELÉ) - REF. 21918597',
       1.0,
       1251900.0,
       19.0,
       1251900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dhmCO4W-xx41UBqO6_ODva'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLEADO MÓDULO DE MOTOR VOLVO (INCUBADORA)',
       1.0,
       1364000.0,
       19.0,
       1364000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dhmCO4W-xx41UBqO6_ODva'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR PARA VALVULA DIN FORM A',
       9.0,
       50200.0,
       19.0,
       451800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9h-Yt-CIAX4JMnXNhml32e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR PARA VALVULA DIN FORM A',
       1.0,
       50200.0,
       19.0,
       50200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9h-Yt-CIAX4JMnXNhml32e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'Extractor',
       1.0,
       350000.0,
       19.0,
       350000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AFXCZX7BnL4daaxZaEbuj5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       3.0,
       1835000.0,
       19.0,
       5505000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5Uxd8r1_Ga4oqWfPjySuJf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ROTOR BACKHUS  A30',
       1.0,
       41094000.0,
       19.0,
       41094000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OrGT9y3hwI4CInfDNgJA3c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA ANTIRETORNO ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. CXDA-XFN -- (MANIFOLD ROTOR)',
       1.0,
       329000.0,
       19.0,
       329000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4uPzwP1SEy4GuvTVq_MJEd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA DE PRESION ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. DPBA-LDN -- (MANIFOLD ROTOR)',
       1.0,
       1044000.0,
       19.0,
       1044000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4uPzwP1SEy4GuvTVq_MJEd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS 16.30 (OMEW 400) - REF. 62.52.30P-1151',
       2.0,
       6050000.0,
       19.0,
       12100000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA PASO DE COMBUSTIBLE MOTOR DIESEL BACKHU16.30',
       1.0,
       1598000.0,
       19.0,
       1598000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TANQUE DE EXPANSION DE REFRIGERANTE BACKHUS 16.30',
       1.0,
       963200.0,
       19.0,
       963200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO BIMETALICO 90°C - BACKHUS 16.XX - BACKHUS 17.XX',
       1.0,
       829000.0,
       19.0,
       829000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       1101000.0,
       19.0,
       1101000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08 - BACKHUS 16.30 (ARGO E084-277)',
       1.0,
       977000.0,
       19.0,
       977000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '544AUCNaqh4TUWfInhmv1b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1856000.0,
       19.0,
       1856000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YZFSsh0QBx4s21tAGIP_8d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       517000.0,
       19.0,
       517000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Bt7YZlQYlL49uO30Vt_Wl9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1169000.0,
       19.0,
       1169000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IOHuu6pxN-4QQsuIprhLma'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - MIRILLA - REF. FSK-127-2.4/O/-/12/SES - BACKHUS 21.XX',
       1.0,
       2439000.0,
       19.0,
       2439000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IOHuu6pxN-4QQsuIprhLma'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       2.0,
       669000.0,
       19.0,
       1338000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '69BxofDNu_4tqzIRXQn6q2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ROTOR BACKHUS SMA2200',
       1.0,
       61150000.0,
       19.0,
       61150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8Kwif2v4DC46E6ZkHGdVY7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       6.0,
       294900.0,
       19.0,
       1769400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3hTBqulO3r4piZfmx9-g65'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL MANUAL TAMBOR DE MAGUERA',
       1.0,
       2551000.0,
       19.0,
       2551000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IS8ygncz8T4Ym86Js1OLO4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE DE ACELERACION BACKHUS 16.55',
       4.0,
       777100.0,
       19.0,
       3108400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WGdu8m3vVG4mYu1XfNYXWe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JUNTA ROTATIVA - BACKHUS HD 90 20 S - BACKHUS 16.XX - BACKHUS 17.XX',
       2.0,
       6700000.0,
       19.0,
       13400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'z74UfdEcv84gu7tJm8R-25'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS PARA PISTON 3"',
       2.0,
       101800.0,
       19.0,
       203600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5ePH1r4BBD4rU9TgCeVB4d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       300.0,
       1200.0,
       19.0,
       360000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u3iIjGS6YX4Xefr1TtQCR0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       300.0,
       1700.0,
       19.0,
       510000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u3iIjGS6YX4Xefr1TtQCR0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       4.0,
       379700.0,
       19.0,
       1518800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ed4E7-kMaK4HarCsE5bv0f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR ELECTRICO DE ACELERACION  MOTOR DIESEL 8300',
       1.0,
       702400.0,
       19.0,
       702400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ed4E7-kMaK4HarCsE5bv0f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE RETORNO DE ACEITE - BACKHUS AXX',
       1.0,
       732000.0,
       19.0,
       732000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '60PJ7IOa-L49UFeDFTH-Ub'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08 - BACKHUS 16.30 (ARGO E084-277)',
       2.0,
       928150.0,
       19.0,
       1856300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xM_zZ2-5zG45UCIKPWqpKd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       5130000.0,
       19.0,
       10260000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 's-qbUNB3La4BEhW0PKk4o3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2253000.0,
       19.0,
       2253000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'U6CVTue-XG4syAjSHYK0cc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       4.0,
       872000.0,
       19.0,
       3488000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QJxdyq4xLo4HM7y_aptlUf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       4570000.0,
       19.0,
       9140000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bZsfUOVHi74eMRvaoEYBr2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08 - BACKHUS 16.30 (ARGO E084-277)',
       1.0,
       928750.0,
       19.0,
       928750.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xM_zZ2-5zG45UCIKPWqpKd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TENSOR DE CORREA FEV. VOLVO',
       1.0,
       1371400.0,
       19.0,
       1371400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'R1FWd7iDBT4PIHQgCWSn82'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA DE RUPTURA VOLVO',
       1.0,
       569300.0,
       19.0,
       569300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'R1FWd7iDBT4PIHQgCWSn82'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS B55',
       2.0,
       7309000.0,
       19.0,
       14618000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'R1FWd7iDBT4PIHQgCWSn82'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       3.0,
       10900.0,
       19.0,
       32700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'm-HF-KLrds4ReaK2Yp6Sx4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 22*3',
       3.0,
       13500.0,
       19.0,
       40500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'm-HF-KLrds4ReaK2Yp6Sx4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 26*3',
       3.0,
       16200.0,
       19.0,
       48600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'm-HF-KLrds4ReaK2Yp6Sx4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a9tKkhgWTC4pyeb4umMqi2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       14072100.0,
       19.0,
       28144200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7I0M589mzI4wuWaM9SAYlc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE COMBUSTIBLE BACKHUS A 5X - REF. BEDIA ITS60-1099-001V1 LONG: 1045 MM.',
       1.0,
       3772000.0,
       19.0,
       3772000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wpQdF21_Uw40qPx5rwbHje'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS PARA PISTON 3"',
       2.0,
       101800.0,
       19.0,
       203600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3Si_2uWkXy46IgzgBguL75'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOWER PARA A/C BACKHUS 16.5X',
       1.0,
       1300000.0,
       19.0,
       1300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VqzZKQ3iaY496bK7LDm0A4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA ANTIRETORNO ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. CXDA-XFN -- (MANIFOLD ROTOR)',
       1.0,
       854900.0,
       19.0,
       854900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nRRZBG5IYi4t6yWnj2Cy2c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA DE PRESION ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. DPBA-LDN -- (MANIFOLD ROTOR)',
       1.0,
       1881500.0,
       19.0,
       1881500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nRRZBG5IYi4t6yWnj2Cy2c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       100.0,
       1500.0,
       19.0,
       150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hr6jTbJ-214QACuayH8588'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       100.0,
       2200.0,
       19.0,
       220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kCCTgRteTY4zusn7gNzMz5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS 17.55',
       1.0,
       6500000.0,
       19.0,
       6500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fVLwxRjHy54TMPJo6W0Awd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       872000.0,
       19.0,
       10464000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HVoAdyu95w4_m_dWL8oJ-7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HVoAdyu95w4_m_dWL8oJ-7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       200.0,
       1500.0,
       19.0,
       300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'r5yzglcon04YeMqPGU-pVf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '14wIy8aVr74fQr3eGOtuLe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       872000.0,
       19.0,
       10464000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lYyhUpwTou4tEFlCKDBxsc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ROTOR BACKHUS SMA2200',
       1.0,
       48000000.0,
       19.0,
       48000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IoIAzjx4Hf4oITj_8OY8o4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION BACKHUS 16.30 - ORUGA DE CAUCHO',
       1.0,
       2079000.0,
       19.0,
       2079000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vWRCb9cmfG4hYJQilz18n5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1030000.0,
       19.0,
       1030000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eaYf1uFp0G4UiNkP3nS9Pb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE - BACKHUS 17.5X',
       1.0,
       639000.0,
       19.0,
       639000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eaYf1uFp0G4UiNkP3nS9Pb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRAULICO (MIRILLA) BACKHUS 17.XX - REF. FSK-127-2.5/C/-/12',
       1.0,
       1098000.0,
       19.0,
       1098000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eaYf1uFp0G4UiNkP3nS9Pb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE DE ACELERACION BACKHUS 16.55',
       4.0,
       695000.0,
       19.0,
       2780000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-UtrmDKYVM4f2T3gSYOoa2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS S90R250 - REF. 62.01.058',
       1.0,
       57037050.0,
       19.0,
       57037050.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FBfXpGl4BN46AnCBVy6JWe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS SERIE 21',
       1.0,
       4999850.0,
       19.0,
       4999850.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IU3l5H0Mf84cmsrnRUPhJ6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       2.0,
       1715700.0,
       19.0,
       3431400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TJ_SyIRNfT4ViQfJKrzzdf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       5.0,
       817000.0,
       19.0,
       4085000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Z6x1bJhw7442q1qkJY2tn9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       1.0,
       25000.0,
       19.0,
       25000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Z6x1bJhw7442q1qkJY2tn9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 22*3',
       3.0,
       33000.0,
       19.0,
       99000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Z6x1bJhw7442q1qkJY2tn9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 26*3',
       3.0,
       32000.0,
       19.0,
       96000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Z6x1bJhw7442q1qkJY2tn9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       2.0,
       817000.0,
       19.0,
       1634000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xBiYNYgBOG4EeHnNu9zUN2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA BASCULANTE DE ROTOR BACKHUS 17.5X (LADO APOYO)',
       1.0,
       7812000.0,
       19.0,
       7812000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7uMg7Cho9L476eVqpAXdg7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA BASCULANTE DE ROTOR BACKHUS 17.5X (LADO MOTOR)',
       1.0,
       8585000.0,
       19.0,
       8585000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7uMg7Cho9L476eVqpAXdg7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR  A/C BACKHUS INCL. VÁLVULA DE EXPANSIÓN - BACKHUS 16.55 -- BACKHUS 21.XX',
       1.0,
       3725000.0,
       19.0,
       3725000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LVHvOlLxMo4JqApHpQ_U69'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       1101000.0,
       19.0,
       1101000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'w4el1BxkNZ4caugFAvp870'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE REFRIGERANTE - BACKHUS 16.30 PARA MOTOR YANMAR',
       1.0,
       2758000.0,
       19.0,
       2758000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'c9YHK86fsL4uQhK9tTBLb2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS',
       72.0,
       286000.0,
       19.0,
       20592000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NZQmI0391h4keNmWKuLNDf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6260900.0,
       19.0,
       12521800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MNtt7VF9Ms4rIUixcxUUd3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 43 ESLABONES PARA VOLTEADORA BACKHUS SERIE 21.43 969',
       1.0,
       5567000.0,
       19.0,
       5567000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l0KwCXVFhX4n6gtnkiTO-8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       16.0,
       872000.0,
       19.0,
       13952000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l0KwCXVFhX4n6gtnkiTO-8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       4.0,
       735000.0,
       19.0,
       2940000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ji42GjLdNH4iYvw2fcsAl9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS',
       72.0,
       263120.0,
       19.0,
       18944640.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dOn73uxDx84n6UMcxsCmgc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       313200.0,
       19.0,
       1879200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       52.0,
       270500.0,
       19.0,
       14066000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       313200.0,
       19.0,
       1879200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       15.0,
       866000.0,
       19.0,
       12990000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       313200.0,
       19.0,
       1879200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       52.0,
       270500.0,
       19.0,
       14066000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       313200.0,
       19.0,
       1879200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       15.0,
       866000.0,
       19.0,
       12990000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y4nZi3QTAA4MMjvmpv3bda'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPON PARA BLOQUE ROTOR',
       3.0,
       200000.0,
       19.0,
       600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1OhsdQmWXv4jQA_QBYAqh9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPON PARA BLOQUE ROTOR',
       1,
       200000.0,
       19.0,
       200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LfnUnn2E2V4iqJ_FmFB3Pe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       2.0,
       669000.0,
       19.0,
       1338000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XFHyvijmCQ4rylXuJ6Axwf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       3.0,
       669000.0,
       19.0,
       2007000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XFHyvijmCQ4rylXuJ6Axwf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       3.0,
       1074000.0,
       19.0,
       3222000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XFHyvijmCQ4rylXuJ6Axwf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'O''RING PARA TAPA DE MOTOR DE ROTOR P24',
       4.0,
       81000.0,
       19.0,
       324000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BJ29Z-KfYx4oeRpFuBvjz2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       2.0,
       735000.0,
       19.0,
       1470000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ji42GjLdNH4iYvw2fcsAl9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE O''RINGS PARA TAPAS DE MOTOR DE ROTOR SMA2200',
       1,
       117400.0,
       19.0,
       117400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7AdGhT3xis4Iits57rvYjc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS PARA PISTON 3"',
       2.0,
       112100.0,
       19.0,
       224200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JHju-zRzas4eQdXPRydRXf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       2.0,
       1074000.0,
       19.0,
       2148000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OMAAshSu8t47A231vQYENc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR ELECTRICO DE ACELERACION  MOTOR DIESEL 8300',
       3.0,
       702400.0,
       19.0,
       2107200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WKaVIBBBTy4cAh_wWvMQi4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       1409000.0,
       19.0,
       2818000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_lNF5PD8S64HE8Esr1UuXa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       172.0,
       1600.0,
       19.0,
       275200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mlexXVEkfV4sqthgat0z90'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       172.0,
       2800.0,
       19.0,
       481600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mlexXVEkfV4sqthgat0z90'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS A55 REF. H1P250',
       1.0,
       60000000.0,
       19.0,
       60000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sjftaQGamh4LiyzYl4rVK0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING MOTOR TRASLACION - O''ring Øint 126 x 4 NBR 70',
       2.0,
       52400.0,
       19.0,
       104800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wUKGVl5K1049MRI5s4YVD5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACION BACKHUS 16.30',
       1.0,
       6809970.0,
       19.0,
       6809970.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A9njXmWKJA4IQxjsiml2Cf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACION BACKHUS 16.30',
       1.0,
       6039030.0,
       19.0,
       6039030.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A9njXmWKJA4IQxjsiml2Cf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA RSDC-LAN 2DP0',
       1.0,
       637000.0,
       19.0,
       637000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8ZAzaBVQpS4NmMtVnfJRY5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA CHEQUE',
       1.0,
       195000.0,
       19.0,
       195000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8ZAzaBVQpS4NmMtVnfJRY5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA VPP2-04S - -16: 160 bar // -25: 250 bar // -32: 320 bar',
       1.0,
       544000.0,
       19.0,
       544000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8ZAzaBVQpS4NmMtVnfJRY5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA PPDB-LAN',
       2.0,
       659000.0,
       19.0,
       1318000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8ZAzaBVQpS4NmMtVnfJRY5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS',
       72.0,
       278000.0,
       19.0,
       20016000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0jw1R3RSKw4iEcnmhpfs6e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       974000.0,
       19.0,
       974000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2LswRqJ3oI4dyBRAh3flz1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PALANCA DE CONTROL DEL ROTOR BACHKUS 16.30',
       1.0,
       7887000.0,
       19.0,
       7887000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2LswRqJ3oI4dyBRAh3flz1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE PROPORCIONAL, 24V INCL. VALVULA - H1PXXX - H1P24VDT04-2P REF. 11012459 -- REF. 62.90.180',
       4.0,
       1634000.0,
       19.0,
       6536000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vm4giY4jCb4Fubm7xwOTYf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2250000.0,
       19.0,
       2250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sNhH_oEbNN4VusnR685xG8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA BOMBA DE ROTOR S90R250 (110053971)',
       1.0,
       131600.0,
       19.0,
       131600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yARUzSkbiU4zufFiuxbIh1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELEMENTO ELÁSTICO DE ACOPLE CENTAFLEX PARA BOMBA ROTOR',
       1.0,
       2695000.0,
       19.0,
       2695000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yARUzSkbiU4zufFiuxbIh1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELEMENTO ELÁSTICO DE ACOPLE CENTAFLEX PARA BOMBA ROTOR',
       1.0,
       3844000.0,
       19.0,
       3844000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RhtB78-n7-4lYD4n_a5eG8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BANCO HIDRÁULICO DEL MOTOR DEL ROTOR BACKHUS 21.55',
       1.0,
       2999900.0,
       19.0,
       2999900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f6ns-cY0qf46AMMlzMtF_0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       980000.0,
       19.0,
       1960000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pIeH_5dPfb4kUjgFu0Uxe3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       22020000.0,
       19.0,
       22020000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WnW-UdOS2I4xauVPcEe869'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.5X y 17.5X',
       1.0,
       34357400.0,
       19.0,
       34357400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lB82MFYaGj4suq4Xwm-VSc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS',
       5.0,
       227000.0,
       19.0,
       1135000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0kWPC55BKZ45ISIen7h1g5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       11500.0,
       19.0,
       2300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SZz5lpz3zQ4zIR_JVFZsU0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       1800.0,
       19.0,
       540000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SZz5lpz3zQ4zIR_JVFZsU0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08 - BACKHUS 16.30 (ARGO E084-277)',
       1.0,
       2250000.0,
       19.0,
       2250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EK_EspM5t94VaKcUB5D8tb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       243.0,
       11500.0,
       19.0,
       2794500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kmF0Ebv7Z-4ZAu6KTTfyu1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       243.0,
       1800.0,
       19.0,
       437400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kmF0Ebv7Z-4ZAu6KTTfyu1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       243.0,
       1800.0,
       19.0,
       437400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kmF0Ebv7Z-4ZAu6KTTfyu1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE REFRIGERANTE BACKHUS A 50',
       1.0,
       951000.0,
       19.0,
       951000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'g8u4OMwXSO4oyH3owSP6nf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       710000.0,
       19.0,
       1420000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'k1DrfyBaDv46QQ3zVmiho9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR  BACKHUS 16.30',
       1.0,
       20455000.0,
       19.0,
       20455000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LjuY4Y6q3G4OecZ5GQ-078'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       '00365-057-P041',
       1.0,
       1200000.0,
       19.0,
       1200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3ng73TH6qo4giATkF2myoa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       1.0,
       368100.0,
       19.0,
       368100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'r-XMEnrPUb4Ri3lhQy4pP3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VEOLIA B55 - REF. FS1000 -- P551000',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'r-XMEnrPUb4Ri3lhQy4pP3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1985000.0,
       19.0,
       1985000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vmx7iW-1-h4CQbN0MvTsAd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.5X y 17.5X',
       1.0,
       34357400.0,
       19.0,
       34357400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lB82MFYaGj4suq4Xwm-VSc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       1.0,
       10900.0,
       19.0,
       10900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mMCBdnUoKX4r2_wRWgBvLe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 22*3',
       3.0,
       13500.0,
       19.0,
       40500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mMCBdnUoKX4r2_wRWgBvLe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 26*3',
       3.0,
       16200.0,
       19.0,
       48600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mMCBdnUoKX4r2_wRWgBvLe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR  A/C BACKHUS INCL. VÁLVULA DE EXPANSIÓN - BACKHUS 16.55 -- BACKHUS 21.XX',
       1.0,
       3725000.0,
       19.0,
       3725000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9mWacNDijM4PQ8tjbzRv-f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       2.0,
       200900.0,
       19.0,
       401800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'axQC0YHjqy4zanFIw2PZj8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       4.0,
       1074000.0,
       19.0,
       4296000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fVu9BudNXc4Mu6KyfbxcC3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ROTOR BACKHUS A55 (INOX)',
       1.0,
       45500000.0,
       19.0,
       45500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uEI6wGqRag4nMSU5JMe6Ud'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'DISPLAY HMI BACKHUS A55',
       1.0,
       15150000.0,
       19.0,
       15150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'M4NH4BsCdQ47UglI2QnBuf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       7875000.0,
       19.0,
       7875000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EwLEkQmJi64YUdkdkVD-Qe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       300.0,
       11500.0,
       19.0,
       3450000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jEQ5ru9Mvd4cadFrf6zD_6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       1800.0,
       19.0,
       540000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jEQ5ru9Mvd4cadFrf6zD_6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       1700.0,
       19.0,
       510000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jEQ5ru9Mvd4cadFrf6zD_6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9940320.0,
       19.0,
       9940320.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CwIjG1JKrb4o6Kg9b9xc07'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       1.0,
       3580500.0,
       19.0,
       3580500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WIPp8un7iP4Ku1HcnmC0Oa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9940320.0,
       19.0,
       9940320.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CwIjG1JKrb4o6Kg9b9xc07'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2280000.0,
       19.0,
       2280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H8wrWHpS-Z4gqAySfmwdv0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS S90R250 - REF. 62.01.058',
       1.0,
       60349150.0,
       19.0,
       60349150.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gWy0HDyKQ-4A6VCeEJ3tM6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FUENTE TRANSFORMADOR 240VAC 1-PHASE 240W - 24VDC 10A',
       1.0,
       6840000.0,
       19.0,
       6840000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PFRMNW6cOX48qd_nKHETQe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA REGULADORA DE PRESION DE FILTRO COMBUSTIBLE',
       1.0,
       2050300.0,
       19.0,
       2050300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0cbCEl-oRx4U2E45aucA79'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       452100.0,
       19.0,
       904200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CpVUTzwlWN4jaSuwQMxxv5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       100.0,
       11500.0,
       19.0,
       1150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vng5B7QsAd47U2qLQZ0dib'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       27607000.0,
       19.0,
       27607000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PRm6i433UC42qtb_kezH23'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE RADIADOR BACKHUS SERIE 21.XX',
       1.0,
       22430100.0,
       19.0,
       22430100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sRkOMU7G2z4sinR3Kuu5N3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pEjNhkX-e74SiDOazT7xa9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       11500.0,
       19.0,
       2300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'x4UAZLP24e49eBBqpaGr29'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2990000.0,
       19.0,
       2990000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yfRe8am3yV4aeD2ELVDZed'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YqpyObICHT40amZ_H_5BD4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1985000.0,
       19.0,
       1985000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ukgztM2v4E4farjSygPKwf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       100.0,
       105580.0,
       19.0,
       10558000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0RQr5bHcLK4TAfAyMWt-a6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6260930.0,
       19.0,
       12521860.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LF8M7fQyoi4hmNxthqi0yf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PISTON PARA MOTOR ROTOR BACKHUS',
       5.0,
       2090000.0,
       19.0,
       10450000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VmsNuUIdn44ua7dLWjiHZf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PISTON PAD PARA MOTOR ROTOR BACKHUS',
       5.0,
       2989637.0,
       19.0,
       14948185.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GKfRu-byUl4eaJndHWBxC4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO - REF. 31.06.012 (REF 22296415N)',
       3.0,
       555700.0,
       19.0,
       1667100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HQfaKg9cTz4KeAIweGovzc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO - REF. 31.19.768',
       3.0,
       570700.0,
       19.0,
       1712100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HQfaKg9cTz4KeAIweGovzc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VEOLIA B55 - REF. FS1000 -- P551000',
       3.0,
       188100.0,
       19.0,
       564300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HQfaKg9cTz4KeAIweGovzc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JUNTA ROTATIVA - BACKHUS HD 90 20 S - BACKHUS 16.XX - BACKHUS 17.XX',
       2.0,
       9800000.0,
       19.0,
       19600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vbOSUeNOKo4c6TUfn9tAv1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       452100.0,
       19.0,
       904200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Lejfx4gyBX46akpSEqUPSe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       567000.0,
       19.0,
       1701000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2zjvnZ4APF4EUQgoylVpN0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       1.0,
       1266500.0,
       19.0,
       1266500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '6EYr1XAkJj4wU91lw5yXad'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       567000.0,
       19.0,
       1701000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eXuRnfZLha4-EWaX2Ofm98'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS - TORNILLO M12 x 60 GRADO 8',
       10.0,
       3000.0,
       19.0,
       30000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TJyTMKD58N4q6JGsdEFR7a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN - REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24',
       1.0,
       911200.0,
       19.0,
       911200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zLKn0qkS0Y4ie35X4vWP51'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DEUTSCH - HYDRAFORCE REF. SV08-20-0-N-DR24',
       1.0,
       1219700.0,
       19.0,
       1219700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zLKn0qkS0Y4ie35X4vWP51'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA DE PYPASS',
       1.0,
       1087200.0,
       19.0,
       1087200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zLKn0qkS0Y4ie35X4vWP51'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       16158432.0,
       19.0,
       16158432.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VbyCn38BnF4hAOmKWxWezd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       1.0,
       837800.0,
       19.0,
       837800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UFJJgnlb5s47Ygsl5Uzra7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       1.0,
       3232900.0,
       19.0,
       3232900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UFJJgnlb5s47Ygsl5Uzra7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORUGA DE CAUCHO BACKHUS 16.30',
       2.0,
       3555000.0,
       19.0,
       7110000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cedxiYYr074reQ6hb2ogF0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       456700.0,
       19.0,
       456700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KyS0qrZKQL41AusST-7CK5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE RADIADOR ROTEKO',
       1.0,
       3792700.0,
       19.0,
       3792700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tFJY2QP8QP4cMlq2amvo10'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM ROTEKO',
       1.0,
       6760900.0,
       19.0,
       6760900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tFJY2QP8QP4cMlq2amvo10'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9940320.0,
       19.0,
       9940320.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CwIjG1JKrb4o6Kg9b9xc07'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS (CAN) - BACKHUS 21.XX - BACKHUS A5X',
       1.0,
       9963552.0,
       19.0,
       9963552.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nP2ZdVfo3L4CyPje7_35ba'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS',
       10.0,
       3000.0,
       19.0,
       30000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AAvlZxTmw342Uflp-AUp43'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0724-08 - BACKHUS 16.30 (ARGO E084-277)',
       1.0,
       679750.0,
       19.0,
       679750.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpaUq2o_7s4Uyosp0bjwEd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       2.0,
       7323750.0,
       19.0,
       14647500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'iuc14gejp44pI-KDdR5lZc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       16.0,
       232400.0,
       19.0,
       3718400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4lNed4Y3No4gU5Ubz18u37'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       16.0,
       232400.0,
       19.0,
       3718400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4lNed4Y3No4gU5Ubz18u37'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       22.0,
       408700.0,
       19.0,
       8991400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4lNed4Y3No4gU5Ubz18u37'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6500000.0,
       19.0,
       6500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ch41dAnhWs4zmykd0B57s2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       11500.0,
       19.0,
       2300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bwcckniUS84xELdDL-MVd0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       1800.0,
       19.0,
       540000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bwcckniUS84xELdDL-MVd0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACOPLE BOMBA DE TRASLACION PTO - MOTOR CUMMINS BACKHUS A55 1335',
       2.0,
       5235000.0,
       19.0,
       10470000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kBlE1rKMnN4IEJFGdNcZx7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACION BACKHUS A55 1335',
       2.0,
       21473000.0,
       19.0,
       42946000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kBlE1rKMnN4IEJFGdNcZx7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA/MOTOR',
       4.0,
       703000.0,
       19.0,
       2812000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rHp3I1WZiD4oqpzoswG1X5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       55.0,
       105580.0,
       19.0,
       5806900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0RQr5bHcLK4TAfAyMWt-a6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       300.0,
       1000.0,
       19.0,
       300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WroEz9dGo4e22DNbHqVZ3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       300.0,
       1800.0,
       19.0,
       540000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WroEz9dGo4e22DNbHqVZ3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       40.0,
       121500.0,
       19.0,
       4860000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WroEz9dGo4e22DNbHqVZ3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       20411300.0,
       19.0,
       20411300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WroEz9dGo4e22DNbHqVZ3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS 17.50',
       1.0,
       29673800.0,
       19.0,
       29673800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WroEz9dGo4e22DNbHqVZ3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JUNTA ROTATIVA - BACKHUS HD 90 20 S - BACKHUS 16.XX - BACKHUS 17.XX',
       2.0,
       9800000.0,
       19.0,
       19600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '47QJPAstVm4t25JU3roBF4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       2.0,
       413300.0,
       19.0,
       826600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DmcB2wYtU34WmRl35JPfr5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9014400.0,
       19.0,
       9014400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FnHuPk-XW64GUqJnpg4Z05'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PLATINA DE REFUERZO PARA ZAPATA DE 250MM',
       72.0,
       60900.0,
       19.0,
       4384800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       7100600.0,
       19.0,
       14201200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1745000.0,
       19.0,
       3490000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       10.0,
       616900.0,
       19.0,
       6169000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1736000.0,
       19.0,
       3472000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       1000.0,
       19.0,
       288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       1700.0,
       19.0,
       489600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YpLSFSE_tk4ZuTe4pijlga'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PLATINA DE REFUERZO PARA ZAPATA DE 250MM',
       72.0,
       60900.0,
       19.0,
       4384800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       7100600.0,
       19.0,
       14201200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1745000.0,
       19.0,
       3490000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       10.0,
       616900.0,
       19.0,
       6169000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1736000.0,
       19.0,
       3472000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       1000.0,
       19.0,
       288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       1700.0,
       19.0,
       489600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-rDY7xl_o5442WjvRn-8y1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       23465950.0,
       19.0,
       23465950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VbkKOUZGgg4jYWo8vWERBe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       1.0,
       819700.0,
       19.0,
       819700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VbkKOUZGgg4jYWo8vWERBe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE INYECCION DE CONCENTRADO',
       1.0,
       1512200.0,
       19.0,
       1512200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VbkKOUZGgg4jYWo8vWERBe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       4.0,
       1085000.0,
       19.0,
       4340000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rC0IWb2BYB4GMJYAOhub59'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       105.0,
       130000.0,
       19.0,
       13650000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rC0IWb2BYB4GMJYAOhub59'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       1.0,
       445000.0,
       19.0,
       445000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rC0IWb2BYB4GMJYAOhub59'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS S90R250 - REF. 62.01.058',
       1.0,
       69281931.0,
       19.0,
       69281931.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '6BiGEpvzne4HMbwioSCbjf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       456000.0,
       19.0,
       912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lhqPWCYijV4JYhAu-Q6AS9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL MANUAL TAMBOR DE MAGUERA',
       1.0,
       2564680.0,
       19.0,
       2564680.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G0UvhreG-k46AOVoNoHtZ2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       918200.0,
       19.0,
       918200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1bElkbD8AQ4tYCzUF26-4a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       56.0,
       121500.0,
       19.0,
       6804000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Nyrzz0gcFI4GUtxIw2pPL2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA SERIE A',
       2.0,
       622900.0,
       19.0,
       1245800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XA1kNgb2Lw4vEVyWg4X8I6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA SERIE A',
       2.0,
       745800.0,
       19.0,
       1491600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XA1kNgb2Lw4vEVyWg4X8I6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR ELEVADOR COMPUERTA BACKHUS - Elobau 145000AE01',
       4.0,
       289100.0,
       19.0,
       1156400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XA1kNgb2Lw4vEVyWg4X8I6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL PALA-GUIA BACKHUS A5X',
       1.0,
       6875200.0,
       19.0,
       6875200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XA1kNgb2Lw4vEVyWg4X8I6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       20411300.0,
       19.0,
       20411300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zMC9QkP7Jf4JI_Xm49taU2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       4.0,
       1268500.0,
       19.0,
       5074000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ITl8Ha2bV94uA5pvw9-oge'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       1.0,
       723000.0,
       19.0,
       723000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TANQUE DE EXPANSION DE REFRIGERANTE BACKHUS A55 - BACKHUS A55 1164 - A55 1105 REF. 3886263',
       1.0,
       3245900.0,
       19.0,
       3245900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_ytwGjDQH64HUhW3s0eVYa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - MIRILLA - REF. FSK-127-2.4/O/-/12/SES - BACKHUS 21.XX',
       2.0,
       2550000.0,
       19.0,
       5100000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'D53eIS4loc4vmrwClufcE4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 43 ESLABONES PARA VOLTEADORA BACKHUS SERIE 21.43 969',
       1.0,
       8606045.0,
       19.0,
       8606045.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jSJIYmPX8w42uekVTBSYY3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       344.0,
       1500.0,
       19.0,
       516000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FqFxCH_vlg4xe3CsKcsPRa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       344.0,
       2300.0,
       19.0,
       791200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FqFxCH_vlg4xe3CsKcsPRa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORUGA DE CAUCHO BACKHUS 16.36',
       1,
       7220900.0,
       19.0,
       7220900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sA4PgzTXXO4ia574IA7lwa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       1.0,
       1074000.0,
       19.0,
       1074000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GGZiSWm8i24DQt5AZdHGs6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIRECTO M12 4P (MACHO) - REF. 7000-12481-0000000',
       4.0,
       336900.0,
       19.0,
       1347600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'i9C2lledFL44yM3TvpRBVc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       357500.0,
       19.0,
       715000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'i9C2lledFL44yM3TvpRBVc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIRECTO M12 4P (HEMBRA) - REF. 7000-12601-0000000',
       4.0,
       349000.0,
       19.0,
       1396000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'i9C2lledFL44yM3TvpRBVc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALTERNADOR DE MOTOR VOLVO (24V 130A) - REMANUFACTURADO',
       1.0,
       3534000.0,
       19.0,
       3534000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OlIHFAJ5DZ4IQyKlghJuE5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'iOCZF3EljO4P2-CtO4dI60'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       1268500.0,
       19.0,
       2537000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ITl8Ha2bV94uA5pvw9-oge'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIRECTO M12 4P (MACHO) - REF. 7000-12481-0000000',
       1.0,
       336900.0,
       19.0,
       336900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XxdPo99O0g4JeFeN9amzK1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       357600.0,
       19.0,
       357600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XxdPo99O0g4JeFeN9amzK1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIRECTO M12 4P (HEMBRA) - REF. 7000-12601-0000000',
       1.0,
       349000.0,
       19.0,
       349000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XxdPo99O0g4JeFeN9amzK1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       307950.0,
       19.0,
       923850.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       1,
       837800.0,
       19.0,
       837800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VGgN0uBlm-43ijuaB-LF44'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kgpMw52DcI46ixfLBcAde1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6850000.0,
       19.0,
       6850000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZvLVVEc2pk4g63njqNF3I9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       2.0,
       357600.0,
       19.0,
       715200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Z7mQoB_5p_4DEeitBjJgB4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DIN - REF. ROX1-042D21 / 24V',
       1.0,
       1691900.0,
       19.0,
       1691900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fAP_A7lfYG4DI7xiyqdp39'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN - REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24',
       1.0,
       912000.0,
       19.0,
       912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fAP_A7lfYG4DI7xiyqdp39'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       357600.0,
       19.0,
       357600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jw_LCAXyRW4huxxjsgNrya'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       1.0,
       357600.0,
       19.0,
       357600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jw_LCAXyRW4huxxjsgNrya'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR ARO DEL VENTILADOR IMPULSOR (MOTOR VOLVO)',
       1.0,
       1890600.0,
       19.0,
       1890600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CAPUCHÓN DE FILTRO DE COMBUSTIBLE DE MOTOR VOLVO',
       1.0,
       307200.0,
       19.0,
       307200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE VACÍO DE AIRE - REF. 34.99.013',
       1.0,
       558800.0,
       19.0,
       558800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE FILTRO DE ACEITE DE MOTOR VOLVO',
       1.0,
       569000.0,
       19.0,
       569000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 300MM REFORZADA PARA CADENA BACKHUS',
       72.0,
       254000.0,
       19.0,
       18288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       7100600.0,
       19.0,
       14201200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       2165000.0,
       19.0,
       4330000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       796300.0,
       19.0,
       9555600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1888000.0,
       19.0,
       3776000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       1000.0,
       19.0,
       288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       1700.0,
       19.0,
       489600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mObuPb0VJv4ryHwpiuGD1c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       27607000.0,
       19.0,
       27607000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE ACEITE DE MOTOR VOLVO - REF. 31.99.020',
       1.0,
       1972700.0,
       19.0,
       1972700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TOMA DE FUERZA PARA BOMBA DE TRASLACIÓN BACKHUS A55 1164 INCL. 31.99.389',
       1,
       51401800.0,
       19.0,
       51401800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'F0KoDgtE4w456NWp5eb5-1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TOMA DE FUERZA PARA BOMBA DE RADIADOR BACKHUS A55 1164',
       1,
       18170000.0,
       19.0,
       18170000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '81lhhmXGDK4HaiRRmugs8b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS (CAN) - BACKHUS 21.XX - BACKHUS A5X',
       1.0,
       9917800.0,
       19.0,
       9917800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qeK9bUdvgz4r2aKB_4b4m5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       2.0,
       263400.0,
       19.0,
       526800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR ELEVADOR COMPUERTA BACKHUS - Elobau 145000AE01',
       4.0,
       164300.0,
       19.0,
       657200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM BACKHUS A55 (VOLVO)',
       1.0,
       10010000.0,
       19.0,
       10010000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE RADIADOR BACKHUS A55 1164',
       1.0,
       5591400.0,
       19.0,
       5591400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ROTOR BACKHUS SMA2200',
       1.0,
       100838200.0,
       19.0,
       100838200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUR50ip98I4SM6DRPpc3_5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS A5X',
       1.0,
       12096500.0,
       19.0,
       12096500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR PALA-GUIA BACKHUS A5X - INCL. REF. 63.25.10M-1344 (SOLO ACTUADOR)',
       2.0,
       2942200.0,
       19.0,
       5884400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR TAPA TRASERA BACKHUS A5X - INCL. REF. 63.25.30P-1549 (SOLO ACTUADOR)',
       2.0,
       2623500.0,
       19.0,
       5247000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR ELECTRICO LINEAL BACKHUS A5X',
       1.0,
       9423700.0,
       19.0,
       9423700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR GIRAR PALA-GUIA BACKHUS A5X - INCL. REF. 63.30.02M-1344 (SOLO ACTUADOR)',
       2.0,
       3068500.0,
       19.0,
       6137000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR ROTOR BACKHUS A5X - REF. 63.30.10F-1344 / REF. 63.30.10P-1549-9005',
       2.0,
       3059100.0,
       19.0,
       6118200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE ENFRIAMIENTO DE BOMBA DE ROTOR S90R250',
       1.0,
       19272200.0,
       19.0,
       19272200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS A5X',
       1.0,
       17852900.0,
       19.0,
       17852900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       '68.06.10H-1210',
       1.0,
       329000.0,
       19.0,
       329000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE REFRIGERANTE - BACKHUS A55 1164 (VOLVO)',
       1,
       22257300.0,
       19.0,
       22257300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yPbmAO3iB54OMntskcsFt2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ASPAS PARA VENTILADOR DE RADIADOR DE ACEITE HIDRAULICO BACKHUS A5X',
       1,
       5396100.0,
       19.0,
       5396100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8-GB85othU4bqGTiQpFAg0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       532000.0,
       19.0,
       532000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT REPARACIÓN MOTOR DIÉSEL',
       1.0,
       70701200.0,
       19.0,
       70701200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1wooyJw0oo4iaLivezBaL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1,
       357600.0,
       19.0,
       357600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CL4_eFeie94ayOTfbSG7pc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL MOTORES DE TRASLACION DE TAMBOR DE MANGUERA',
       1.0,
       8508570.0,
       19.0,
       8508570.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IVZPAxKfUy4jeG-6ASvt65'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       456000.0,
       19.0,
       912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lhqPWCYijV4JYhAu-Q6AS9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9469400.0,
       19.0,
       9469400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OlRHwDIQz34YytEmYjbze4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       4.0,
       1835000.0,
       19.0,
       7340000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NMPZHgjexa4hUezkQF2HDd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4 ENSAMBLE - BACKHUS 21.55 - AXX (11.05.027 + ACCESORIOS) SUST. A REF. 11.05.00M-E174',
       2.0,
       4188600.0,
       19.0,
       8377200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NMPZHgjexa4hUezkQF2HDd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       2.0,
       490800.0,
       19.0,
       981600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DE CILINDRO USADO TALADRO',
       16.0,
       306700.0,
       19.0,
       4907200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL SPROCKET USADO TALADRO',
       8.0,
       399200.0,
       19.0,
       3193600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BUJE PARA MESA DE PERFORACION DML',
       1.0,
       2552600.0,
       19.0,
       2552600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POSIPIN  AGUJERO 3/8" X PUNTA DE 3/8"',
       60.0,
       82000.0,
       19.0,
       4920000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR BOMPER STOCK',
       16.0,
       457600.0,
       19.0,
       7321600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1DdX8usTea4uIyUaATWgRf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       8.0,
       1085000.0,
       19.0,
       8680000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rC0IWb2BYB4GMJYAOhub59'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000',
       4.0,
       1243500.0,
       19.0,
       4974000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gXCAmBdM7b44YzAlPzrSL6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       2.0,
       445000.0,
       19.0,
       890000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rC0IWb2BYB4GMJYAOhub59'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VÁLVULA DE CORTE DE COMBUSTIBLEBACHKUS 17.XX (CUMMINS)',
       1,
       3754000.0,
       19.0,
       3754000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P9Fztcigx_4j2ASJcty8e2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       2.0,
       1080000.0,
       19.0,
       2160000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ARgfsskhl54AA4L166krAa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COMPRESOR DE A/C - SANDEN',
       1.0,
       3630700.0,
       19.0,
       3630700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_tEwKZgj5K42QKEKkZIloc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       1268500.0,
       19.0,
       2537000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P3zAKCo5yh4SQhS3tdZJJ5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2480000.0,
       19.0,
       2480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nOFpjfQQDO4R6aDus5ClD9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. D070 BASCULANTE',
       1.0,
       1543800.0,
       19.0,
       1543800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l5BWOWlu_74Kme0adJ70k4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C026 PLACA VALVULAS',
       1.0,
       808500.0,
       19.0,
       808500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l5BWOWlu_74Kme0adJ70k4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C025 PLACA VALVULAS',
       1.0,
       808500.0,
       19.0,
       808500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l5BWOWlu_74Kme0adJ70k4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C010 GRUPO DE PRESION',
       1.0,
       5422700.0,
       19.0,
       5422700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l5BWOWlu_74Kme0adJ70k4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C010 GRUPO DE PRESION',
       1.0,
       5422700.0,
       19.0,
       5422700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l5BWOWlu_74Kme0adJ70k4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       6.0,
       10900.0,
       19.0,
       65400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j8AnMjv6yS4tE4Io5SE771'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2480000.0,
       19.0,
       2480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j8AnMjv6yS4tE4Io5SE771'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE REFRIGERANTE MOTOR VOLVO - SUST. A REF. 3801872 INCL. REF. 21795852',
       1.0,
       5735900.0,
       19.0,
       5735900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bDJu4XlRjv4da5d2KuUEWe'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       146.0,
       11500.0,
       19.0,
       1679000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9PB-T_4yUz45isMBRv4cHc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       146.0,
       1800.0,
       19.0,
       262800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9PB-T_4yUz45isMBRv4cHc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       232500.0,
       19.0,
       1395000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j6l3AfSjDH4YIoYj73HLJ4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       48.0,
       185700.0,
       19.0,
       8913600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j6l3AfSjDH4YIoYj73HLJ4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       232500.0,
       19.0,
       1395000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j6l3AfSjDH4YIoYj73HLJ4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       12.0,
       408700.0,
       19.0,
       4904400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j6l3AfSjDH4YIoYj73HLJ4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       2.0,
       1080000.0,
       19.0,
       2160000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CwrNDXX6SI44mRizJpplq6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       4.0,
       780200.0,
       19.0,
       3120800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_KuzBFf7PL4KM05C5uADI6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YIBn6k2vJx45U5ArODMR61'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'X1m6zFuqrL4w2LMu_3e4i9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM SIN REFUERZO PARA CADENA BACKHUS',
       10.0,
       274300.0,
       19.0,
       2743000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       7890000.0,
       19.0,
       15780000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1868000.0,
       19.0,
       3736000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       14.0,
       686000.0,
       19.0,
       9604000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       310.0,
       1500.0,
       19.0,
       465000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       310.0,
       2300.0,
       19.0,
       713000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       280.0,
       11500.0,
       19.0,
       3220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALTERNADOR DELCOP REMY 24V/70A',
       1.0,
       5759000.0,
       19.0,
       5759000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS 17.5X - REF. 46.E5.810M-1316',
       1.0,
       15132900.0,
       19.0,
       15132900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS - TORNILLO M12 x 60 GRADO 8',
       65.0,
       8500.0,
       19.0,
       552500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       1800.0,
       19.0,
       144000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ROTOR BACKHUS XX.50 (ACERO AL CARBONO)',
       1.0,
       45500000.0,
       19.0,
       45500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ohl7STrTaV4KYEshL4dr2a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM ROTEKO',
       1.0,
       6770900.0,
       19.0,
       6770900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vubOzFy91a4_IaQ8vv20Xc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T04 ENSAMBLE VÁLVULA SCR - PRESION 300 BAR',
       4.0,
       377700.0,
       19.0,
       1510800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GTEeti1edw4C6pa93OCD0a'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       11500.0,
       19.0,
       2300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Vj4RLQQ4u04yU9Qi4USo49'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       2400.0,
       19.0,
       480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Vj4RLQQ4u04yU9Qi4USo49'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       156.0,
       11500.0,
       19.0,
       1794000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eWudVukzM54qmWwvszwLmc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       1800.0,
       19.0,
       360000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eWudVukzM54qmWwvszwLmc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS A55 REF. H1P250',
       1.0,
       96565000.0,
       19.0,
       96565000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CBrKFoB9Hp4eEt2qdcYLa5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       156.0,
       2800.0,
       19.0,
       436800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tJHC3FdsRY46ixS1s_2A84'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'S90R250 POS. M9 SERVOVALVULA ELECTRICA PCP MCV116G4201',
       1.0,
       6170300.0,
       19.0,
       6170300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f-5FGT0c6g4QiTBiWxkAP8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9469400.0,
       19.0,
       9469400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9LMH0WcVq_4HiGzzNpmVv5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       360.0,
       15400.0,
       19.0,
       5544000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AM3S0l0SAc4gQlHv2qrfjb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       360.0,
       2400.0,
       19.0,
       864000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AM3S0l0SAc4gQlHv2qrfjb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       360.0,
       2400.0,
       19.0,
       864000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AM3S0l0SAc4gQlHv2qrfjb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       2.0,
       780200.0,
       19.0,
       1560400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DYA9M_OM3d4C2pQckZG767'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       9469400.0,
       19.0,
       9469400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xmtYe8emfd4MYYHMvZHCYa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A84ecqOyGL46URjAZHvkve'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A84ecqOyGL46URjAZHvkve'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       2165000.0,
       19.0,
       4330000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mPHfjbYIUT4zUlER_6p7B6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6850000.0,
       19.0,
       13700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mPHfjbYIUT4zUlER_6p7B6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA ANTIRETORNO ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. CXDA-XFN -- (MANIFOLD ROTOR)',
       1.0,
       394600.0,
       19.0,
       394600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UG1-bCHwQs4CQR_iPwPGp7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA DE PRESION ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. DPBA-LDN -- (MANIFOLD ROTOR)',
       1.0,
       1254600.0,
       19.0,
       1254600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UG1-bCHwQs4CQR_iPwPGp7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wrOL7Ftj1A44M4dGuY45yd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 150-50',
       3.0,
       1080000.0,
       19.0,
       3240000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CwrNDXX6SI44mRizJpplq6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVENTILADOR A/C 24V ROTEKO R55.2',
       2.0,
       1250000.0,
       19.0,
       2500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gqgYgNSR4Z4lYxdu5UEcc5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR PIN MASTER PARA CADENA B1',
       4.0,
       239500.0,
       19.0,
       958000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_cOgW7Ulq14fqmexRi7448'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       4.0,
       181000.0,
       19.0,
       724000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yS-gujsKXA4uuWGFpVNfc6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       48.0,
       140300.0,
       19.0,
       6734400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yS-gujsKXA4uuWGFpVNfc6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       4.0,
       181000.0,
       19.0,
       724000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yS-gujsKXA4uuWGFpVNfc6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       327000.0,
       19.0,
       3924000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yS-gujsKXA4uuWGFpVNfc6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM BACKHUS 16.5X - REF. PRN 26+11 D SC 37 G',
       1.0,
       6212200.0,
       19.0,
       6212200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'snmr4ddRfO49UAihfgG3Ub'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE VENTILADOR SERIE 16',
       1.0,
       5840500.0,
       19.0,
       5840500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'snmr4ddRfO49UAihfgG3Ub'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE 16 & 17',
       2.0,
       426000.0,
       19.0,
       852000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jgN9i5ndce4GYhb-PS8q3b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       2.0,
       837900.0,
       19.0,
       1675800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Eie6ZXjrEy4fq_lLH8Hved'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR BACKHUS 16.30 - REF. A323',
       1.0,
       67252.0,
       19.0,
       67252.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vQrHylUKi-4caNNXsAZMS4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE BACKHUS 16.30 - REF. A3726 - A292',
       1.0,
       53268.0,
       19.0,
       53268.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vQrHylUKi-4caNNXsAZMS4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS 16.30 - REF. RS3703 - REF. DA4772',
       1.0,
       132204.0,
       19.0,
       132204.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vQrHylUKi-4caNNXsAZMS4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS 16.30 - REF. RS3988 - REF. DA2772',
       1.0,
       122452.0,
       19.0,
       122452.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vQrHylUKi-4caNNXsAZMS4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EdGAtcC36e4mMpWgj6_Srb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NSkz1Es2vK48iA1HJ0fr70'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       20.0,
       157100.0,
       19.0,
       3142000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BjpHPF9E2_4YmTj3MCLVna'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       20.0,
       157100.0,
       19.0,
       3142000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BjpHPF9E2_4YmTj3MCLVna'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       30.0,
       327000.0,
       19.0,
       9810000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BjpHPF9E2_4YmTj3MCLVna'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       616900.0,
       19.0,
       7402800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FhTguGfYXp4sMwg5PUtiF7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FhTguGfYXp4sMwg5PUtiF7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE MANDO DE MOTOR VOLVO (RELÉ) - REF. 21918597',
       1.0,
       1536000.0,
       19.0,
       1536000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dg6cWVOEM64A2zlQ0md4_9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C026 PLACA VALVULAS',
       1.0,
       1076600.0,
       19.0,
       1076600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Js7uZJLNru4HQ46_jdHtZ7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C025 PLACA VALVULAS',
       1.0,
       1076600.0,
       19.0,
       1076600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Js7uZJLNru4HQ46_jdHtZ7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE CORTO PARA MOTOR VOLVO',
       1.0,
       67400000.0,
       19.0,
       67400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T01VVgIKVD4SiaRiiT2SJ5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE REFRIGERANTE PARA MOTOR VOLVO',
       1.0,
       397000.0,
       19.0,
       397000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-kp370IgSh4YQGP_UQYKqa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DE ALTERNADOR PARA MOTOR VOLVO',
       1.0,
       299000.0,
       19.0,
       299000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-kp370IgSh4YQGP_UQYKqa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DE SENSOR DE TEMPERATURA DE REFRIGERANTE PARA MOTOR VOLVO',
       1.0,
       179000.0,
       19.0,
       179000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '-kp370IgSh4YQGP_UQYKqa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ARRANQUE DE MOTOR VOLVO INCL. 22001411 & 23480638',
       1,
       8501800.0,
       19.0,
       8501800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALTERNADOR DE MOTOR VOLVO',
       1,
       7702100.0,
       19.0,
       7702100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yteDeDHaul43eoOZtjrva4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT REPARACIÓN BOMBA ROTOR',
       1,
       59173700.0,
       19.0,
       59173700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE REFRIGERANTE - BACKHUS A55 1164 (VOLVO)',
       1,
       58261400.0,
       19.0,
       58261400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT REPARACIÓN MOTOR ROTOR',
       1,
       56209500.0,
       19.0,
       56209500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT REPARACIÓN BOMBA TRASLACIÓN',
       1,
       35615700.0,
       19.0,
       35615700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zVkaPyHJfA4TqIG7vKE6P3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE 16 & 17',
       2.0,
       426000.0,
       19.0,
       852000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jgN9i5ndce4GYhb-PS8q3b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'H1T045 POS. C010 GRUPO DE PRESION',
       1.0,
       5422700.0,
       19.0,
       5422700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qX67orMk0iZzr57V0NYgNC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       150.0,
       126000.0,
       19.0,
       18900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMDkzlvU1i4FeuVhh7UnQd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       6.0,
       10900.0,
       19.0,
       65400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'b86WXua0ySeSUrX3daZ3az'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 22*3',
       7.0,
       13500.0,
       19.0,
       94500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'b86WXua0ySeSUrX3daZ3az'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       1.0,
       735000.0,
       19.0,
       735000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'p4RBfXtWpsVckkQLx51joK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESLABÓN PARA CADENA B1 (ENSAMBLADO)',
       6.0,
       230800.0,
       19.0,
       1384800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P3MVm1rOdOmdckGuXHvaFy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO AVELLANADO M20x40',
       20.0,
       21400.0,
       19.0,
       428000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kFFUs1ezGhMQe95KVjmKU8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       1.0,
       1268500.0,
       19.0,
       1268500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P3zAKCo5yh4SQhS3tdZJJ5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 26*3',
       9.0,
       16200.0,
       19.0,
       145800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IWactPUhAFMrImSbqrwHVp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T6sVyTt4XhoTFqxmGMrPks'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR DE ALARMAS Y ESTADO DE MOTOR BACKHUS 16.30 828',
       1.0,
       4154800.0,
       19.0,
       4154800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vPt9KekTZgfja36nDY5h85'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       50.0,
       126000.0,
       19.0,
       6300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gTv3PqX9oY42Id1GIg_11d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE RETORNO DE ACEITE - BACKHUS AXX',
       1.0,
       436400.0,
       19.0,
       436400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'By68Gsdvz9OThYNwZ1Q5qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE SUCCIÓN DE ACEITE - SUCO REF. 0110-40402-1-014 -- (0.1 - 1 BAR) -- DEUTSCH DT04-2P -- NBR SEAL -- M12x1.5',
       1.0,
       329000.0,
       19.0,
       329000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'By68Gsdvz9OThYNwZ1Q5qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN MOTOR RADIADOR',
       1.0,
       1072600.0,
       19.0,
       1072600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'By68Gsdvz9OThYNwZ1Q5qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE TRASLACIÓN BACKHUS SERIE A - HYDAC HDA 844K-A-0400-000',
       1.0,
       1222400.0,
       19.0,
       1222400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'By68Gsdvz9OThYNwZ1Q5qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE RADIADOR BACKHUS - REF. SNP 3/33 D SC07 G - A55 1335 - A38 1665',
       1.0,
       6602500.0,
       19.0,
       6602500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'By68Gsdvz9OThYNwZ1Q5qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACOPLE CENTAFLEX PARA BOMBA ROTOR',
       1.0,
       5576200.0,
       19.0,
       5576200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4wNNAR7s1kxmxhEFQ8Sj7X'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DE CILINDRO USADO TALADRO',
       16.0,
       306700.0,
       19.0,
       4907200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PLACA USADO EN CAMION CATERPILLAR 793',
       8.0,
       443000.0,
       19.0,
       3544000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POSIPIN CABLE CAL 2/0 TMÑ PIN 1/2" AGUJ 1/2"',
       60.0,
       82000.0,
       19.0,
       4920000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'GUARDA PARA CARDAN',
       8.0,
       480000.0,
       19.0,
       3840000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       1.0,
       445000.0,
       19.0,
       445000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       2.0,
       490800.0,
       19.0,
       981600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       1.0,
       445000.0,
       19.0,
       445000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR USADO EN TALADRO INGERSOL RAND',
       16.0,
       217500.0,
       19.0,
       3480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PRESION THRUST WASHER USADO TALADRO',
       10.0,
       165000.0,
       19.0,
       1650000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MALLA CON AGUJEROS DE 3/4", PARA MUESTRADORES JBL DE LA PLATA 1',
       2.0,
       1140000.0,
       19.0,
       2280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL BRAZO ESTABILIZADOR',
       5.0,
       836900.0,
       19.0,
       4184500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL BRAZO ESTABILIZADOR',
       5.0,
       836900.0,
       19.0,
       4184500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CUERPO FIJACION DE 1/2"',
       60.0,
       82000.0,
       19.0,
       4920000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOTONERA DE 4 SELECTORES BACKHUS A',
       1.0,
       2581150.0,
       19.0,
       2581150.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xZKMrHBEWmj1d6yjQQBfDN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       2.0,
       780400.0,
       19.0,
       1560800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'g6JMWnngtWe1WmWopL6DjZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE VACÍO DE AIRE - REF. 34.99.013',
       1.0,
       971756.0,
       19.0,
       971756.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'g6JMWnngtWe1WmWopL6DjZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE TRASLACION SERIE A - VERSIÓN NUEVA -- PROVIDENCIA, RISARALDA, MANUELITA, MAYAGÜEZ - REF. 46.02.165',
       1.0,
       2100922.0,
       19.0,
       2100922.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'g6JMWnngtWe1WmWopL6DjZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7KvjjQYRkZk6mxizf8IRB1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       2400.0,
       19.0,
       480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GU1rC5yuwfIA0njCv2s2KG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       11500.0,
       19.0,
       2300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GU1rC5yuwfIA0njCv2s2KG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       2400.0,
       19.0,
       480000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GU1rC5yuwfIA0njCv2s2KG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       343000.0,
       19.0,
       4116000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9iMAGhGs8XAQexquu1xl7K'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       181000.0,
       19.0,
       1086000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9iMAGhGs8XAQexquu1xl7K'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       181000.0,
       19.0,
       1086000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9iMAGhGs8XAQexquu1xl7K'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       1602155.2,
       19.0,
       1602155.20
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rdTIwiY4J4tmUaLmV892Ef'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REGULADOR DE FLUJO 2/2 PARA BLOQUE DE ROTOR A.XX (12 L/MIN) - MANIFOLD ROTOR',
       1.0,
       332300.0,
       19.0,
       332300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZS0F12YXSc6JHWdhZiDttp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       280.0,
       11500.0,
       19.0,
       3220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7KvjjQYRkZk6mxizf8IRB1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       280.0,
       2400.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7KvjjQYRkZk6mxizf8IRB1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 43 ESLABONES PARA VOLTEADORA BACKHUS SERIE 21.43 969',
       1.0,
       8175742.75,
       19.0,
       8175742.75
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j7RlhBG53zrvcg23lG5BcK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       200.0,
       2185.0,
       19.0,
       437000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j7RlhBG53zrvcg23lG5BcK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       200.0,
       1425.0,
       19.0,
       285000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'j7RlhBG53zrvcg23lG5BcK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PLACA USADO EN CAMION CATERPILLAR 793',
       16.0,
       443000.0,
       19.0,
       7088000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q4M8gh4N92Yj3KK17Xo9Sq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POSIPIN CABLE CL 4/0 PIN 1/2"',
       60.0,
       84000.0,
       19.0,
       5040000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OPSpsMCmsvsYJwUx3aWNpJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       70.0,
       154600.0,
       19.0,
       10822000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wUzG2AnTSlJ8pzGpic6WVH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       20.0,
       357300.0,
       19.0,
       7146000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wUzG2AnTSlJ8pzGpic6WVH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS 17.5X - REF. 46.E5.810M-1316',
       1,
       14376255.0,
       19.0,
       14376255.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AvTXelW6ypjpryFEdlAkvN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS A5X',
       1.0,
       22255350.0,
       19.0,
       22255350.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hsHbycHvFuyI1ZURBdKKlc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (HD) CONECTOR DEUTSCH - HYDRAFORCE REF. SV08-25-0-N-DR24',
       1.0,
       1637000.0,
       19.0,
       1637000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pA0P1g6vpFyviPKXNu4Fry'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DEUTSCH - REF. SD2E-A3/H2D21M9',
       1.0,
       912000.0,
       19.0,
       912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pA0P1g6vpFyviPKXNu4Fry'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZdIywZlBF14h8SmN4J3uqh'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FUENTE TRANSFORMADOR 440VAC 3-PHASE 240W - 24VDC 10A - REF. DRT-240-24',
       1.0,
       6840000.0,
       19.0,
       6840000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pA0P1g6vpFyviPKXNu4Fry'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       10.0,
       1085000.0,
       19.0,
       10850000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GvkZJjuVeThIa8gBjxklnS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TANQUE DE AGUA DE LIMPIAPARABRISAS BACKHUS B55',
       1.0,
       720000.0,
       19.0,
       720000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bpAKpwxF6hzMmrSWfUzSQj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TANQUE DE AGUA DE LIMPIAPARABRISAS BACKHUS B55',
       1.0,
       720000.0,
       19.0,
       720000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PmPngK3Rn2c2iudxNSKrBp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RELE (MICRO) 15A BACKHUS A5X - REF. V23074-A2002-A403',
       2.0,
       123000.0,
       19.0,
       246000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9ZZ7fDyaVeoW0ndMFkTEnJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS HD (19 CCM)',
       2.0,
       5053399.0,
       19.0,
       10106798.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8ApNWEAcTEOjZsLRam3mVa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       70.0,
       145000.0,
       19.0,
       10150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jKrPIgqdIlACy2Xw5JITtP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       8.0,
       357300.0,
       19.0,
       2858400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ArBCEcC8p0kBdJLwWR30Wy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       52.0,
       154600.0,
       19.0,
       8039200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ArBCEcC8p0kBdJLwWR30Wy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       146.0,
       11500.0,
       19.0,
       1679000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ArBCEcC8p0kBdJLwWR30Wy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       136.0,
       2400.0,
       19.0,
       326400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ArBCEcC8p0kBdJLwWR30Wy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       136.0,
       2400.0,
       19.0,
       326400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ArBCEcC8p0kBdJLwWR30Wy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 10M - REF. 653-XS2F-M12PVC4A10M',
       2.0,
       460000.0,
       19.0,
       920000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pA0P1g6vpFyviPKXNu4Fry'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE POSICION DE MANGUERA HD - REF. ICS30L50F15POM1E1 (ICB30L50F10POM1)',
       2.0,
       1362000.0,
       19.0,
       2724000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pA0P1g6vpFyviPKXNu4Fry'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESCAPE DE MOTOR VOLVO BACKHUS B55',
       1.0,
       1977000.0,
       19.0,
       1977000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '6Rh1wgN92yXafuRQcM8VzZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESCAPE DE MOTOR VOLVO BACKHUS B55',
       1.0,
       1977000.0,
       19.0,
       1977000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'd2us0nq5iB2pbzmmhm4MAz'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ADeoMfg2mm7gWbLreBxRYC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       360.0,
       2800.0,
       19.0,
       1008000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'K6tsFLzjME1Tfy3lJYF7na'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       360.0,
       15400.0,
       19.0,
       5544000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'K6tsFLzjME1Tfy3lJYF7na'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       360.0,
       2800.0,
       19.0,
       1008000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'K6tsFLzjME1Tfy3lJYF7na'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       40.0,
       157200.0,
       19.0,
       6288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MGFGCWUGpPVdBaehJUsNeZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SOPORTES DE CABINA BACKHUS 21.XX',
       2.0,
       1179500.0,
       19.0,
       2359000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4htGPGVsai4QuYkpo-fnFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE VENTILADOR SERIE 16',
       1.0,
       5840500.0,
       19.0,
       5840500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'U1wtL5ZB6a87khuGw71fnN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM BACKHUS 16.5X - REF. PRN 26+11 D SC 37 G',
       2.0,
       6212200.0,
       19.0,
       12424400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'U1wtL5ZB6a87khuGw71fnN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       2.0,
       499000.0,
       19.0,
       998000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HbxZ9FKLlBH7m6pm776ere'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE DIODOS 6 x 3A (BYPASS) - REF. NR 141 0600 03',
       2.0,
       762000.0,
       19.0,
       1524000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WAoKYzWv7niQwHfRuMc9Ij'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       3.0,
       456000.0,
       19.0,
       1368000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uUEGaZxLfhbAuxmywDxcJg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       456000.0,
       19.0,
       912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uUEGaZxLfhbAuxmywDxcJg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       686000.0,
       19.0,
       8232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4 - BACKHUS 21.55 - AXX',
       2.0,
       1835000.0,
       19.0,
       3670000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       343000.0,
       19.0,
       4116000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       187000.0,
       19.0,
       1122000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       1500.0,
       19.0,
       432000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       40.0,
       157200.0,
       19.0,
       6288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MGFGCWUGpPVdBaehJUsNeZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       6700000.0,
       19.0,
       13400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'u6gYAu1E85bcP1GckLtwqT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       3.0,
       1794416.0,
       19.0,
       5383248.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XD5BQWlfvBCbaqE5MLlRhm'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       1.0,
       499000.0,
       19,
       499000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sAN-BvmoV84hI9WbiOQnT8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS PARA PISTON 3"',
       2.0,
       164200.0,
       19.0,
       328400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'E9LAZOULqJ4oN0CmX3cveW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRAULICO (MIRILLA) BACKHUS 17.XX - REF. FSK-127-2.5/C/-/12',
       1.0,
       1345800.0,
       19.0,
       1345800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEyBX11wWgCfCAOlKU51SV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1262600.0,
       19.0,
       1262600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEyBX11wWgCfCAOlKU51SV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO BIMETALICO 90°C - BACKHUS 16.XX - BACKHUS 17.XX',
       1.0,
       749100.0,
       19.0,
       749100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEyBX11wWgCfCAOlKU51SV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE - BACKHUS 17.5X',
       1.0,
       780600.0,
       19.0,
       780600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEyBX11wWgCfCAOlKU51SV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MANOMETRO DE PRESION DE SUCCION BACKHUS 17.XX',
       1.0,
       264500.0,
       19.0,
       264500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEyBX11wWgCfCAOlKU51SV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       15410520.0,
       19.0,
       30821040.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LsnyXDhWv7MMleJEktnPE1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       2.0,
       780400.0,
       19.0,
       1560800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'knEiiadouw2oRihDOFjfdj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR ESPADA HEMBRA',
       50.0,
       2400.0,
       19.0,
       120000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hOieNWPjX4Aca1mEfK5z4U'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       80.0,
       15400.0,
       19.0,
       1232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       4.0,
       6385000.5,
       19.0,
       25540002.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XxkjWFT2WmcdmZePAzUYtF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS',
       72.0,
       274500.0,
       19.0,
       19764000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XxkjWFT2WmcdmZePAzUYtF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS A55 REF. H1P250',
       1.0,
       65072100.0,
       19.0,
       65072100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ERUdhLEF6cPACpB6DDFVKW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VÁLVULA REF. RVEA-LAN',
       1.0,
       1350000.0,
       19.0,
       1350000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FHtlEWOr0YjXadKLC56QWH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VÁLVULA REGULADORA DE PRESIÓN',
       1.0,
       1123000.0,
       19.0,
       1123000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FHtlEWOr0YjXadKLC56QWH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE TRASLACION SERIE A - VERSIÓN NUEVA -- PROVIDENCIA, RISARALDA, MANUELITA, MAYAGÜEZ - REF. 46.02.165',
       1.0,
       2205968.0,
       19.0,
       2205968.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yMzoIh1fSdSBwxhJGqfdKa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PORTACARRILES (GUÍA INFERIOR DE CADENA) - BACKHUS AXX',
       2.0,
       1322000.0,
       19.0,
       2644000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XIa2A2WS2Lq3cwBVk9DCHY'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (12mm) - NO SE COMERCIALIZA',
       6.0,
       220000.0,
       19.0,
       1320000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TYbk0wlWRBRM25mcF6GXYN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       48.0,
       185000.0,
       19.0,
       8880000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TYbk0wlWRBRM25mcF6GXYN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TANQUE DE EXPANSION DE REFRIGERANTE BACKHUS A55 - BACKHUS A55 1164 - A55 1105 REF. 3886263',
       1.0,
       3245900.0,
       19.0,
       3245900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'R503TEYTrfDPIClCWEdzeM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CODO ADMISION DE AIRE VOLVO BACKHUS B55',
       1.0,
       808400.0,
       19.0,
       808400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jzVXejTV93T1trlut9h2U7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       1615050.0,
       19.0,
       1615050.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5N7uySEgiJ1di0LYdlYHRJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       475200.0,
       19.0,
       475200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5N7uySEgiJ1di0LYdlYHRJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       4.0,
       650700.0,
       19.0,
       2602800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5N7uySEgiJ1di0LYdlYHRJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       528000.0,
       19.0,
       528000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pQSXAPo6qp4emQYpTWqkH5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       3.0,
       723000.0,
       19.0,
       2169000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pQSXAPo6qp4emQYpTWqkH5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE ACEITE HIDRÁULICO (ENSAMBLE INCL. MOTO VENTILADOR) - HD 90 20 S',
       1.0,
       4300000.0,
       19.0,
       4300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cAZqR3zes1GNFHUFEFnCM1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVENTILADOR A/C 24V VEOLIA B55',
       1.0,
       760000.0,
       19.0,
       760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XjMEGRLLpW4cISyVbzIgz9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       379590.0,
       19.0,
       379590.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RKWueGiuPRtds3d1JYsPwj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MALLA CON AGUJEROS DE 3/4", PARA MUESTRADORES JBL DE LA PLATA 1',
       2.0,
       1300000.0,
       19.0,
       2600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pEJxG8j7Dr54VZ5em3QMyi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PLACA USADO EN CAMION CATERPILLAR 793',
       24.0,
       496500.0,
       19.0,
       11916000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BUcrnzZy2DRGYhkSzrpXmi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ZAPATA DE 250MM REFORZADA PARA CADENA  BACKHUS',
       72.0,
       274500.0,
       19.0,
       19764000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mCGDhahDuoI4VlrqduCBAS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       144300.0,
       19.0,
       144300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1hq9LWrw7ArbZclw5ayFw4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1595500.0,
       19.0,
       1595500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1hq9LWrw7ArbZclw5ayFw4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PALANCA DE CONTROL DEL ROTOR BACHKUS 16.30',
       1.0,
       3753000.0,
       19.0,
       3753000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VI2uneFOmdhs0ym2kOsdf3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       4.0,
       200900.0,
       19.0,
       803600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Wo4Q6M0QwScOrapgst63FV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'GUARDA MOTOR HD SIEMENS 13A',
       1.0,
       1910000.0,
       19.0,
       1910000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fVdxQf1T6M7AnIWU0dMU02'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       4.0,
       1835000.0,
       19.0,
       7340000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0GuxUnidVJ1ysZQoH620Yr'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA DE DISTRIBUCIÓN BACKHUS X.30 (YANMAR)',
       1.0,
       72400.0,
       19.0,
       72400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8AW9yiJ6jiigAMaFOfYDHq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORUGA DE CAUCHO BACKHUS 16.30',
       2.0,
       3911700.0,
       19.0,
       7823400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8AW9yiJ6jiigAMaFOfYDHq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       4.0,
       1300000.0,
       19.0,
       5200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pEJxG8j7Dr54VZ5em3QMyi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS B55',
       1.0,
       8236000.0,
       19.0,
       8236000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SNncRDwJbRoYDgXEa6nj99'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       55.0,
       154600.0,
       19.0,
       8503000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BUdEv23twUr8qzwU9Fn3hF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       4.0,
       550000.0,
       19.0,
       2200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'N0oQDOkwnIgaZmBcou5vJH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       4.0,
       1446000.0,
       19.0,
       5784000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2jb9WTlEtbK9FRQi5g8OBc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       528000.0,
       19.0,
       528000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2jb9WTlEtbK9FRQi5g8OBc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE REFRIGERANTE MOTOR VOLVO - SUST. A REF. 3801872 INCL. REF. 21795852',
       1.0,
       5837000.0,
       19.0,
       5837000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dxTHO7Do16DQhKeDcqSlBS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       100.0,
       15400.0,
       19.0,
       1540000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       50.0,
       2800.0,
       19.0,
       140000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1595500.0,
       19.0,
       1595500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3JyMVE8tOO4FatFVOMJN94'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       357900.0,
       19.0,
       357900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3JyMVE8tOO4FatFVOMJN94'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       144300.0,
       19.0,
       144300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3JyMVE8tOO4FatFVOMJN94'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       2.0,
       1679000.0,
       19.0,
       3358000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wL5HZvzRALyjpu2zsdllr2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       2.0,
       305000.0,
       19.0,
       610000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       1.0,
       291000.0,
       19.0,
       291000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO - REF. 31.19.768',
       1.0,
       374000.0,
       19.0,
       374000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       1.0,
       499000.0,
       19.0,
       499000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '_Q_2WWzuhC4J6f4u3UNl-b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESION DE CARGA PT5502 - IFM REF. PT5502',
       1.0,
       2343000.0,
       19.0,
       2343000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sXxtCsliJMZ4NOqee54Y3y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       100.0,
       2800.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kMHmgJCg1fwBvqqireH3Z1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE CARCAZA PT5504 - IFM REF. PT5504',
       1.0,
       2453000.0,
       19.0,
       2453000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       1.0,
       305000.0,
       19.0,
       305000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       16.0,
       157800.0,
       19.0,
       2524800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xokqFf2d9cfkUVS60QavKS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       32.0,
       15400.0,
       19.0,
       492800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xokqFf2d9cfkUVS60QavKS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       32.0,
       2800.0,
       19.0,
       89600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xokqFf2d9cfkUVS60QavKS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       32.0,
       2800.0,
       19.0,
       89600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xokqFf2d9cfkUVS60QavKS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR DE ALARMAS Y ESTADO DE MOTOR Y CABLEADO BACKHUS 16.30 828',
       1.0,
       10702350.0,
       19.0,
       10702350.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sKib8FHqwvEUV4yS7mcjvG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       50.0,
       2800.0,
       19.0,
       140000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G4wardKO1TKgSysIHcYj5g'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO HEXAGONAL 9/16" 2 1/2',
       20.0,
       6250.0,
       19.0,
       125000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G4wardKO1TKgSysIHcYj5g'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO HEXAGONAL 1/12" *3',
       20.0,
       6400.0,
       19.0,
       128000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G4wardKO1TKgSysIHcYj5g'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE - BACKHUS 17.5X',
       1.0,
       884300.0,
       19.0,
       884300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tJCt7EhWy8sP7stwFeD2Zi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3JyMVE8tOO4FatFVOMJN94'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BASE - EX-3600',
       1.0,
       7100000.0,
       19.0,
       7100000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FLANGE - EX-3600',
       1.0,
       2620000.0,
       19.0,
       2620000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BASE - EX-3600',
       1.0,
       3270000.0,
       19.0,
       3270000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA - EX-3600 & EX-5500',
       1.0,
       457000.0,
       19.0,
       457000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PERNO - EX-3600 & EX-5500',
       1.0,
       710000.0,
       19.0,
       710000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BUJE - EX-3600 & EX-5500',
       1.0,
       347000.0,
       19.0,
       347000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PERNO - EX-3600 & EX-5500',
       2.0,
       940000.0,
       19.0,
       1880000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA - EX-3600 & EX-5500',
       6.0,
       412000.0,
       19.0,
       2472000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE - EX-3600 & EX-5500',
       2.0,
       368000.0,
       19.0,
       736000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESTUCHE HERRAMIENTAS ST PARA EX-3600 - EX-3600',
       1.0,
       3961000.0,
       19.0,
       3961000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l7pB1WTrLGfOdZTvBZKo2Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FLANGE - EX-5500',
       1.0,
       2760000.0,
       19.0,
       2760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA - EX-3600 & EX-5500',
       1.0,
       457000.0,
       19.0,
       457000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PERNO - EX-3600 & EX-5500',
       1.0,
       710000.0,
       19.0,
       710000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BASE - EX-5500',
       1.0,
       3901000.0,
       19.0,
       3901000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BUJE - EX-3600 & EX-5500',
       1.0,
       347000.0,
       19.0,
       347000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PERNO - EX-3600 & EX-5500',
       2.0,
       940000.0,
       19.0,
       1880000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA - EX-3600 & EX-5500',
       6.0,
       412000.0,
       19.0,
       2472000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE - EX-3600 & EX-5500',
       2.0,
       368000.0,
       19.0,
       736000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESTUCHE HERRAMIENTAS ST PARA EX-5500 - EX-5500',
       1.0,
       3243000.0,
       19.0,
       3243000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MExEB0VXSwX12J3cCMCYIA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS A5X',
       1.0,
       10515830.0,
       19.0,
       10515830.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bjAfDwhbmwf2RnQJLRojfr'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE REFRIGERANTE MOTOR VOLVO - SUST. A REF. 3801872 INCL. REF. 21795852',
       1.0,
       5837000.0,
       19.0,
       5837000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fBkVJOdBKxbTANcYgbCtFN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       18433899.0,
       19.0,
       18433899.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bBhZVpRtTfJ0TogpoMBdfC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO - REF. 31.19.768',
       1.0,
       374000.0,
       19.0,
       374000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL BRAZO ESTABILIZADOR',
       10.0,
       1005000.0,
       19.0,
       10050000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vgA5RofaA913jNZRykhpQI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       6.0,
       200900.0,
       19.0,
       1205400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PKXAX9qQgRsVgrCPK9uyVI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Nxgwz1twCqLFtZC425tpeI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       80.0,
       15400.0,
       19.0,
       1232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Nxgwz1twCqLFtZC425tpeI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Nxgwz1twCqLFtZC425tpeI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MANGUERA DN32/L46 x 2900 1-1/4" - S90R180 & SMA1600',
       1.0,
       4872000.0,
       19.0,
       4872000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '04i2bOqeoxBMEzzi5kqSNE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MANGUERA DN32/L46 x 2490 1-1/4" - S90R180 & SMA1600',
       1.0,
       4659000.0,
       19.0,
       4659000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '04i2bOqeoxBMEzzi5kqSNE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLOS PARA MANGUERA DE BLOQUE DE ROTOR - SF ORING 32 PU - POLIURETANO 93 SHORE A PARA FLANGE 1-1/4" -- (MANIFOLD ROTOR)',
       4.0,
       43000.0,
       19.0,
       172000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '04i2bOqeoxBMEzzi5kqSNE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       1.0,
       2784000.0,
       19.0,
       2784000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '04i2bOqeoxBMEzzi5kqSNE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       4.0,
       550000.0,
       19.0,
       2200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LPTsHrzsEcESlM25y2XGG9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       180.0,
       2800.0,
       19.0,
       504000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QfNZ4yDBMKSUYemPd8kjef'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q8DQuuBrN0IyqaJgFKWDqE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BUJE PARA MESA DE PERFORACION DML',
       1.0,
       3048000.0,
       19.0,
       3048000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DDYxruchjXj1n4GxzHvAjZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       160.0,
       2800.0,
       19.0,
       448000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zHdqHYTTZqO60HP5pfiTDw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       1.0,
       291000.0,
       19.0,
       291000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y8qKUYDasuWYmKTu1k3G0e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA MAT. XX.5X',
       1.0,
       3038040.0,
       19.0,
       3038040.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'crh8JxDMALxy3uYZ4iRGQs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (12mm)',
       8.0,
       357300.0,
       19.0,
       2858400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hUNko3PwRw47Qkqa4WQdwc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       52.0,
       154600.0,
       19.0,
       8039200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hUNko3PwRw47Qkqa4WQdwc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       146.0,
       12000.0,
       19.0,
       1752000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hUNko3PwRw47Qkqa4WQdwc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       136.0,
       2800.0,
       19.0,
       380800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hUNko3PwRw47Qkqa4WQdwc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       769400.0,
       19.0,
       769400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qCGgPyHiw5sGDWj9SLInUw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       189700.0,
       19.0,
       189700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qCGgPyHiw5sGDWj9SLInUw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740000.0,
       19.0,
       740000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7XPWvqc7ghyqn2Y9qR5sqy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       144300.0,
       19.0,
       144300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H1fy0KW9gLmhVrZc5BhgG9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       357900.0,
       19.0,
       357900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H1fy0KW9gLmhVrZc5BhgG9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1595500.0,
       19.0,
       1595500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H1fy0KW9gLmhVrZc5BhgG9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H1fy0KW9gLmhVrZc5BhgG9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       2.0,
       1864472.0,
       19.0,
       3728944.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4BgvYHETTAxGibrjXHpmBB'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       1.0,
       402000.0,
       19.0,
       402000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1vvhv3lRsw4GzLO3OFXP9c'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HdZRBpfrqPbgceOGfLFUen'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       80.0,
       15400.0,
       19.0,
       1232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HdZRBpfrqPbgceOGfLFUen'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'GUARDA DE INSPECCIÓN DE REDUCTOR BACKHUS B55',
       1.0,
       880650.0,
       19.0,
       880650.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CKtCSOOeEgUwXXHnX09Myp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA PARA TANQUE DE EXPANSION DE REFRIGERANTE - PARA TANQUE REF. 71.05.02F-0043 (BACKHUS B55)',
       2.0,
       610000.0,
       19.0,
       1220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xih9qHad5fAqjavd8GJ3Ui'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'AGUA DESMINERALIZADA',
       3.0,
       106700.0,
       19.0,
       320100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dxTHO7Do16DQhKeDcqSlBS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)',
       2.0,
       1745500.0,
       19.0,
       3491000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'dxTHO7Do16DQhKeDcqSlBS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'AGUA DESMINERALIZADA',
       5.0,
       106700.0,
       19.0,
       533500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fBkVJOdBKxbTANcYgbCtFN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)',
       2.0,
       1745500.0,
       19.0,
       3491000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fBkVJOdBKxbTANcYgbCtFN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EMPAQUE DE TAPA VÁLVULA PARA MOTOR CUMMINS L9-340 - REF. 3959798',
       1.0,
       308200.0,
       19.0,
       308200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ubqhcvTt12MqvWoerMi959'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DEUTSCH - REF. SD2E-A3/H2D21M9',
       1.0,
       916000.0,
       19.0,
       916000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UqEQfIwgotSNE4kfNL7C4E'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       80.0,
       15400.0,
       19.0,
       1232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'm29nvi288LQEe35XovOnaf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       3836950.0,
       19.0,
       7673900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zskmvxA6ZT7KvjsPPazBCw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       480000.0,
       19.0,
       5760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zskmvxA6ZT7KvjsPPazBCw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       50.0,
       170000.0,
       19.0,
       8500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       343000.0,
       19.0,
       4116000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       10.0,
       180000.0,
       19.0,
       1800000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       10.0,
       180000.0,
       19.0,
       1800000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lZGKzaGBXeb3dGWWjvABWs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR ELEVADOR COMPUERTA BACKHUS - Elobau 145000AE01',
       2.0,
       164300.0,
       19.0,
       328600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'peYTXXBciClSG0WM8KvFH0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       197686.0,
       19.0,
       197686.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       412347.0,
       19.0,
       412347.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       718673.0,
       19.0,
       718673.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1665490.0,
       19.0,
       1665490.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       823530.0,
       19.0,
       823530.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       4.0,
       849720.0,
       19.0,
       3398880.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-06 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       1897320.0,
       19.0,
       1897320.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pBEJwkWXiyCA6sw9anIqL1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jkUqWvkOEPisxqGOSOGRlM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       1.0,
       298000.0,
       19.0,
       298000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jkUqWvkOEPisxqGOSOGRlM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       1.0,
       310000.0,
       19.0,
       310000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jkUqWvkOEPisxqGOSOGRlM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       1.0,
       1300000.0,
       19.0,
       1300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nM4ayWoFbr98mOybY8J3Hg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       8085000.0,
       19.0,
       8085000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ejnMvYikZqw5c5WJhStMge'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1318000.0,
       19.0,
       2636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4usYrz5srbu8F1eZtS1U6b'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       300.0,
       1785.0,
       19.0,
       535500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ah6gKd1KKMd8Q9W9ecA1Dx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       480000.0,
       19.0,
       5760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ah6gKd1KKMd8Q9W9ecA1Dx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)',
       1.0,
       1745500.0,
       19.0,
       1745500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'yoB6D4RoUiS1bZWDP8kMg2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000',
       2.0,
       1500000.0,
       19.0,
       3000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MjuJ5pzAcjSqN6NRRz9U56'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR BOMPER STOCK',
       8.0,
       570000.0,
       19.0,
       4560000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3XCfpLH5nWc4zdEN7iuZBv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       2800.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       240.0,
       15400.0,
       19.0,
       3696000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       2800.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AjcphaihTa6dRe3Zx8GMH2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE REFRIGERANTE DEL MOTOR - BACKHUS B5X',
       1.0,
       884300.0,
       19.0,
       884300.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UkyyCtLfucFae9P8oXvz4I'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       176.0,
       2800.0,
       19.0,
       492800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '52nMPve8dBvJRCVCfFYJug'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       176.0,
       15400.0,
       19.0,
       2710400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '52nMPve8dBvJRCVCfFYJug'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       176.0,
       2800.0,
       19.0,
       492800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '52nMPve8dBvJRCVCfFYJug'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       2800.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Vcuz4QA6i7RhcNaUssYcWE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000',
       2.0,
       1500000.0,
       19.0,
       3000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GHahWfAGG5q3LfkCUgphpa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOWER PARA A/C BACKHUS A5X',
       1.0,
       3840727.0,
       19.0,
       3840727.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ryZqmDWQ8cyfz0UVg38lQM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jrLopFq9OC4uCEo8TCBfdp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       780200.0,
       19.0,
       780200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EcP40CpTvCwSuUTxutsPFO'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EcP40CpTvCwSuUTxutsPFO'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       15400.0,
       19.0,
       3080000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5guHfVxmIK7BQb3s8ym2Yn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       2900.0,
       19.0,
       580000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5guHfVxmIK7BQb3s8ym2Yn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       36.0,
       157800.0,
       19.0,
       5680800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5guHfVxmIK7BQb3s8ym2Yn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       307950.0,
       19.0,
       615900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BYy9oWUhKTK94ESeXCBbPG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       357900.0,
       19.0,
       357900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1hq9LWrw7ArbZclw5ayFw4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1hq9LWrw7ArbZclw5ayFw4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4 - BACKHUS 21.55 - AXX',
       1.0,
       1879000.0,
       19.0,
       1879000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SKkYJ1bmcBl3LXypWdnAO8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (12mm)',
       100.0,
       154600.0,
       19.0,
       15460000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jH6vJIUzjyIGR9ZGhVMNKy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       20.0,
       343000.0,
       19.0,
       6860000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jH6vJIUzjyIGR9ZGhVMNKy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH PEDAL DE FRENO',
       1.0,
       605000.0,
       19.0,
       605000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ErfuRZAeSIxfQ2rI6Gub9m'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EJE DE RETORNO ARRASTRADORES',
       7.0,
       7691100.0,
       19.0,
       53837700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nW0ayhCtoMg2tXXtoUcH4H'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1262600.0,
       19.0,
       1262600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JwTYkTJGCZCdqOiYuEjsVU'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MANGUERA DE ALIMENTACIÓN DE BLOQUE DE SERVICIOS BACKHUS B55 - REF. PHD 213 x 3350 AOL AOL16',
       1.0,
       614000.0,
       19.0,
       614000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'oXd30csYRVZMTpbohzw54k'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR ROTOR BACKHUS B55 - BACHKUS 17.5X INCL. REF. 63.31.60S-286 (SÓLO ACTUADOR)',
       1.0,
       5467000.0,
       19.0,
       5467000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bOi4Plo560528r8mkjv9gh'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR PASA MURO RADSOK 8MM - SUMINISTRO 24V BACKHUS A5X - REF. C360 10D001 001 3',
       4.0,
       102000.0,
       19.0,
       408000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A8sQuevlC0FllWZyCut1t6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTACTO SOCKET RADSOK 8MM - BACKHUS A5X - REF. N02 080 7102 002 SUST. A REF. N02 080 6121 002L',
       8.0,
       80000.0,
       19.0,
       640000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A8sQuevlC0FllWZyCut1t6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CUBIERTA PARA CONTACTO RADSOK - BACKHUS A5X - REF. C380 G09 241 E3L',
       8.0,
       15000.0,
       19.0,
       120000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A8sQuevlC0FllWZyCut1t6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALOJAMIENTO PARA CONTACTO RADSOK - BACKHUS A5X - REF. C38010E0042412L',
       8.0,
       32000.0,
       19.0,
       256000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'A8sQuevlC0FllWZyCut1t6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       8250000.0,
       19.0,
       8250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'iVJYyHJiy84XnFl7sKk0RH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zXdmgfNSYgQU8cp0CvjTl4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR ROTOR BACKHUS 21.XX - CON SENSOR DE POSICIÓN REF. 63/30-400 EBL=690',
       1.0,
       9763000.0,
       19.0,
       9763000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rZtqRBn3BWPPdzpYTo8OdY'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR ROTOR BACKHUS 21.XX - REF. 63/30-400 EBL=690',
       1.0,
       2745000.0,
       19.0,
       2745000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rZtqRBn3BWPPdzpYTo8OdY'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       203800.0,
       19.0,
       203800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gevmI0q5KcDzxjVNrWp13N'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       425100.0,
       19.0,
       425100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gevmI0q5KcDzxjVNrWp13N'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gevmI0q5KcDzxjVNrWp13N'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1717000.0,
       19.0,
       1717000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gevmI0q5KcDzxjVNrWp13N'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DIN - REF. ROX1-042D21 / 24V',
       1.0,
       1142000.0,
       19.0,
       1142000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FVuaz2XfkD5WDNcaO9FmCG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN - REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24',
       1.0,
       766000.0,
       19.0,
       766000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FVuaz2XfkD5WDNcaO9FmCG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '94OegGYixmejlsYAKW6kji'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000',
       2.0,
       1500000.0,
       19.0,
       3000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'XB757jEz6wDjMpZ8jNftQ8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA COMPRESOR - CUBIERTA PALAS HITACHI',
       2.0,
       499000.0,
       19.0,
       998000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BiAOeZf2w4hIT1d3XrVGmS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR BOMPER STOCK',
       8.0,
       570000.0,
       19.0,
       4560000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'nuiVq-FrAG4jaogo_V8Gcd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       338993.9,
       19.0,
       4067926.80
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       120.0,
       172560.74,
       19.0,
       20707288.80
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NWH3VsT6qD5KPeYYDYOLKB'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       350.0,
       15220.13,
       19.0,
       5327045.50
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       352.0,
       2767.3,
       19.0,
       974089.60
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       352.0,
       2767.3,
       19.0,
       974089.60
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       4.0,
       174339.72,
       19.0,
       697358.88
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       4.0,
       174339.72,
       19.0,
       697358.88
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e7aW6bFW6tBPKR1YrprntS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL TRABAJO HD (CONECTOR DEUTSCH) - CONECTOR DIN: REF. 64.73.20M-410 -- REF. 64.73.20M-548',
       1.0,
       14800000.0,
       19.0,
       14800000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CWTJGSxas2Bd8XVzd0cish'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       4.0,
       307950.0,
       19.0,
       1231800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '09HI62HWRkVQ6yPmYrnXrF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR TAPA TRASERA BACKHUS A5X - INCL. REF. 63.25.30P-1549 (SOLO ACTUADOR)',
       1.0,
       2825500.0,
       19.0,
       2825500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pFXevudcgnSwVY33dXW71j'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR ROTOR BACKHUS A5X - REF. 63.30.10F-1344 / REF. 63.30.10P-1549-9005',
       1.0,
       4500000.0,
       19.0,
       4500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pFXevudcgnSwVY33dXW71j'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR PALA-GUIA BACKHUS A5X - INCL. REF. 63.25.10M-1344 (SOLO ACTUADOR)',
       2.0,
       3400000.0,
       19.0,
       6800000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pFXevudcgnSwVY33dXW71j'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       769400.0,
       19.0,
       769400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2rWoL9hBQ9Kwe4RYCbRKY9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       189700.0,
       19.0,
       189700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2rWoL9hBQ9Kwe4RYCbRKY9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       2.0,
       1679000.0,
       19.0,
       3358000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'w73dLxfkvNZASahm9ovodp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       4.0,
       740900.0,
       19.0,
       2963600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EQ0m5rxIR2YWDEqt6ebQV2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       1.0,
       298000.0,
       19.0,
       298000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3mUriGEDmz4YcrneNHc6JF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR PASA MURO RADSOK 8MM - SUMINISTRO 24V BACKHUS A5X - REF. C360 10D001 001 3',
       4.0,
       102000.0,
       19.0,
       408000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T8ZMTQ1yMEdrreLZ3NfNPf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTACTO SOCKET RADSOK 8MM - BACKHUS A5X - REF. N02 080 7102 002 SUST. A REF. N02 080 6121 002L',
       8.0,
       80000.0,
       19.0,
       640000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T8ZMTQ1yMEdrreLZ3NfNPf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CUBIERTA PARA CONTACTO RADSOK - BACKHUS A5X - REF. C380 G09 241 E3L',
       8.0,
       15000.0,
       19.0,
       120000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T8ZMTQ1yMEdrreLZ3NfNPf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALOJAMIENTO PARA CONTACTO RADSOK - BACKHUS A5X - REF. C38010E0042412L',
       8.0,
       32000.0,
       19.0,
       256000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T8ZMTQ1yMEdrreLZ3NfNPf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       70.0,
       145000.0,
       19.0,
       10150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NZsBbx1Seuj0qpeyNYI9cN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'GUARDA PARA CARDAN',
       8.0,
       621500.0,
       19.0,
       4972000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'iFupZIvwXWu5asUNQW56Cd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       1.0,
       310000.0,
       19.0,
       310000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'd2hQUxkJrVnJk4bVoj7Gib'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       1.0,
       165000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'd2hQUxkJrVnJk4bVoj7Gib'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR SUBIR TAPA TRASERA BACKHUS 17.5X - INCL. 63.25.25M-718 (SOLO ACTUADOR)',
       1.0,
       2825500.0,
       19.0,
       2825500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3ckNW0wi7nZKK9S7yv1AIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       8.0,
       550000.0,
       19.0,
       4400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tMA8ZI3VktUUDvr9JkO7GF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL BRAZO ESTABILIZADOR',
       4.0,
       1005000.0,
       19.0,
       4020000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'F83QvzzE4QLoARn3eoWvUB'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS FL4 - BACKHUS 21.55 - AXX',
       1.0,
       1880000.0,
       19.0,
       1880000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mK5SP3O8Y4w5VSp1orKwMu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR PIN MASTER PARA CADENA B1',
       1.0,
       282100.0,
       19.0,
       282100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mK5SP3O8Y4w5VSp1orKwMu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO HEXAGONAL 1/12" *3',
       10.0,
       8350.0,
       19.0,
       83500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'p2OAB7nJd2aOWDJ9s4a3N5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR CON RETORNO - REF. HELLA 6GM 004 570-221 - GIRAR PALA-GUÍA',
       2.0,
       133000.0,
       19.0,
       266000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR COMBINADO - REF. HELLA 6RH 004 570-311 - PARABRISAS',
       2.0,
       124000.0,
       19.0,
       248000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SIMBOLO GIRAR PALA-GUIA DRECHA',
       1.0,
       35500.0,
       19.0,
       35500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SIMBOLO GIRAR PALA-GUIA IZQUIERDA - PARA REF. 46.01.001',
       1.0,
       35000.0,
       19.0,
       35000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SIMBOLO SUBIR PALA-GUIA - PARA REF. 46.01.005',
       2.0,
       61000.0,
       19.0,
       122000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RECEPTACULO DE 8 PINES - PARA PULSADOR HELLA 4 570',
       5.0,
       33000.0,
       19.0,
       165000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PIN HEMBRA PARA RECEPTACULO DE 8 PINES - REF. 63x08 15 PARA REF. 46.08.002',
       16.0,
       3200.0,
       19.0,
       51200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xahHyJAe9ZCmh3MMp1gBXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NJhMJ53p1MzHofO40pb7vT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YmjWbe47u6XwDTvf9Y3FWl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR PIN MASTER PARA CADENA B1',
       2.0,
       282100.0,
       19.0,
       564200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KHGD8bLA3jJOQk1ACAqAS9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE ACEITE (VOLVO) - INCL. 3 x 21638766 & 949656',
       1.0,
       1228200.0,
       19.0,
       1228200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qUzUDiWosRfkzM2hFmBvfu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.36 - i=44.3 + MORV15-7 REF. PGRF 302 K',
       1,
       21405000.0,
       19.0,
       21405000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qxiQAvP4ChtEAf4TCvv1m4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACIÓN BACKHUS 16.36 - REF. PNN 8+6 D',
       1,
       6529000.0,
       19.0,
       6529000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qxiQAvP4ChtEAf4TCvv1m4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       9.0,
       2002600.0,
       19.0,
       18023400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IQffzYfRF7eHERWhklXssL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       5.0,
       2002600.0,
       19.0,
       10013000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'iFupZIvwXWu5asUNQW56Cd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'B0g2Gd5GrmrHUHlX4N9Tet'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       2.0,
       165000.0,
       19.0,
       330000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KDOtNGUZFpVjH1oK3xDp8y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       298000.0,
       19.0,
       596000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KDOtNGUZFpVjH1oK3xDp8y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       2.0,
       310000.0,
       19.0,
       620000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KDOtNGUZFpVjH1oK3xDp8y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       528000.0,
       19.0,
       528000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OG7L5rwIcZA127HwaNUtyu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1,
       18500000.0,
       19.0,
       18500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HrqxFpyZ6XeCFRX2ky3PIQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RESORTE TEMPLADO PARA RUEDA GUÍA INCL. ESTRUCTURA BACKHUS XX.5X',
       1.0,
       1679000.0,
       19.0,
       1679000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'O4GmBLIgca8BYygC3vDLAq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       343000.0,
       19.0,
       4116000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VwWA7jd6OTEF1nmsJbbCgl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       70.0,
       154600.0,
       19.0,
       10822000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VwWA7jd6OTEF1nmsJbbCgl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       110.0,
       2800.0,
       19.0,
       308000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7zFQlb5nULW5dpIMdhZhCt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       110.0,
       15400.0,
       19.0,
       1694000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7zFQlb5nULW5dpIMdhZhCt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       30.0,
       2800.0,
       19.0,
       84000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7zFQlb5nULW5dpIMdhZhCt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       1,
       402000.0,
       19.0,
       402000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0RUERqkH1acWvNYG8QHd4F'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       1957000.0,
       19.0,
       1957000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'im8wvLEjlHo3JurLK41mF0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE ENCENDIDO BACKHUS 1755_TORIKA',
       1.0,
       160000.0,
       19.0,
       160000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cqV6ppyDACa9pgL9rs9hZS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       2.0,
       603000.0,
       19.0,
       1206000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'adMHFr3FzBa0DoWfYWNpTE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       791250.0,
       19.0,
       791250.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       189700.0,
       19.0,
       189700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR BACKHUS 16.30 - REF. A323',
       1.0,
       67252.0,
       19.0,
       67252.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE BACKHUS 16.30 - REF. A3726 - A292',
       1.0,
       53268.0,
       19.0,
       53268.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS 16.30 - REF. RS3988 - REF. DA2772',
       1.0,
       122452.0,
       19.0,
       122452.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS 16.30 - REF. RS3703 - REF. DA4772',
       1.0,
       132204.0,
       19.0,
       132204.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnOVsPDqO04VNuJMp75eBf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       70.0,
       145000.0,
       19.0,
       10150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8qjkVwplmQgwFEj8HtDgY1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE MANDO DE MOTOR VOLVO (RELÉ) - REF. 21918597',
       1.0,
       1536000.0,
       19.0,
       1536000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cBbERkis5mJOOLCXL4tqo4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       8200000.0,
       19.0,
       8200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tSMdDYFi2MSJZJoSE5FPtc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6500000.0,
       19.0,
       6500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '43Be8DXnuvgb5xu3aKST5f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       1.0,
       402000.0,
       19.0,
       402000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'im8wvLEjlHo3JurLK41mF0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ezfCyfBJQFHp87WicATSZi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       80.0,
       15400.0,
       19.0,
       1232000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ezfCyfBJQFHp87WicATSZi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       2800.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ezfCyfBJQFHp87WicATSZi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR DE ROCA PARA USO EN TANQUEROS 777CDF',
       2.0,
       681800.0,
       19.0,
       1363600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bQAQctBZptDcqm12kovr6e'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       8200000.0,
       19.0,
       8200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BeNMzL20OJ1sTwzMztpI9f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       723000.0,
       19.0,
       1446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'O91i18TxJJWx9mZaZjOyG6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       769000.0,
       19.0,
       769000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qc8pBDrAZSkr3pG4YFzQTt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       189700.0,
       19.0,
       189700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qc8pBDrAZSkr3pG4YFzQTt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       603000.0,
       19.0,
       603000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qc8pBDrAZSkr3pG4YFzQTt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL PALA-GUIA BACKHUS < 21.XX - SUST. A REF. 64.71.02M-715',
       1.0,
       6550000.0,
       19.0,
       6550000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TfCfHXrBWl0RqK55y5webn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       2.0,
       327360.0,
       19.0,
       654720.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gVkY0ligqD2wPU4dZYK1U3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       1,
       610000.0,
       19.0,
       610000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gToiKWVXUWHa7N3eS3LLZ7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       48.0,
       157800.0,
       19.0,
       7574400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       343000.0,
       19.0,
       4116000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       4.0,
       180000.0,
       19.0,
       720000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       4.0,
       180000.0,
       19.0,
       720000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       2800.0,
       19.0,
       616000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       2800.0,
       19.0,
       616000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       220.0,
       15400.0,
       19.0,
       3388000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NlxfLyYOUosU2C6VIw6ZIi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ARRANQUE DE MOTOR VOLVO INCL. 22001411 & 23480638',
       1.0,
       8863720.0,
       19.0,
       8863720.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5oO7GsOU2WActWPqpuN21d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR DE ROCA PARA USO EN TANQUEROS 777CDF',
       7.0,
       681800.0,
       19.0,
       4772600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'X2BgDnuW7SeL7y3psKtIHa'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       110.0,
       15400.0,
       19.0,
       1694000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GsULf7c2OgNcPh23w6aN7h'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       110.0,
       2800.0,
       19.0,
       308000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GsULf7c2OgNcPh23w6aN7h'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       110.0,
       2800.0,
       19.0,
       308000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GsULf7c2OgNcPh23w6aN7h'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       1.0,
       610000.0,
       19.0,
       610000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gVkY0ligqD2wPU4dZYK1U3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COMPRESOR DE A/C SANDEN A60 - SANDEN SD 7H15 HD',
       1.0,
       1045.0,
       19,
       1045.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tEKNzR1FiVxLiWca9gnB0E'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRANSFERENCIA DE COMBUSTIBLE EXTERNA BACKHUS A55',
       1.0,
       1500000.0,
       19.0,
       1500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ssubcot9pggKvzD2Yb9iN9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       1,
       327360.0,
       19.0,
       327360.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gToiKWVXUWHa7N3eS3LLZ7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       350000.0,
       19.0,
       700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JlzjCW8kBdGD7yGW4GnGfi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       307950.0,
       19.0,
       307950.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2yOs8nDJ1D6zr3eSpqZsxt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       15.0,
       343000.0,
       19.0,
       5145000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NNXVPD3ZWkIH1Z8P2EH64q'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       350000.0,
       19.0,
       700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vsLO6rWGv0iO366X2nykl5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TENSOR DE CORREA FEV. VOLVO',
       1.0,
       2067120.0,
       19.0,
       2067120.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tLPBjMgW6sYuJYJmvw0KPK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA EN V (VOLVO) - B55',
       1.0,
       514800.0,
       19.0,
       514800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tLPBjMgW6sYuJYJmvw0KPK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       2.0,
       298000.0,
       19.0,
       596000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PidIjEydA4uW0NAVhNXW8X'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - MIRILLA - REF. FSK-127-2.4/O/-/12/SES - BACKHUS 21.XX',
       1.0,
       3179000.0,
       19.0,
       3179000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'COPDy7OsmhXTUSjsZLHNVk'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       1.0,
       350000.0,
       19.0,
       350000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'COPDy7OsmhXTUSjsZLHNVk'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RELÉ AUXILIAR DE ARRANQUE DE MOTOR VOLVO',
       1.0,
       1731878.0,
       19.0,
       1731878.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5oO7GsOU2WActWPqpuN21d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE DE ARRANQUE VOLVO',
       1.0,
       2496332.0,
       19.0,
       2496332.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5oO7GsOU2WActWPqpuN21d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO HEXAGONAL 9/16" 2 1/2',
       16.0,
       8900.0,
       19.0,
       142400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0dct3prIA9z8GQkGCQvWiQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1450000.0,
       19.0,
       2900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VPl99w9sG2Ma7eeAipr1pd'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       790000.0,
       19.0,
       790000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JpVXJ1bcuUU2kWTBIsrtXo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       189700.0,
       19.0,
       189700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JpVXJ1bcuUU2kWTBIsrtXo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       240000.0,
       19.0,
       240000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JpVXJ1bcuUU2kWTBIsrtXo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE MOBIL COOLANT (20L/5GAL)',
       3.0,
       150000.0,
       19.0,
       450000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JpVXJ1bcuUU2kWTBIsrtXo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       685000.0,
       19.0,
       685000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a6zrCs6hN1NifRqxbWMlOA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1717000.0,
       19.0,
       1717000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a6zrCs6hN1NifRqxbWMlOA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a6zrCs6hN1NifRqxbWMlOA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       1.0,
       203000.0,
       19.0,
       203000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a6zrCs6hN1NifRqxbWMlOA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE WOODWARD',
       1.0,
       550000.0,
       19.0,
       550000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnLGSTMSVkhWkjhDvApAko'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE INYECCIÓN COMBUSTIBLE',
       1.0,
       300000.0,
       19.0,
       300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'tnLGSTMSVkhWkjhDvApAko'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       1987000.0,
       19.0,
       1987000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '8zcXJH0ghjrBWx8tmSUg1k'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DEUTSCH - REF. SD2E-A3/H2D21M9',
       2.0,
       992000.0,
       19.0,
       1984000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ehgp31y0rbPP8pCSNreLx8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPON PARA REDUCTOR DE TRASLACION - BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS 21.XX - BACKHUS A5X',
       1.0,
       160000.0,
       19.0,
       160000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JpVXJ1bcuUU2kWTBIsrtXo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       70.0,
       145000.0,
       19.0,
       10150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ndc0NtK5vbpPc80W7c5btG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       22500000.0,
       19.0,
       22500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zQVWRkZTBt3bZ3lojkaudn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE RADIADOR BACKHUS SERIE 17 - REF. SNP 3/22 D SC07',
       1.0,
       8900000.0,
       19.0,
       8900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zQVWRkZTBt3bZ3lojkaudn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zQVWRkZTBt3bZ3lojkaudn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS 17.50',
       1.0,
       21500000.0,
       19.0,
       21500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zQVWRkZTBt3bZ3lojkaudn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6500000.0,
       19.0,
       6500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7QhhdCZedjcCOyxHKzJYzn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       48.0,
       146870.0,
       19.0,
       7049760.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       230850.0,
       19.0,
       2770200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       6.0,
       171000.0,
       19.0,
       1026000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       6.0,
       171000.0,
       19.0,
       1026000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       220.0,
       14630.0,
       19.0,
       3218600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       2660.0,
       19.0,
       585200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       2660.0,
       19.0,
       585200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ao4zyoiA8k6hXLoIV5xBsx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       12.0,
       15400.0,
       19.0,
       184800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ARfptAisKt5IuSf8wwJ4pS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       12.0,
       2800.0,
       19.0,
       33600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ARfptAisKt5IuSf8wwJ4pS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       12.0,
       2800.0,
       19.0,
       33600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ARfptAisKt5IuSf8wwJ4pS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       12.0,
       157800.0,
       19.0,
       1893600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ARfptAisKt5IuSf8wwJ4pS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       2.0,
       1380000.0,
       19.0,
       2760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3BBQn73LKymeB8QQkrJcS2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       1890000.0,
       19.0,
       1890000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lvBnOy67JhxMmWZsSsDIKv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       2800.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lvBnOy67JhxMmWZsSsDIKv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       2800.0,
       19.0,
       672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lvBnOy67JhxMmWZsSsDIKv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       240.0,
       15400.0,
       19.0,
       3696000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lvBnOy67JhxMmWZsSsDIKv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       350000.0,
       19.0,
       700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IVsrH4a0WCoBdxsRLdSVBW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR USADO EN TALADRO INGERSOL RAND',
       6.0,
       217500.0,
       19.0,
       1305000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9Fn8A11ZKWNYnB9WleoK5t'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BARRA PERFORADA DE ACERO 4140',
       8.0,
       550000.0,
       19.0,
       4400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'o5fnnxalu6OmrMKki55o1S'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       16.0,
       51.0,
       19,
       816.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       16.0,
       51.0,
       19,
       816.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       48.0,
       105.0,
       19,
       5040.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       192.0,
       42.0,
       19,
       8064.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       832.0,
       4.0,
       19,
       3328.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       832.0,
       1.0,
       19,
       832.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       832.0,
       0.8,
       19,
       665.60
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YRxr2oWMw7GX9CG496a9A5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR - DONSSON REF. DA2728',
       1.0,
       223000.0,
       19.0,
       223000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0ON2kmcPHiWuoRCyaA67bG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR VOLVO - REF. 31.06.010 - SUST. A REF. 21913334 - SUST. A REF. 23273538 (FILTRO DE PAPEL)',
       1.0,
       298000.0,
       19.0,
       298000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0ON2kmcPHiWuoRCyaA67bG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       3.0,
       325000.0,
       19.0,
       975000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SbcilBjW36sTWJTleHTYA3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       2.0,
       223000.0,
       19.0,
       446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BFaCRC6LCPsJiWw9FCNahz'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       1890000.0,
       19.0,
       1890000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ksqBTSJmPHxJCCNduKMLDt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       2.0,
       350000.0,
       19.0,
       700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vjVjgQYARjfaG5wW0Y2jPg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       750000.0,
       19.0,
       1500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'vdy6t19kWkNcAA57tFtnMU'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       202979.0,
       19.0,
       202979.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       202000.0,
       19.0,
       202000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       1.0,
       402000.0,
       19.0,
       402000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cdP5nHI6olZANixonCaGds'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       1.0,
       328000.0,
       19.0,
       328000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pWkIhn5YzLQOsIOHXqjmRc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       60.0,
       154600.0,
       19.0,
       9276000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cOZsfRPuhkaObn7j06nI4i'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       8.0,
       393000.0,
       19.0,
       3144000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'cOZsfRPuhkaObn7j06nI4i'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       460000.0,
       19.0,
       5520000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AzmFmL1OR8wHw0IzoBsZqi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 43 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 21.43 969',
       2.0,
       15000000.0,
       19.0,
       30000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AzmFmL1OR8wHw0IzoBsZqi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ROTOR BACKHUS 21.43 (ACERO AL CARBONO)',
       1.0,
       50717491.0,
       19.0,
       50717491.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VQ3Y3bTB2sQC2gS2pMuSbk'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       628800.0,
       19.0,
       628800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       749184.0,
       19.0,
       749184.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE TRABAJO - REF. IFM PA3020 - BACKHUS 21.5X',
       1.0,
       1192320.0,
       19.0,
       1192320.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       336000.0,
       19.0,
       1008000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIVISOR M12 4P (MACHO) - 2 X M12 4P (HEMBRA) - REF. S15YA4-M124-M124-0.2M',
       1.0,
       465600.0,
       19.0,
       465600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DIRECTO M12 4P (MACHO) - REF. 7000-12481-0000000',
       2.0,
       274560.0,
       19.0,
       549120.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1212096.0,
       19.0,
       1212096.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE COMBUSTIBLE BACKHUS 21.43 - REF. MOTOSONIC 810 INCL. REF. 46.03.034 (SENSOR ULTRASÓNICO)',
       1.0,
       2309760.0,
       19.0,
       2309760.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pgORxbWeIhFxbiHcp4HsFb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       238140.0,
       19.0,
       2857680.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       6.0,
       176400.0,
       19.0,
       1058400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       6.0,
       176400.0,
       19.0,
       1058400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       220.0,
       17150.0,
       19.0,
       3773000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       3136.0,
       19.0,
       689920.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       3136.0,
       19.0,
       689920.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       48.0,
       151508.0,
       19.0,
       7272384.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VgTYFOVHp3wNN8ad4omYuw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       954000.0,
       19.0,
       954000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ccUzVloomNmEIrozvp5gzy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       5148000.0,
       19.0,
       5148000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P8aWTCUyjBYmVveBEuXtBl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR PIN MASTER PARA CADENA B1',
       2.0,
       279279.0,
       19.0,
       558558.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P8aWTCUyjBYmVveBEuXtBl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       144.0,
       1485.0,
       19.0,
       213840.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P8aWTCUyjBYmVveBEuXtBl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       144.0,
       2178.0,
       19.0,
       313632.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P8aWTCUyjBYmVveBEuXtBl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6435000.0,
       19.0,
       6435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'P8aWTCUyjBYmVveBEuXtBl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       1.0,
       610000.0,
       19.0,
       610000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'x2qxrpPumlbJqCGOyIJQg4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       16000000.0,
       19.0,
       32000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QxvlYTfzirtjmSOcaipXcH'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA CABINA CLAAS X10 - 2 FILTROS X CABINA',
       2.0,
       128.0,
       19,
       256.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TbHHDwQAYXl5pR81IJuwy0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DEL BRAZO ESTABILIZADOR',
       7.0,
       1055300.0,
       19.0,
       7387100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9JpAztNk5c2x7FeenrLoCv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1,
       1985000.0,
       19.0,
       1985000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bz6RrlNXRHidllSQzNmAOV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO AVELLANADO PARA APOYO DE ROTOR - DIN 7991 M20x40 10.9',
       12.0,
       18900.0,
       19.0,
       226800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YZsLEa9XankuDnLSP3jD2I'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR BACKHUS 16.30 - REF. A323',
       1.0,
       67252.0,
       19.0,
       67252.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE BACKHUS 16.30 - REF. A3726 - A292',
       1.0,
       55000.0,
       19.0,
       55000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS 16.30 - REF. RS3988 - REF. DA2772',
       1.0,
       125000.0,
       19.0,
       125000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS 16.30 - REF. RS3703 - REF. DA4772',
       1.0,
       135000.0,
       19.0,
       135000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       195000.0,
       19.0,
       195000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'G2CNc68wW7CRf6UjJavvBs'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       7500000.0,
       19.0,
       7500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'xSEXoCMfwCMpEcQiSNmAil'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRANSFERENCIA DE COMBUSTIBLE EXTERNA BACKHUS A55',
       1.0,
       1500000.0,
       19.0,
       1500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'O5zW4sUcapBQTi7dKsH5v5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA PRINCIPAL DE HD ENSAMBLE - SÓLO BOMBA: REF. 62.01.10P-2324-9006 -- REF. 62.01.047 REF. M4PV50-45 K525 AR 6BVR',
       1.0,
       39000000.0,
       19.0,
       39000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9voqtGCjTEmClN5rzjWS6x'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       202000.0,
       19.0,
       202000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       954000.0,
       19.0,
       954000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       210000.0,
       19.0,
       210000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1WgQvK9VGVGh3jy13xMQHw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL PALA-GUIA BACKHUS A5X',
       2.0,
       6875200.0,
       19.0,
       13750400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UruYpgcvZok4R68NwQRk7s'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE HIDRAULICO BIMETALICO 90°C - BACKHUS 16.XX - BACKHUS 17.XX',
       1.0,
       986000.0,
       19.0,
       986000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UruYpgcvZok4R68NwQRk7s'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       2.0,
       6500000.0,
       19.0,
       13000000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'skWPd6Z8rL6xNMSxPw82b8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       20.0,
       383000.0,
       19.0,
       7660000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'skWPd6Z8rL6xNMSxPw82b8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       80.0,
       167000.0,
       19.0,
       13360000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'skWPd6Z8rL6xNMSxPw82b8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       15.0,
       556000.0,
       19.0,
       8340000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'skWPd6Z8rL6xNMSxPw82b8'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EYECTOR  PARA USAR CAMIONES EUCLIDEH 5000',
       2.0,
       1425000.0,
       19.0,
       2850000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'm1NJTDXlhM3ptJFfECV1ah'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       66.0,
       17300.0,
       19.0,
       1141800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q2b31ciQSDCXFH3NcrWEIP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       80.0,
       3200.0,
       19.0,
       256000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'q2b31ciQSDCXFH3NcrWEIP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       70.0,
       17300.0,
       19.0,
       1211000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zTtM0z6sncMyu0ddGLzQYA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       70.0,
       3200.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zTtM0z6sncMyu0ddGLzQYA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       70.0,
       3200.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'zTtM0z6sncMyu0ddGLzQYA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ABRAZADERA PARA LAS PALAS HITACHI EX 3500',
       140.0,
       145000.0,
       19.0,
       20300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZFtP7mF39ygMpTrdH0oYIP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA/MOTOR',
       4.0,
       787500.0,
       19.0,
       3150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Wocz4zDDOcr9oyXtbkSMZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POLEA PARA GUAYA',
       2.0,
       1922500.0,
       19.0,
       3845000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ixXK3ebMfyxgIAOE7yJeDv'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE AIRE (INTERCOOLER) - BACKHUS 17.5X',
       1.0,
       12644500.0,
       19.0,
       12644500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OG3fpGhPkMOUsMvmSRt7VZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       8.0,
       180000.0,
       19.0,
       1440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IBDWGiuL416xVvKjJzqbpl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       8.0,
       180000.0,
       19.0,
       1440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IBDWGiuL416xVvKjJzqbpl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       16.0,
       393000.0,
       19.0,
       6288000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IBDWGiuL416xVvKjJzqbpl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       100.0,
       1800.0,
       19.0,
       180000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'IBDWGiuL416xVvKjJzqbpl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA SERIE A',
       2.0,
       982000.0,
       19.0,
       1964000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'd5HIJe5h7FWavjgQsY41DU'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE DE CABINA SERIE A',
       2.0,
       865000.0,
       19.0,
       1730000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'd5HIJe5h7FWavjgQsY41DU'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR - DONSSON REF. DA4728',
       2.0,
       223000.0,
       19.0,
       446000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'buzVhq0ECxuov5przN16uL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA BACKHUS 17.5X - REF. P550848',
       1.0,
       216000.0,
       19.0,
       216000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'buzVhq0ECxuov5przN16uL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO - REF. 31.19.768',
       3.0,
       454000.0,
       19.0,
       1362000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uwfSudXljs3ybKSd1HqHXC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR - DONSSON REF. DA2728',
       2.0,
       255000.0,
       19.0,
       510000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uwfSudXljs3ybKSd1HqHXC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       2.0,
       372000.0,
       19.0,
       744000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uwfSudXljs3ybKSd1HqHXC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       24.0,
       393000.0,
       19.0,
       9432000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       8.0,
       180000.0,
       19.0,
       1440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       8.0,
       180000.0,
       19.0,
       1440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       440.0,
       3200.0,
       19.0,
       1408000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       440.0,
       3200.0,
       19.0,
       1408000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       440.0,
       17300.0,
       19.0,
       7612000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       96.0,
       157800.0,
       19.0,
       15148800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FjErXw0bKaOqqvTFlWgP2v'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       2.0,
       610000.0,
       19.0,
       1220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rmfYXl47JlmATPAATAbhqL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       2.0,
       352000.0,
       19.0,
       704000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rmfYXl47JlmATPAATAbhqL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       2.0,
       618000.0,
       19.0,
       1236000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hGdW4918fd8BbeFMkUM0MA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 (MOD.) - SELLO DOBLE LABIO 175 x 200 x 15 (WDR BABSL)',
       1.0,
       618000.0,
       19.0,
       618000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AfRombVnhBWgYK6NuEEtzW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA BRIDAS DE BLOQUE DE ROTOR - REF. DIN912 (BCC) M14 X 50 - 2 -- (MANIFOLD ROTOR)',
       6.0,
       2000.0,
       19.0,
       12000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AfRombVnhBWgYK6NuEEtzW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       208000.0,
       19.0,
       208000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       954000.0,
       19.0,
       954000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RkQJDUsqYpfBG7QpQIuGtq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE TRASLACION SERIE A - VERSIÓN VIEJA -- INCAUCA, PROVIDENCIA, RISARALDA',
       1.0,
       2436000.0,
       19.0,
       2436000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE COMBUSTIBLE BACKHUS A 5X - REF. BEDIA ITS60-1099-001V1 LONG: 1045 MM.',
       1.0,
       2140000.0,
       19.0,
       2140000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       780400.0,
       19.0,
       780400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE ALTURA DE ROTOR SERIE A - REF. PMI80-F90-IU-V1 0-80mm - PEPPERL+FUCHS - PROVIDENCIA & MANUELITA',
       1.0,
       4568000.0,
       19.0,
       4568000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE SUCCIÓN DE ACEITE - SUCO REF. 0110-40402-1-014 -- (0.1 - 1 BAR) -- DEUTSCH DT04-2P -- NBR SEAL -- M12x1.5',
       1.0,
       329000.0,
       19.0,
       329000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1985000.0,
       19.0,
       1985000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hVPgptaLAa5jMR7TaViYZA'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DEUTSCH - REF. SD2E-A3/H2D21M9',
       2.0,
       1125000.0,
       19.0,
       2250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bpxJxj68u3fH9UMZuZE7RW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE BACKHUS A XX - CUMMINS REF. 4383933',
       1.0,
       3904000.0,
       19.0,
       3904000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5T2bB8SBBIzUkyikn9oHKo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE REFRIGERANTE PARA MOTOR CUMMINS - CON O´RING REF. 31.99.114 (CUMMINS REF. 4954905) BACKHUS A5X - CUMMINS ISF3.8',
       1.0,
       95000.0,
       19.0,
       95000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '5T2bB8SBBIzUkyikn9oHKo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VÁLVULA CCO PARA BOMBA DE TRASLACIÓN H1T045 - SVC KIT - COIL',
       1.0,
       2618000.0,
       19.0,
       2618000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'wWCUi1SEu7fAfwVKRcF5Me'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       3.0,
       837800.0,
       19.0,
       2513400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mryruwG32KwlyNN3vGCtwJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       17600000.0,
       19.0,
       17600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'WycvKXMOJFa3nLKPdCl6AW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'S90R250 POS. M9 SERVOVALVULA ELECTRICA PCP MCV116G4201',
       1,
       2650000.0,
       19.0,
       2650000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ys8AEivvcHtFrpVAfGapXc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       12.0,
       158.0,
       19,
       1896.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KERcwwB7iroi3eGriWynsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS - TORNILLO M12 x 60 GRADO 8',
       48.0,
       2.2,
       19,
       105.60
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KERcwwB7iroi3eGriWynsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA RODILLO BACKHUS - ARANDELA DE SEGURIDAD M12',
       48.0,
       1.0,
       19,
       48.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KERcwwB7iroi3eGriWynsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA CIEGA PARA RODILLO BACKHUS - M12',
       48.0,
       1.2,
       19,
       57.60
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KERcwwB7iroi3eGriWynsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE ROTOR BACKHUS S90R250 - REF. 62.01.058',
       1.0,
       39900000.0,
       19.0,
       39900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MyGrEambbqjqik7PpK8ZjR'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ROTOR BACKHUS XX.50 (INOX)',
       1.0,
       77500000.0,
       19.0,
       77500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VVqm9WP3zcN6SBozDB3mYL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'POTENCIOMETRO PARA CONTROL DE VELOCIDADES DE ROTOR BACKHUS 17.5X',
       1.0,
       2690000.0,
       19.0,
       2690000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Pxye4GO5tobiopXG0ymDCm'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       2.0,
       13000.0,
       19.0,
       26000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9olSywgErgdO86lSu9q1zW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO',
       2.0,
       375000.0,
       19.0,
       750000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9olSywgErgdO86lSu9q1zW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       240.0,
       3200.0,
       19.0,
       768000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FkEEt7UfUg2CL0U4BTb5fP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       240.0,
       17200.0,
       19.0,
       4128000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FkEEt7UfUg2CL0U4BTb5fP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       17424000.0,
       19.0,
       17424000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lltGYQK0pidfNbYjAXF9wc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       2.0,
       1633500.0,
       19.0,
       3267000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lltGYQK0pidfNbYjAXF9wc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       6880500.0,
       19.0,
       6880500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lltGYQK0pidfNbYjAXF9wc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACTUADOR DE GRASA TENSOR PARA CADENA BACKHUS B1 (MM) - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       1930500.0,
       19.0,
       1930500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lltGYQK0pidfNbYjAXF9wc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       6.0,
       742500.0,
       19.0,
       4455000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lltGYQK0pidfNbYjAXF9wc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA PRINCIPAL DE HD ENSAMBLE - SÓLO BOMBA: REF. 62.01.10P-2324-9006 -- REF. 62.01.047 REF. M4PV50-45 K525 AR 6BVR',
       1.0,
       37850000.0,
       19.0,
       37850000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (HD) CONECTOR DIN - HYDRAFORCE REF. SV08-25-0-N-DG24',
       1.0,
       886000.0,
       19.0,
       886000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DIN - REF. ROX1-042D21 / 24V',
       1.0,
       1034000.0,
       19.0,
       1034000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA RSDC-LAN 2DP0',
       1.0,
       718000.0,
       19.0,
       718000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA RVCD-LAN',
       1.0,
       1129000.0,
       19.0,
       1129000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA CHEQUE',
       1.0,
       219000.0,
       19.0,
       219000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA VPP2-04S - -16: 160 bar // -25: 250 bar // -32: 320 bar',
       1.0,
       613000.0,
       19.0,
       613000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA PPDB-LAN',
       2.0,
       958000.0,
       19.0,
       1916000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       23027500.0,
       19.0,
       23027500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7G3GCv0WxtAodJRhjfTC5B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE BACKHUS A XX - CUMMINS REF. 4383933',
       1.0,
       2500000.0,
       19.0,
       2500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Qlm5PwBzAiPZCBSN3TEMRy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       8.0,
       396000.0,
       19.0,
       3168000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'idid3Ce55jlHkjlrZ7kSJi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       4.0,
       197000.0,
       19.0,
       788000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'idid3Ce55jlHkjlrZ7kSJi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       4.0,
       195000.0,
       19.0,
       780000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'idid3Ce55jlHkjlrZ7kSJi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       40.0,
       188000.0,
       19.0,
       7520000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'idid3Ce55jlHkjlrZ7kSJi'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       1368000.0,
       19.0,
       2736000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RjMf3XKDpGfKRjYFeiyaSb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TARJETA DE CONTROLADOR CENTRAL - BACKHUS SERIE A',
       1.0,
       15426000.0,
       19.0,
       15426000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'oxeIrlLdS1D4gEboh6FfYO'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       830000.0,
       19.0,
       830000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       196000.0,
       19.0,
       196000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR BACKHUS 16.30 - REF. A323',
       1.0,
       69000.0,
       19.0,
       69000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE BACKHUS 16.30 - REF. A3726 - A292',
       1.0,
       58000.0,
       19.0,
       58000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS 16.30 - REF. RS3988 - REF. DA2772',
       1.0,
       122452.0,
       19.0,
       122452.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS 16.30 - REF. RS3703 - REF. DA4772',
       1.0,
       133000.0,
       19.0,
       133000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'RX3iKnTG360ZTR6kmff40f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA MOTOR DE ROTOR - DIN912 (BCC) M24 x 280 - 12.9',
       1,
       196000.0,
       19.0,
       196000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'uP6F6OC8BXL99xZHQYjbbg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RADIADOR DE ACEITE HIDRÁULICO - BACKHUS 17.55',
       1.0,
       15840000.0,
       19.0,
       15840000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QD3MbolWLgNVT2G3aBQQKt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 22*3',
       5.0,
       13000.0,
       19.0,
       65000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lkhebsOKSUHIGO099xFXpP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 26*3',
       5.0,
       14000.0,
       19.0,
       70000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lkhebsOKSUHIGO099xFXpP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORING DE VITON PARA BLOQUE CONTROL DE ROTOR - REF. 19*3',
       2.0,
       12500.0,
       19.0,
       25000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lkhebsOKSUHIGO099xFXpP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN - REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24',
       1.0,
       1018000.0,
       19.0,
       1018000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DplTqqI1351lwwmY6uVVMF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       2.0,
       837800.0,
       19.0,
       1675600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'lv0rYZ0ftFoG5tWvsiwiZq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       6912000.0,
       19.0,
       6912000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jkUqWvkOEPisxqGOSOGRlM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       60.0,
       17200.0,
       19.0,
       1032000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'aDwInjfAvIlIRKe3wQW2jK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       60.0,
       3200.0,
       19.0,
       192000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'aDwInjfAvIlIRKe3wQW2jK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       60.0,
       3200.0,
       19.0,
       192000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'aDwInjfAvIlIRKe3wQW2jK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       5200000.0,
       19.0,
       5200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LsiZQpicryALU7y69zbsWb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA FILTRO TANQUE HIDRAULICO BACKHUS 17,55',
       1.0,
       428000.0,
       19.0,
       428000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'bvXZ369hq480t23Z7gtkLC'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       144.0,
       2200.0,
       19.0,
       316800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LsiZQpicryALU7y69zbsWb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       144.0,
       1500.0,
       19.0,
       216000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LsiZQpicryALU7y69zbsWb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ALTERNADOR DE MOTOR YANMAR (12 V 80 A) - REF. 12998-77200 -- YANMAR 4TNV88',
       1.0,
       1995000.0,
       19.0,
       1995000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FMvbn3OVpq5hN0xtgDOZyT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO PARA MANGUERA DE HD',
       4.0,
       1710500.0,
       19.0,
       6842000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SLjMIfB9VLLOi4wugRBqrz'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE COMBUSTIBLE VOLVO PENTA',
       1.0,
       12570000.0,
       19.0,
       12570000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       396900.0,
       19.0,
       4762800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'POwTCOthRPoGeybjXOK1CP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212000.0,
       19.0,
       212000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       954000.0,
       19.0,
       954000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fT3tDaoI1Ps5AelW8e4tGb'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       2.0,
       1720000.0,
       19.0,
       3440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'V7uLKcvhgqgQlD5HPs7t1B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000)  --P553000--P559000',
       2.0,
       332000.0,
       19.0,
       664000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'V7uLKcvhgqgQlD5HPs7t1B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       95.0,
       17200.0,
       19.0,
       1634000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'V7uLKcvhgqgQlD5HPs7t1B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DE SENSOR DE PRESIÓN DE COMBUSTIBLE EN RIEL REF. 21880678 - PINES REF. 1-968849-3 x 4 -- CUBIERTA REF. 1534791-1 x 1',
       1.0,
       43800.0,
       19.0,
       43800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'INYECTOR DE MOTOR VOLVO PENTA',
       6.0,
       3933700.0,
       19.0,
       23602200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUBERIA DE SISTEMA DE INYECCIÓN VOLVO PENTA - REF. 21832751 + REF. 21832753 + REF. 21832757 + REF. 21832762 + REF. 21832764 + REF. 21832766',
       6.0,
       550000.0,
       19.0,
       3300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       26350000.0,
       19.0,
       26350000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'MduVi5PYdHuUlBY78QV1L5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR DE SENSOR DE PRESIÓN DE COMBUSTIBLE EN RIEL REF. 21880678 - PINES REF. 1-968849-3 x 4 -- CUBIERTA REF. 1534791-1 x 1',
       1.0,
       39000.0,
       19.0,
       39000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Sd0FSUwh8FMq2jHMZmleR1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR CONTROLADOR VOLVO BK COMPLETO (INCL. PINES) - PINES REF. 1241375-1 x 56 -- PINES REF. 1-968851-3 x 6 -- CUBIERTA REF. 141882-1 x 1',
       1.0,
       224000.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Sd0FSUwh8FMq2jHMZmleR1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONECTOR CONTROLADOR VOLVO GY COMPLETO (INCL. PINES) - PINES REF. 1241375-1 x 56 -- PINES REF. 1-968851-3 x 6 -- CUBIERTA REF. 141882-1 x 1',
       1.0,
       224000.0,
       19.0,
       224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Sd0FSUwh8FMq2jHMZmleR1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PINES PARA CONECTOR HEAVY MATE (MACHO Y HEMBRA) - REF. VN01 016 0002 1 -- REF. VN02-016-0002-2',
       300.0,
       11000.0,
       19.0,
       3300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Sd0FSUwh8FMq2jHMZmleR1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE FILTRACIÓN INTERNA DE COMBUSTIBLE VOLVO - FILTRO REF. 21746575',
       1.0,
       3067000.0,
       19.0,
       3067000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AlTYf93z0me7vlDICcptNy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO - REF. 31.06.012 (REF 22296415N)',
       1.0,
       555700.0,
       19.0,
       555700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'AlTYf93z0me7vlDICcptNy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE REFRIGERANTE MOTOR VOLVO - SUST. A REF. 3801872 INCL. REF. 21795852',
       1.0,
       5283000.0,
       19.0,
       5283000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Czbz2iQ8uXiJ4YvwMRB8Qf'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       100.0,
       1850.0,
       19.0,
       185000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEAzWRT5KCq0jZQDw1bKyM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       100.0,
       2700.0,
       19.0,
       270000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YEAzWRT5KCq0jZQDw1bKyM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TOBERA INYECTOR DE COMBUSTIBLE (VOLVO) - INCL. REF. 21442526 + REF. 21859185',
       6.0,
       900000.0,
       19.0,
       5400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTROVÁLVULA SOBREALIMENTACIÓN DEL TURBO (VOLVO)',
       1.0,
       1561200.0,
       19.0,
       1561200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       200.0,
       17200.0,
       19.0,
       3440000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       200.0,
       3800.0,
       19.0,
       760000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       7.0,
       750000.0,
       19.0,
       5250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       2.0,
       618000.0,
       19.0,
       1236000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       50.0,
       154600.0,
       19.0,
       7730000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       6.0,
       180000.0,
       19.0,
       1080000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       6.0,
       180000.0,
       19.0,
       1080000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       393000.0,
       19.0,
       4716000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       2.0,
       2009400.0,
       19.0,
       4018800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       2.0,
       435000.0,
       19.0,
       870000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '0tuKFUGGkBdQg4zz3oOhyj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       2.0,
       1995000.0,
       19.0,
       3990000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qyZdYZZ6mNUcTjx6uOqYgy'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       805000.0,
       19.0,
       805000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mdfwKECeQtP88hqEFnjBpo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       393000.0,
       19.0,
       4716000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'jFoRNIKM8b9Hb63imrWd4d'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR PIN MASTER PARA CADENA B1',
       1.0,
       282100.0,
       19.0,
       282100.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'btanc1Rbg8DLQksPht14mG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA DE DISTRIBUCIÓN (VOLVO) - REF. 8PK1750',
       1.0,
       170000.0,
       19.0,
       170000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'btanc1Rbg8DLQksPht14mG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR MAP (VOLVO)',
       1.0,
       823000.0,
       19.0,
       823000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'S7hYFGbA4tfWiPTXY8eRf9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE VACÍO DE AIRE - REF. 34.99.013',
       1.0,
       972000.0,
       19.0,
       972000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'S7hYFGbA4tfWiPTXY8eRf9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VEOLIA B55 - REF. FS1000 -- P551000',
       1.0,
       159000.0,
       19.0,
       159000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'S7hYFGbA4tfWiPTXY8eRf9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA VOLVO - REF. 31.19.768',
       1.0,
       454000.0,
       19.0,
       454000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'S7hYFGbA4tfWiPTXY8eRf9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE VOLVO - REF. 31.06.012 (REF 22296415N)',
       1.0,
       555700.0,
       19.0,
       555700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'S7hYFGbA4tfWiPTXY8eRf9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA MULTIFUNCIONAL BOMBA S90R250',
       2.0,
       5871950.0,
       19.0,
       11743900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA ANTIRETORNO ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. CXDA-XFN -- (MANIFOLD ROTOR)',
       1.0,
       255550.0,
       19.0,
       255550.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'VALVULA DE PRESION ENFRIAMIENTO BLOQUE DE ROTOR SERIE 17.XX - REF. DPBA-LDN -- (MANIFOLD ROTOR)',
       1.0,
       812250.0,
       19.0,
       812250.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL KA, KIT EDC PARA BOMBA DE ROTOR BACKHUS S90R250',
       1.0,
       8995930.0,
       19.0,
       8995930.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROL ELÉCTRICO 24V PARA SISTEMA CLEANFIX - BACKHUS 17.XX REF. 45.08.030',
       1.0,
       6488500.0,
       19.0,
       6488500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS 21.5X - 17.5X - SUST. A REF. 64.71.11M-505',
       1.0,
       11685000.0,
       19.0,
       11685000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'GhV3NPwXRCDNbXbT7FznoN'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       45.0,
       3800.0,
       19.0,
       171000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fj1SBRL1VS463KG1PDUrRx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       45.0,
       3800.0,
       19.0,
       171000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fj1SBRL1VS463KG1PDUrRx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       155.0,
       17500.0,
       19.0,
       2712500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fj1SBRL1VS463KG1PDUrRx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA BACKHUS 17.5X - REF. P550848',
       1.0,
       220000.0,
       19.0,
       220000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fj1SBRL1VS463KG1PDUrRx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARNÉS DE CABLES VOLVO (COMPLETO) INCL. 23247460 + 21760081',
       1.0,
       14245000.0,
       19.0,
       14245000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e4hhL0SFZWKzhiqlXnJkiK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212500.0,
       19.0,
       212500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       526000.0,
       19.0,
       526000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'AGUA DESMINERALIZADA',
       2.0,
       100000.0,
       19.0,
       200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE MOBIL COOLANT (20L/5GAL)',
       1.0,
       1957500.0,
       19.0,
       1957500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       1,
       0.0,
       19.0,
       0.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       1,
       0.0,
       19.0,
       0.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1,
       0.0,
       19.0,
       0.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YyEm1eonb2fhXd26OuS6WV'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE HIDRÁULICO ISO VG 68 (55 GAL)',
       1.0,
       3900000.0,
       19.0,
       3900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'LnEW7cRyr4PxjGS4bQnig9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PALANCA DE CONTROL DEL JOYSTICK DE ROTOR BACKHUS 21.XX (CAN)',
       1.0,
       1750000.0,
       19.0,
       1750000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CWGQacSpCalSgF4XBobChG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE ROTOR - INCL. REF. 42.06.022 & REF.42.21.11K-E136',
       1.0,
       3830000.0,
       19.0,
       3830000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'CWGQacSpCalSgF4XBobChG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       7050000.0,
       19.0,
       7050000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9IxWGfgNhVE1QDf4Goxig6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE MANDO DE MOTOR VOLVO (RELÉ) - REF. 21918597',
       1.0,
       1650000.0,
       19.0,
       1650000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9jOar4fvq6iny7w4v4nOKj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       22636000.0,
       19.0,
       22636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rJAS7UEHAdmHXy0uWTahDM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PINES PARA CONECTOR HEAVY MATE (MACHO Y HEMBRA) - REF. VN01 016 0002 1 -- REF. VN02-016-0002-2',
       300.0,
       11990.0,
       19.0,
       3597000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PINES PARA CONECTOR DE CONTROLADOR',
       60.0,
       8700.0,
       19.0,
       522000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       350000.0,
       19.0,
       1050000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       805000.0,
       19.0,
       805000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1985000.0,
       19.0,
       1985000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN 9/16" BACKHUS AXX - PRESION DE TRABAJO / PRESIÓN DE TRASLACIÓN -- 4 - 20 mA; DEUTSCH DT04-3P; 0 - 400 bar -- REF. 46.02.158 HYDAK HDA 847K-A-0400-000',
       1.0,
       1350000.0,
       19.0,
       1350000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FUENTE TRANSFORMADOR 24VDC - 12VDC',
       1.0,
       1940000.0,
       19.0,
       1940000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'f7yTD9MvRtTpgiqBA9KmlS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       805000.0,
       19.0,
       805000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'SRc8EtVhTP842fAhjMGrf2'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS - TORNILLO M12 x 60 GRADO 8',
       48.0,
       1500.0,
       19.0,
       72000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Rw31023WAFOtGQZRfhccu6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA SPROCKET DE TRASLACION BACKHUS - REF. M16 x 60',
       16.0,
       12000.0,
       19.0,
       192000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Rw31023WAFOtGQZRfhccu6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA REDUCTOR DE TRASLACION - 17*254*34MM',
       16.0,
       800.0,
       19.0,
       12800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Rw31023WAFOtGQZRfhccu6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       2200.0,
       19.0,
       633600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Rw31023WAFOtGQZRfhccu6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       1800.0,
       19.0,
       518400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Rw31023WAFOtGQZRfhccu6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)',
       2.0,
       1898775.0,
       19.0,
       3797550.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hXX9ud5u1mvmBLoQ7njtQD'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'AGUA DESMINERALIZADA',
       4.0,
       97000.0,
       19.0,
       388000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hXX9ud5u1mvmBLoQ7njtQD'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE REFRIGERANTE MOTOR VOLVO - SUST. A REF. 3801872 INCL. REF. 21795852',
       1.0,
       6018850.0,
       19.0,
       6018850.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hXX9ud5u1mvmBLoQ7njtQD'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'Tornillo Avellanedo 20*60',
       10.0,
       38000.0,
       19.0,
       380000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'slWKOxnQKBhhLAuJ9nuvIZ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EMPAQUE DE TAPA VÁLVULA PARA MOTOR VOLVO PENTA TAD853',
       1.0,
       872030.0,
       19.0,
       872030.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'hXX9ud5u1mvmBLoQ7njtQD'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE TRASLACION SERIE A - VERSIÓN NUEVA -- PROVIDENCIA, RISARALDA, MANUELITA, MAYAGÜEZ - REF. 46.02.165',
       1.0,
       2207000.0,
       19.0,
       2207000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PV6Bqo4CkthOrkEinF7BKl'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PORTACARRILES (GUÍA INFERIOR DE CADENA) - BACKHUS AXX',
       2.0,
       1390750.0,
       19.0,
       2781500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Oq5iJfbPT4DjH57wsQWiyX'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TARJETA DE CONTROLADOR CENTRAL - BACKHUS SERIE A',
       1.0,
       15426000.0,
       19.0,
       15426000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'emf1vJbFZAGUvhWM8kxQkM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       1.6,
       19,
       460.80
FROM cotizaciones c
WHERE c.appsheet_row_id = '2NH4w57Wvs1IfhzHa6ZcZJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       0.8,
       19,
       230.40
FROM cotizaciones c
WHERE c.appsheet_row_id = '2NH4w57Wvs1IfhzHa6ZcZJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       5374.0,
       19,
       5374.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2NH4w57Wvs1IfhzHa6ZcZJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 3/2 VIAS (HD / SUBIR PALAS & TAPA ROTOR) CONECTOR DIN - REF. ROX1-042D21 / 24V',
       1.0,
       980000.0,
       19.0,
       980000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DT5lBUHQhxWF0unUiTHy5C'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ELECTRO-VALVULA 2/2 VIAS (BAJAR PALAS & TAPA ROTOR) CONECTOR DIN - REF. 64.51.028 - HYDRAFORCE REF. SV08-20-0-N-DG24',
       1.0,
       1080000.0,
       19.0,
       1080000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DT5lBUHQhxWF0unUiTHy5C'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE SERVICIOS TANDEM BACKHUS 16.5X - REF. PRN 26+11 D SC 37 G',
       1.0,
       8272685.0,
       19.0,
       8272685.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NMTEWwGrkcHDjKJKPUDgBc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE VENTILADOR SERIE 16',
       1.0,
       4965512.0,
       19.0,
       4965512.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NMTEWwGrkcHDjKJKPUDgBc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACOPLE CENTAFLEX PARA BOMBA ROTOR',
       1.0,
       7980000.0,
       19.0,
       7980000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NMTEWwGrkcHDjKJKPUDgBc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PARA CABINA CLAAS X10 - CONTIENE 1 FILTRO',
       4.0,
       306000.0,
       19.0,
       1224000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mTEvmfsMnwSC49IvDrNUhB'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       2.0,
       22100000.0,
       19.0,
       44200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'laEucBXybeo7pHLjvTwaJ6'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740900.0,
       19.0,
       740900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7dxad91LQo3icAb8OhPnDE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7dxad91LQo3icAb8OhPnDE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7dxad91LQo3icAb8OhPnDE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212500.0,
       19.0,
       212500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7dxad91LQo3icAb8OhPnDE'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TERMOSTATO PARA MOTOR ISD SS',
       1.0,
       938000.0,
       19.0,
       938000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '86UMmIRBVOJvJ75wQGo0lu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT BOMBA DE AGUA USL GAS SS',
       1.0,
       1900000.0,
       19.0,
       1900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '86UMmIRBVOJvJ75wQGo0lu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       5200000.0,
       19.0,
       10400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       6.0,
       502000.0,
       19.0,
       3012000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACION B1 BACKHUS - Z=21 -- REF. VA3298 / BACKHUS 16.5X - BACKHUS 17.5X - BACKHUS A.5X',
       1.0,
       1250000.0,
       19.0,
       1250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS XX.5X',
       1.0,
       5200000.0,
       19.0,
       5200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       288.0,
       3700.0,
       19.0,
       1065600.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       288.0,
       3300.0,
       19.0,
       950400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       20700000.0,
       19.0,
       20700000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BxJvWkLhvePRf1hvp7nxch'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       1.0,
       5200000.0,
       19.0,
       5200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'v94NqFyorugmYc94QFbQ2q'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA ZAPATA M12 * 40MM - PASO 1,0',
       144.0,
       2200.0,
       19.0,
       316800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'v94NqFyorugmYc94QFbQ2q'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA ZAPATA M12',
       144.0,
       1500.0,
       19.0,
       216000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'v94NqFyorugmYc94QFbQ2q'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL ELEVACION ROTOR BACKHUS 21.5X - 17.5X - SUST. A REF. 64.71.11M-505',
       1.0,
       9978000.0,
       19.0,
       9978000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUysBs1oT8yz9dwNIuj20r'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       50.0,
       17500.0,
       19.0,
       875000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUysBs1oT8yz9dwNIuj20r'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       50.0,
       3000.0,
       19.0,
       150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUysBs1oT8yz9dwNIuj20r'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       50.0,
       2000.0,
       19.0,
       100000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUysBs1oT8yz9dwNIuj20r'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       21754000.0,
       19.0,
       21754000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'JUysBs1oT8yz9dwNIuj20r'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       905000.0,
       19.0,
       905000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'DvVkWqoYzJfSA2T0CjIdGT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO SECADOR BUNDY PARA A/C BACKHUS - DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)',
       1.0,
       783000.0,
       19.0,
       783000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qAZj9LuEyomuDOgXvvMEi5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS B55 - HOMOLOGADO FRIOKALI SERPENT X METRO 20TA 441K020P (REF:  2026)',
       1.0,
       2104000.0,
       19.0,
       2104000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'qAZj9LuEyomuDOgXvvMEi5'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS A38 - INCL. BLOWER & MODULO DE CONTROL PWM PARA BLOWER A/C',
       1.0,
       3334000.0,
       19.0,
       3334000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2wIf4MPmp8gv07iVfLlMnW'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'NIPLE DE GRASA SERIE A - PEDIR CON ARANDELA DE COBRE REF. 68.06.002',
       2.0,
       385000.0,
       19.0,
       770000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Y0Yv1jyBKrnLao9hsVSM4f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ADAPTADOR PARA NIPLE DE GRASA TENSOR DE CADENA',
       2.0,
       902000.0,
       19.0,
       1804000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'PnUh6hjAgqm4cImIjED3V7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SEAL FOR GREASE NIPPLE',
       8.0,
       75000.0,
       19.0,
       600000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OO0XsiS4NyQNH9bKpDtUuY'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONDENSADOR PARA A/C BACKHUS A55',
       1.0,
       5400000.0,
       19.0,
       5400000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kz4bkjcIZgquBJdTvDRbKK'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO SECADOR BUNDY PARA A/C BACKHUS - DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)',
       1.0,
       926000.0,
       19.0,
       926000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '76r8hD7vMMuq50A6lL9Fv7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       1398000.0,
       19.0,
       1398000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3gtPCoQPQcZmsmasll7TMt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COMPRESOR DE A/C BACKHUS B55 - NACIONAL- UNIVERSAL DE AIRE ASIA U4664 709 EN V 12V OREJAS',
       1.0,
       2657000.0,
       19.0,
       2657000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'itZDR3TvG0uzslwPdpQFET'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE HIDRÁULICO ISO VG 68 PAIL (5 GAL) - REF. MOBIL HYDRAULIC AW 68 PAIL',
       7.0,
       491000.0,
       19.0,
       3437000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3oIu6YOFyhismcT8HkXptM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       599000.0,
       19.0,
       599000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3oIu6YOFyhismcT8HkXptM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       2.0,
       750000.0,
       19.0,
       1500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3oIu6YOFyhismcT8HkXptM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       979000.0,
       19.0,
       1958000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3oIu6YOFyhismcT8HkXptM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABINA BACKHUS 17.XX',
       1.0,
       34828500.0,
       19.0,
       34828500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1KEKsYvmAW5bkqVtSkwmGg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       14848000.0,
       19.0,
       29696000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '6hUmQB68pNBfKrq5WJnCh7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA EN V BACKHUS A55 (CUMMINS) - REF. 3289941 - CARGADOR SEM656 - REF. 8PK1763 (20-2411)',
       1.0,
       902000.0,
       19.0,
       902000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'T3rF3GMtj4OGsBCDVN8pWD'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212500.0,
       19.0,
       212500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       158000.0,
       19.0,
       158000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       636000.0,
       19.0,
       636000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'e5AjchY6v4S5MVVr6XakL4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A45 - DONALDSON REF. P785390',
       1.0,
       539000.0,
       19.0,
       539000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A45 - DONALDSON REF. P785391',
       1.0,
       223000.0,
       19.0,
       223000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740000.0,
       19.0,
       740000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A45 - REF. LF3970',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212500.0,
       19.0,
       212500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '1ZhBkipDInXAbAioRSIyIL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACIÓN BACKHUS',
       1.0,
       19455000.0,
       19.0,
       19455000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VJ6VJX3KfrP446cmoaU9Wt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'UNIDAD DE FILTRACIÓN DE ACEITE HIDRÁULICO BACKHUS - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       8105000.0,
       19.0,
       16210000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VJ6VJX3KfrP446cmoaU9Wt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       979000.0,
       19.0,
       1958000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VJ6VJX3KfrP446cmoaU9Wt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONDENSADOR PARA A/C BACKHUS - DIM. 650x570x45 SUST. 45.01.015 (BACKHUS A55 / BACKHUS A38)',
       1.0,
       2008000.0,
       19.0,
       2008000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '39TeXVNBKHJNctJEx6NNZB'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 081-111',
       3.0,
       750000.0,
       19.0,
       2250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TVQoP9U12GSr5JAmz0SkP9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO EN LINEA DE ALTA PRESION HD 040-110',
       1.0,
       732000.0,
       19.0,
       732000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TVQoP9U12GSr5JAmz0SkP9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V5.1240-07 - BACKHUS AXX (ARGO E 328-156)',
       1.0,
       2678000.0,
       19.0,
       2678000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TVQoP9U12GSr5JAmz0SkP9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       7134400.0,
       19.0,
       7134400.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'irXaNxGLIMeAsZI4be1Mx0'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO SECADOR BUNDY PARA A/C BACKHUS - DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)',
       1.0,
       783000.0,
       19.0,
       783000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sTKdqilILdm8dHFtGMUpzS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS B55 - HOMOLOGADO FRIOKALI SERPENT X METRO 20TA 441K020P (REF:  2026)',
       1.0,
       2104000.0,
       19.0,
       2104000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sTKdqilILdm8dHFtGMUpzS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COMPRESOR DE A/C BACKHUS B55 - NACIONAL- UNIVERSAL DE AIRE ASIA U4664 709 EN V 12V OREJAS',
       1.0,
       2657000.0,
       19.0,
       2657000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'sTKdqilILdm8dHFtGMUpzS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO SECADOR BUNDY PARA A/C BACKHUS - DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)',
       1.0,
       783000.0,
       19.0,
       783000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a7aMe2bvYwyEprMVkdp5Ft'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS B55 - HOMOLOGADO FRIOKALI SERPENT X METRO 20TA 441K020P (REF:  2026)',
       1.0,
       2104000.0,
       19.0,
       2104000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a7aMe2bvYwyEprMVkdp5Ft'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PATÍN TENSOR CARGADOR SEM656 - REF: 0795131 (CUMMINS)',
       1.0,
       1070000.0,
       19.0,
       1070000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'YVbXDl2g9vtuTVMqwPXKF4'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       523380.0,
       19.0,
       523380.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eGkIV1pGnjX1IGNbIYLa0S'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1720000.0,
       19.0,
       1720000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eGkIV1pGnjX1IGNbIYLa0S'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eGkIV1pGnjX1IGNbIYLa0S'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOTONERA DE 12 SELECTORES BACKHUS B55 - SUST. A REF. 46.05.038',
       1.0,
       2795000.0,
       19.0,
       2795000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eex5hSmEFeh94PzQ6Q1NYX'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS A55 - ORIGINAL EGGERSMANN',
       1.0,
       4106000.0,
       19.0,
       4106000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3x34HCXti2cd0kxF9lXYHM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1437000.0,
       19.0,
       1437000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VJ6VJX3KfrP446cmoaU9Wt'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       8.0,
       396000.0,
       19.0,
       3168000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gY6gyj71CKMkMt5eucSCxS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       52.0,
       178000.0,
       19.0,
       9256000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gY6gyj71CKMkMt5eucSCxS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO AVELLANADO PARA APOYO DE ROTOR - DIN 7991 M20x40 10.9',
       4.0,
       32000.0,
       19.0,
       128000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '53To6J64b8c5WLl8oegjHI'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       3.0,
       350000.0,
       19.0,
       1050000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EblAG0gzpAyKTQr0ziv9AF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       2.0,
       523380.0,
       19.0,
       1046760.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EblAG0gzpAyKTQr0ziv9AF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE FILTRO DE AIRE PARA MOTOR BACKHUS A55 - DONALDSON REF. X770693 INCL. REF. P785590/P785401',
       1.0,
       1069000.0,
       19.0,
       1069000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EblAG0gzpAyKTQr0ziv9AF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A55 - REF. LF9009 (UPGRADE FROM LF3000) - Homologado de Amazon',
       2.0,
       332000.0,
       19.0,
       664000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EblAG0gzpAyKTQr0ziv9AF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       2.0,
       435000.0,
       19.0,
       870000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EblAG0gzpAyKTQr0ziv9AF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR PRINCIPAL BACKHUS A55 - HYDAC HY-TTC 580',
       1.0,
       14078000.0,
       19.0,
       14078000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'H7QJvuK4pVmxXfAZfDj3kX'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE TRASLACION BACKHUS A5X',
       1.0,
       13278000.0,
       19.0,
       13278000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'g3aGZCiRH9H2GyGmalaSXG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR VOLVO PENTA TAD853VE, 235 kW @ 2200 RPM',
       1.0,
       135005729.0,
       19.0,
       135005729.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9FQmCKa5jaE46XHJeRg39q'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTOR DE ROTOR BACKHUS SMA2200',
       1.0,
       112420000.0,
       19.0,
       112420000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BmWbH6o5rxbjI6hxNZMbXm'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       25.0,
       192000.0,
       19.0,
       4800000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QaOTNRdvNCkXk6cGPBOv0P'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       1.0,
       3150000.0,
       19.0,
       3150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ioAYIxPjX5dbVPYqX8nCHT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA MOTOR DE ROTOR - DIN912 (BCC) M24 x 280 - 12.9',
       1,
       209500.0,
       19.0,
       209500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ioAYIxPjX5dbVPYqX8nCHT'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOTONERA DE 12 SELECTORES BACKHUS B55 - SUST. A REF. 46.05.038',
       1.0,
       2795000.0,
       19.0,
       2795000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '81jGByJYJQCj73It3RP15B'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA DE LLENADO DE ACEITE HIDRAULICO',
       1.0,
       599000.0,
       19.0,
       599000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'aeT1sAdZbl4SVE75Bmm3zM'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ROTOR BACKHUS A55 (INOX)',
       1.0,
       81253000.0,
       19.0,
       81253000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'fvNLoFjGiHPiHOzC6bWIuk'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1950000.0,
       19.0,
       1950000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'VvFfehwwaraxPkUygYYbMq'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1437000.0,
       19.0,
       1437000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4LRT6i9kDKl0hVEjKS51ix'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       2.0,
       3150000.0,
       19.0,
       6300000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OWbmuPEp5m1BglR4ZXy3U3'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JUNTA ROTATIVA - BACKHUS HD 90 20 S - BACKHUS 16.XX - BACKHUS 17.XX',
       2.0,
       6482900.0,
       19.0,
       12965800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '3rCs3iTEKsF9oxl9wMHVhx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELLO PARA EJE DE MOTOR DE ROTOR SMA2200 - SELLO DOBLE LABIO 170 x 200 x 12 (WDR BABSL)',
       3.0,
       680000.0,
       19.0,
       2040000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pxPVXr3uA0U6mz4yFuPRWh'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       3.0,
       3150000.0,
       19.0,
       9450000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pxPVXr3uA0U6mz4yFuPRWh'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL DE PALA-GUÍA BACKHUS B55 - INCLU. VÁLVULAS',
       2.0,
       5732000.0,
       19.0,
       11464000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'K6Z7FMHxrQ7gXnH0Ns96pJ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TABLERO PRINCIPAL - PROYECTO AGROSUPER',
       1.0,
       2573.43,
       19,
       2573.43
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EXTENSIÓN DE TABLERO - PROYECTO AGROSUPER',
       1.0,
       70.38,
       19,
       70.38
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TABLERO DE POTENCIA - PROYECTO AGROSUPER',
       1.0,
       168.57,
       19,
       168.57
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COFRE CONTROLADORES - PROYECTO AGROSUPER',
       1.0,
       202.67,
       19,
       202.67
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESTRUCTURA POSTERIOR CABINA - PROYECTO AGROSUPER',
       1.0,
       29.9,
       19,
       29.90
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOPORTE AMORTIGUADOR DE CABINA - PROYECTO AGROSUPER',
       2.0,
       16.45,
       19,
       32.90
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'AMORTIGUADOR DE CABINA - PROYECTO AGROSUPER',
       2.0,
       20.41,
       19,
       40.82
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONJUNTO EVAPORADOR & MOTOVENTILADORES - PROYECTO AGROSUPER',
       1.0,
       299.78,
       19,
       299.78
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONSOLA SECCIÓN DISPLAY - PROYECTO AGROSUPER',
       1.0,
       99.68,
       19,
       99.68
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BRAZO SOPORTE IZQUIERDO - PROYECTO AGROSUPER',
       1.0,
       116.29,
       19,
       116.29
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BRAZO SOPORTE DERECHO - PROYECTO AGROSUPER',
       1.0,
       116.29,
       19,
       116.29
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESTRUCTURA SOPORTE DE DISPLAY HMI - PROYECTO AGROSUPER',
       1.0,
       19.94,
       19,
       19.94
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA DENTADA PARA SENSOR DE VELOCIDAD DE ROTOR - PROYECTO AGROSUPER',
       2.0,
       1.66,
       19,
       3.32
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ESTRUCTURA SOPORTE DE SENSOR DE VELOCIDAD ROTOR - PROYECTO AGROSUPER',
       1.0,
       3.32,
       19,
       3.32
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLEADO DE POTENCIA - PROYECTO AGROSUPER',
       1.0,
       755.45,
       19,
       755.45
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FUENTE TRANSFORMADOR 24VDC - 12VDC',
       1.0,
       81.4,
       19,
       81.40
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE IGNICIÓN - PROYECTO AGROSUPER',
       1.0,
       110.38,
       19,
       110.38
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BASE DE JOYSTICK DE ROTOR - PROYECTO AGROSUPER',
       1.0,
       236.73,
       19,
       236.73
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE ROTOR - INCL. REF. 42.06.022 & REF.42.21.11K-E136',
       1.0,
       256.81,
       19,
       256.81
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS (CAN) - BACKHUS 21.XX - BACKHUS A5X',
       1.0,
       2008.56,
       19,
       2008.56
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'DISPLAY HMI CR1080 - BACKHUS 21.XX',
       1.0,
       490.08,
       19,
       490.08
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE REFRIGERANTE - BACKHUS 17.5X',
       1.0,
       83.64,
       19,
       83.64
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE COMBUSTIBLE - PROYECTO AGROSUPER',
       1.0,
       377.65,
       19,
       377.65
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE TRABAJO - REF. IFM PA3020 - BACKHUS 21.5X',
       1.0,
       243.25,
       19,
       243.25
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESION DE CARGA PT5502 - IFM REF. PT5502',
       1.0,
       232.55,
       19,
       232.55
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE CARCAZA PT5504 - IFM REF. PT5504',
       1.0,
       232.55,
       19,
       232.55
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       140.88,
       19,
       140.88
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       2.0,
       178.94,
       19,
       357.88
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE SUCCIÓN DE ACEITE - SUCO REF. 0110-40402-1-014 -- (0.1 - 1 BAR) -- DEUTSCH DT04-2P -- NBR SEAL -- M12x1.5',
       1.0,
       60.1,
       19,
       60.10
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE PRESIÓN DE RETORNO DE ACEITE - BACKHUS AXX',
       1.0,
       74.86,
       19,
       74.86
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - MIRILLA - REF. FSK-127-2.4/O/-/12/SES - BACKHUS 21.XX',
       1.0,
       384.8,
       19,
       384.80
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       210.0,
       19,
       210.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR PRINCIPAL CR0032 - BACKHUS A5X (VOLVO) - BACKHUS 21.5X',
       1.0,
       218.31,
       19,
       218.31
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR SECUNDARIO CR2532 - BACKHUS A5X (VOLVO)',
       1.0,
       208.25,
       19,
       208.25
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PUERTO DE CONEXIÓN ETHERNET - PROYECTO AGROSUPER',
       1.0,
       81.4,
       19,
       81.40
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR PARADA DE EMERGENCIA - PROYECTO AGROSUPER',
       1.0,
       92.97,
       19,
       92.97
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR ON/OFF - PROYECTO AGROSUPER',
       2.0,
       12.27,
       19,
       24.54
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR CON RETORNO - REF. HELLA 6GM 004 570-221 - GIRAR PALA-GUÍA',
       2.0,
       17.69,
       19,
       35.38
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PULSADOR COMBINADO - REF. HELLA 6RH 004 570-311 - PARABRISAS',
       1.0,
       24.69,
       19,
       24.69
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MARQUILLA PULSADOR - PARQUEO - PROYECTO AGROSUPER',
       1.0,
       5.8,
       19,
       5.80
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MARQUILLA PULSADOR - AC - PROYECTO AGROSUPER',
       1.0,
       5.77,
       19,
       5.77
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MARQUILLA PULSADOR - NEGRO - PROYECTO AGROSUPER',
       1.0,
       4.93,
       19,
       4.93
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MARQUILLA PULSADOR - ROJO - PROYECTO AGROSUPER',
       1.0,
       4.93,
       19,
       4.93
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MARQUILLA PULSADOR - PARABRISAS - PROYECTO AGROSUPER',
       1.0,
       5.58,
       19,
       5.58
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BASE PULSADOR - PROYECTO AGROSUPER',
       2.0,
       7.91,
       19,
       15.82
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TAPA LISA PULSADOR - PROYECTO AGROSUPER',
       12.0,
       0.84,
       19,
       10.08
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELECTOR DE VELOCIDADES DE BLOWER AC - PROYECTO AGROSUPER',
       1.0,
       26.28,
       19,
       26.28
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PERILLA SELECTOR DE LUCES - PROYECTO AGROSUPER',
       3.0,
       3.8,
       19,
       11.40
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SELECTOR DE LUCES - PROYECTO AGROSUPER',
       3.0,
       8.76,
       19,
       26.28
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLEADO DE CONTROL - PROYECTO AGROSUPER',
       1.0,
       2954.73,
       19,
       2954.73
FROM cotizaciones c
WHERE c.appsheet_row_id = 'KTD6wqH2ZhiDHznN0hbwIw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       1.0,
       1950000.0,
       19.0,
       1950000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'y3i2eqJJ2PAPbjAHiYcQcF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P RECTO 5M - REF. XS2F-M12PVC4S5M',
       1.0,
       362000.0,
       19.0,
       362000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'y3i2eqJJ2PAPbjAHiYcQcF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       905000.0,
       19.0,
       905000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'y3i2eqJJ2PAPbjAHiYcQcF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       1.0,
       362000.0,
       19.0,
       362000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'y3i2eqJJ2PAPbjAHiYcQcF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA B1 DE 36 ESLABONES PARA VOLTEADORA BACKHUS - BACKHUS 16.XX - BACKHUS 17.XX - BACKHUS AXX',
       2.0,
       5957000.0,
       19.0,
       11914000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'QChZQjL7ez2HbecJmKiQCY'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE RODAMIENTOS PARA APOYO DE ROTOR BACKHUS - 2x 6020-2RS -- 1x 6218-2RS',
       3.0,
       2224000.0,
       19.0,
       6672000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a0cjHGek8925TGjZ3LwOil'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'COMPRESOR DE A/C - SANDEN',
       1.0,
       1684000.0,
       19.0,
       1684000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'chnHQqdhU3uhHP2Aom3ODG'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'JOYSTICK DE AVANCE PARA VOLTEADORA BACKHUS (CAN) - BACKHUS 21.XX - BACKHUS A5X',
       1.0,
       8430130.0,
       19.0,
       8430130.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'l2EX1PU9th5LBxgJ83v4Xx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CADENA DE 42 ESLABONES COMPLETA CON ZAPATAS REFORZADAS PARA VOLTEADORA BACKHUS A38 - BACKHUS A38',
       2.0,
       4830000.0,
       19.0,
       9660000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SPROCKET DE TRASLACIÓN BACKHUS A38 - Z=25',
       2.0,
       944000.0,
       19.0,
       1888000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE BACKHUS A38 - REF. UF030Z0C',
       12.0,
       682000.0,
       19.0,
       8184000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RUEDA GUIA O RUEDA TENSORA COMPLETA BACKHUS A38 - INCL. ACTUADOR DE GRASA TENSOR DE CADENA',
       2.0,
       3510000.0,
       19.0,
       7020000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA SPROCKET DE TRASLACIÓN BACKHUS A38 - M14x45 - 8.8 - galv.',
       18.0,
       2100.0,
       19.0,
       37800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA SPROCKET DE TRASLACIÓN BACKHUS A38',
       18.0,
       1650.0,
       19.0,
       29700.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA RODILLO BACKHUS A38 - M14x1.5x40',
       24.0,
       2300.0,
       19.0,
       55200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA RODILLO BACKHUS A38',
       24.0,
       1200.0,
       19.0,
       28800.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'FIxkzlDwkaV6RANl5BhFsS'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       12.0,
       393000.0,
       19.0,
       4716000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       48.0,
       174000.0,
       19.0,
       8352000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       6.0,
       189000.0,
       19.0,
       1134000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA DERECHA PARA ROTOR (16mm) - 5 PERFORACIONES',
       6.0,
       189000.0,
       19.0,
       1134000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       220.0,
       17200.0,
       19.0,
       3784000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       3800.0,
       19.0,
       836000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       220.0,
       3200.0,
       19.0,
       704000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'pYhnbQdnfVOJp8XlJEX3yp'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BLOQUE DE CONTROL TRABAJO HD (CONECTOR DEUTSCH) - CONECTOR DIN: REF. 64.73.20M-410 -- REF. 64.73.20M-548',
       1.0,
       15200000.0,
       19.0,
       15200000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'p6KKOPmFkOR1BRRNTDkRVn'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       70.0,
       169000.0,
       19.0,
       11830000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       10.0,
       189000.0,
       19.0,
       1890000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       3200.0,
       19.0,
       960000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       3900.0,
       19.0,
       1170000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       300.0,
       18500.0,
       19.0,
       5550000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       24.0,
       393000.0,
       19.0,
       9432000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OHcI8b7aCvOT7AOtEzho6J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO HEXAGONAL CABEZA BRIDA M16 X 143 - TORNILLO GRADO 10 O 12 - NEGRO - PASO 2',
       20.0,
       133760.0,
       19.0,
       2675200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'E62SA11oSqIxol795Kal91'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA EN V BACKHUS A55 (CUMMINS) - REF. 3289941 - CARGADOR SEM656 - REF. 8PK1763 (20-2411)',
       1.0,
       906000.0,
       19.0,
       906000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gmNnbu2cB4A9LjAFC3IMf1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TENSOR DE CORREA BACKHUS A55 (CUMMINS)',
       1.0,
       1478000.0,
       19.0,
       1478000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gmNnbu2cB4A9LjAFC3IMf1'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       52.0,
       178000.0,
       19.0,
       9256000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7uzraJUJrDZ9qZbDz1Ppnu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       16.0,
       396000.0,
       19.0,
       6336000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '7uzraJUJrDZ9qZbDz1Ppnu'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE TRASLACIÓN BACKHUS SERIE A - HYDAC HDA 844K-A-0400-000',
       1.0,
       1300500.0,
       19.0,
       1300500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9o66VFaP359VUucKqtNv1Y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SOLENOIDE PROPORCIONAL, 24V INCL. VALVULA - TRASLACION BACKHUS A55 (CUMMINS) BONDIOLI & PAVESI',
       2.0,
       1625000.0,
       19.0,
       3250000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '9o66VFaP359VUucKqtNv1Y'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BATERÍA 12VDC/88Ah - REF. BOSCH S3 012 - 740A - 12V/88Ah',
       2.0,
       913000.0,
       19.0,
       1826000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UQaYu7m5yamLvRMWHUUukX'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       1.0,
       829500.0,
       19.0,
       829500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE PARA DIFERENCIALES 80W-90 - Shell Spirax S2 A 80W-90',
       1.0,
       212500.0,
       19.0,
       212500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A38 - REF. LF16015',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A38 - REF. FF266',
       1.0,
       215000.0,
       19.0,
       215000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A38 - REF. FS1098',
       1.0,
       142000.0,
       19.0,
       142000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A38 - DONALDSON REF. P785589',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A38 - DONALDSON REF. P785389',
       1.0,
       432000.0,
       19.0,
       432000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'ZJHutvsXXLNCRUHSQ7ch8J'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE PRIMARIO PARA MOTOR BACKHUS A45 - DONALDSON REF. P785390',
       1.0,
       539000.0,
       19.0,
       539000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2kq5TmpxhKHA8ZWkXqAL4M'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE AIRE DE SEGURIDAD PARA MOTOR BACKHUS A45 - DONALDSON REF. P785391',
       1.0,
       223000.0,
       19.0,
       223000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2kq5TmpxhKHA8ZWkXqAL4M'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE SEPARADOR DE AGUA CUMMINS BACKHUS A55 - REF. FS20121',
       1.0,
       740000.0,
       19.0,
       740000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2kq5TmpxhKHA8ZWkXqAL4M'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE COMBUSTIBLE CUMMINS BACKHUS A55 - REF. FF63054NN SUST A FF63009 (OBS) REF2: F102181XXR-G--ref: P553009',
       1.0,
       435000.0,
       19.0,
       435000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2kq5TmpxhKHA8ZWkXqAL4M'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE DE MOTOR CUMMINS BACKHUS A45 - REF. LF3970',
       1.0,
       280000.0,
       19.0,
       280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '2kq5TmpxhKHA8ZWkXqAL4M'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ACEITE DE MOTOR 15W-40 - REF. Mobil Delvac MODERN FP 15W-40 API CK-4',
       2.0,
       796320.0,
       19.0,
       1592640.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UVdZZKFa5ALrTDdQw0dB6Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REFRIGERANTE GENUINO VOLVO PENTA VCS CONCENTRADO (20L/5GAL)',
       2.0,
       1878720.0,
       19.0,
       3757440.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'UVdZZKFa5ALrTDdQw0dB6Z'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       100.0,
       169000.0,
       19.0,
       16900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA DOBLADA REFORZADA IZQUIERDA PARA ROTOR (16mm)',
       10.0,
       189000.0,
       19.0,
       1890000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       3900.0,
       19.0,
       1170000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       300.0,
       3200.0,
       19.0,
       960000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       300.0,
       18500.0,
       19.0,
       5550000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA CENTRAL REFORZADA PARA ROTOR (16mm) - 8 PERFORACIONES',
       24.0,
       393000.0,
       19.0,
       9432000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'kYYUMO0nimRlI8XeSwral9'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE TEMPERATURA DE ACEITE - BACKHUS 21.XX - BACKHUS A.XX',
       2.0,
       1950000.0,
       19.0,
       3900000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mSoUjd2lnC7Jalrw1hPuVQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE VELOCIDAD DE ROTOR - REF. E2B-M12KN08-M1-B1',
       1.0,
       905000.0,
       19.0,
       905000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mSoUjd2lnC7Jalrw1hPuVQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE NIVEL DE COMBUSTIBLE - PROYECTO AGROSUPER',
       1.0,
       1685900.0,
       19.0,
       1685900.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mSoUjd2lnC7Jalrw1hPuVQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SWITCH DE NIVEL DE ACEITE HIDRÁULICO - FLOTADOR',
       1.0,
       1451000.0,
       19.0,
       1451000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mSoUjd2lnC7Jalrw1hPuVQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CABLE DE INSTRUMENTACION M12 4P 90° 5M - REF. 653-XS2F-M12PVC4A_5M',
       5.0,
       350000.0,
       19.0,
       1750000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mSoUjd2lnC7Jalrw1hPuVQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DE BLOQUEO SECUNDARIO PARA ESCALERA DE ACCESO BACKHUS A55 - M16 x 1.5',
       3.0,
       264500.0,
       19.0,
       793500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ibu0LuM0ITVeKB09hd4qfL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'PASADOR DE BLOQUEO PRINCIPAL PARA ESCALERA DE ACCESO BACKHUS A55',
       1.0,
       583500.0,
       19.0,
       583500.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ibu0LuM0ITVeKB09hd4qfL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'APOYO DE ROTOR BACKHUS',
       1.0,
       7280000.0,
       19.0,
       7280000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'EEsCKrWaCQli0SvzUikXza'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO DE ACEITE HIDRAULICO ARGO V3.0924-08K1 - BACKHUS 16.36 - 16.5X  - 17.5X - 21.XX - B55 (ARGO E 158-168)',
       2.0,
       1385000.0,
       19.0,
       2770000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'mUx1q8Vv9EeblnYev8YUnj'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'KIT DE SELLOS ROTARY POWER SMA2200',
       1.0,
       3150000.0,
       19.0,
       3150000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'J1BwtWmB80Kgj4JAkFcBgL'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'EVAPORADOR A/C BACKHUS A38 - INCL. BLOWER & MODULO DE CONTROL PWM PARA BLOWER A/C',
       1.0,
       2189000.0,
       19.0,
       2189000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'U8A9PzYvNBdMaUTl6R1wBF'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ORUGA DE CAUCHO BACKHUS 16.30',
       2.0,
       5050000.0,
       19.0,
       10100000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'rqk6wmHcyPIOwHY343zJxx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TARJETA DE CONTROLADOR CENTRAL - BACKHUS SERIE A',
       2.0,
       15426000.0,
       19.0,
       30852000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '4978170f'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TARJETA DE CONTROLADOR CENTRAL - BACKHUS SERIE A',
       1.0,
       15426000.0,
       19.0,
       15426000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BSvZ35bfz33A94bDtX7Cmx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CONTROLADOR PRINCIPAL BACKHUS A55 - HYDAC HY-TTC 580',
       1.0,
       14078000.0,
       19.0,
       14078000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BSvZ35bfz33A94bDtX7Cmx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'DISPLAY HMI BACKHUS A55',
       1.0,
       15724000.0,
       19.0,
       15724000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'BSvZ35bfz33A94bDtX7Cmx'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'FILTRO SECADOR BUNDY PARA A/C BACKHUS - DIM. Ø70 (BACKHUS A38 - BACKHUS A45 - BACKHUS B55)',
       1.0,
       953000.0,
       19.0,
       953000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'eanAxR1kAB6SpfCIUj2epw'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'SENSOR DE PRESIÓN DE TRABAJO - REF. IFM PA3020 - BACKHUS 21.5X',
       1.0,
       2055000.0,
       19.0,
       2055000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TAYi7gSqcI109jFV5CdDjQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRASLACIÓN INTERNA SERIE A - CUMMINS',
       1.0,
       77730000.0,
       19.0,
       77730000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'TAYi7gSqcI109jFV5CdDjQ'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'CORREA EN V BACKHUS A55 (CUMMINS) - CORREA DE COMPRESOR A/C REF. AVX13X1200 SUST. A REF. 33.00.032',
       2.0,
       906000.0,
       19.0,
       1812000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = '28LcUerRNevqzyzpcZ8BpP'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'GUARDA DE INSPECCIÓN DE REDUCTOR BACKHUS B55',
       2.0,
       880600.0,
       19.0,
       1761200.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'do8gXf0NVyBJwO6tRL4Vju'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'MOTO-REDUCTOR DE TRASLACION BACKHUS 16.5X y 17.5X',
       1.0,
       34125000.0,
       19.0,
       34125000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'a27Pj2O3VefCR23cSGsO0P'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACIÓN BACKHUS 21.55 - 706',
       1.0,
       25500000.0,
       19.0,
       25500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'gKqEq1sJD50lpsOvH84ge7'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'REDUCTOR DE TRASLACION PARA MAQUINAS BACKHUS - BACKHUS 16.5X  - 17.5X - 21.XX - A.5X - B55',
       1.0,
       22932000.0,
       19.0,
       22932000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'Ny06RTa68wygCLRIbmXDfg'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'RODILLO DE APOYO PARA TREN DE RODAJE',
       6.0,
       618000.0,
       19.0,
       3708000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'HeXjmQzyCXkBcpkQkfoeDc'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'BOMBA DE TRANSFERENCIA DE COMBUSTIBLE EXTERNA BACKHUS A55',
       1.0,
       1500000.0,
       19.0,
       1500000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'OaCEqN6ivKtnCxrE6kK2Se'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'HERRAMIENTA PERIFERICA REFORZADA PARA ROTOR (16mm)',
       80.0,
       194000.0,
       19.0,
       15520000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NVQEQdSFm6QbE2N555DrZo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TORNILLO PARA HERRAMIENTA DE ROTOR',
       160.0,
       18500.0,
       19.0,
       2960000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NVQEQdSFm6QbE2N555DrZo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'ARANDELA PARA HERRAMIENTA DE ROTOR BACKHUS',
       160.0,
       3200.0,
       19.0,
       512000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NVQEQdSFm6QbE2N555DrZo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;
INSERT INTO detalle_cotizaciones (empresa_id, cotizacion_id, descripcion, cantidad, precio_unitario, iva_pct, subtotal)
SELECT (SELECT id FROM empresas LIMIT 1),
       c.id,
       'TUERCA PARA HERRAMIENTA DE ROTOR BACKHUS',
       160.0,
       3900.0,
       19.0,
       624000.00
FROM cotizaciones c
WHERE c.appsheet_row_id = 'NVQEQdSFm6QbE2N555DrZo'
  AND c.empresa_id = (SELECT id FROM empresas LIMIT 1)
LIMIT 1;

-- Items inserted: 1404, skipped (no cot): 705

-- Recalculate cotizacion totals from detalles

UPDATE cotizaciones cot SET
  subtotal = COALESCE(d.sum_subtotal, 0),
  iva = COALESCE(d.sum_iva, 0),
  total = COALESCE(d.sum_subtotal, 0) + COALESCE(d.sum_iva, 0)
FROM (
  SELECT cotizacion_id,
         SUM(subtotal) as sum_subtotal,
         SUM(subtotal * iva_pct / 100) as sum_iva
  FROM detalle_cotizaciones
  GROUP BY cotizacion_id
) d
WHERE cot.id = d.cotizacion_id;

-- Verification
SELECT 'Detalles cotizaciones' as tabla, COUNT(*) as total FROM detalle_cotizaciones;
SELECT 'Cotizaciones con valor > 0' as check, COUNT(*) FROM cotizaciones WHERE total > 0;
SELECT 'Top 5 cotizaciones por valor' as info, consecutivo, subtotal, iva, total FROM cotizaciones ORDER BY total DESC LIMIT 5;
SELECT 'Valor total cotizado' as kpi, TO_CHAR(SUM(total), 'FM$999,999,999,999') as valor FROM cotizaciones WHERE total > 0;

COMMIT;