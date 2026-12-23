#!/usr/bin/env node
/**
 * Generates Phase 1 migration SQL from AppSheet data.
 * Run: node generate-phase1.mjs > phase1.sql
 */
import { writeFileSync } from 'fs';

// === UUID Dictionaries ===

const modeloDict = {
  'ujr0-juUeC4mq99wL1E1u6': '14 28',
  'DeDXtyeN5c4AujxQ24t1Tb': '15 30',
  'B5Qb5iuStz4wQzivpxzBoc': '15 50',
  'YrEFl5FvBw4sErwBmV4m44': '16 30',
  'o63PW3LUbL4GasBrziWFv1': '16 36',
  'Ys89_l9bxT4SMDmUz6Zj41': '16 55',
  'UKf0bBUyQa4ye5QNf6iZLa': '17 50',
  'kYW7lgtrF04FYyCk6POu89': '17 55',
  'jb_KLAEz6r4HQm1mi1Bxb6': '21 43',
  'IDuMiikk5l4GQq2wYLjQXc': '21 55',
  '4OgMFmbKIG4imsOjqDEeh1': 'A 30',
  'dawnijzzNx40a4LzdaWuv1': 'A 38',
  '5m694yNt-e4imUmAYEqxT1': 'A 50',
  'R8WBgbbiBK4fmfyN2k7wC5': 'A 55',
  'oQ0diz17et4Hq-CrPPvycb': 'A 60',
  '7xVFNV7f0x4XqiNBbMnhsc': 'A 75',
  '2zCshoKbPQ4_q95VzCw_c0': 'B 55',
  'iig2jiBDlP4kyHBeZqXJN2': 'ECOFEB 36',
  'jrqHMVJ-QX4bi3HvUyZu78': 'HD 110 16S',
  'tRKg9-nHVf4_2cbbwxscQ4': 'HD 90 15S',
  '2FPmrK0c7i4g6rqY8VonB1': 'HD 90 20M',
  'CzAHoYZV4i4PqtRl0aQ612': 'HD 90 20S',
  'lwgKqPlYXi4lupubILNMB6': 'SE 250',
  'fdCPvHb95V6WSNLNUHWzJr': 'A 40',
  'J1xGKZmLb6Og8T31f5z80y': 'A 48',
  '4p_KYBgWTQ4NiX6FgcyLQ0': 'SEM656D',
  '2uJD9iLqXEBkhwOr2JzUZC': 'A 45',
  '1QgxK725PQHjE2jSb4G6jh': '17 43',
};

function getMarca(modelo) {
  if (modelo === 'SE 250') return 'FORUS';
  if (modelo === 'SEM656D') return 'SEM';
  return 'BACKHUS';
}

function mapEstado(estado) {
  switch (estado) {
    case 'OPERACIONAL': return 'operativo';
    case 'PARADA NO PROGRAMADA': return 'fuera_servicio';
    case 'DISPOSICIÓN FINAL': return 'dado_baja';
    case 'DESCONOCIDO': return 'en_reparacion';
    default: return 'operativo';
  }
}

function esc(val) {
  if (!val || val === '.' || val === 'ID' || val === 'ID.' || val === '0' || val === '-') return 'NULL';
  return "'" + val.replace(/'/g, "''") + "'";
}

function escNotNull(val) {
  if (!val) return "''";
  return "'" + val.replace(/'/g, "''") + "'";
}

// === Clientes Data (from Google Sheets) ===
const clientesRaw = [
  ["7TLfmBqmU04SM1GlUBqaDc","AGRÍCOLA CHISPITA",".","","","100% ANTICIPADO","CHISPITA","PANAMÁ","COCLE","EL HATO DE SAN JUAN DE DIOS"],
  ["XAGVNsrpjo4cuHcrT-ACH5","AGROFORESTAL UUMBAL CHIAPAS","00AUC11107015D0","Carretera villahermosa escarcega, 29960 Palenque, Chis. México","(+52) 993 319 1380","30% ANTICIPADO - 70% EX-WORKS","UUMBAL","MEXICO","CHIAPAS","PALENQUE"],
  ["J_BN8FNqoA4_uS8Zxxmoi9","AGROPARTS.","900.497.470-6","Av. 3 Nte. # 40- 209, Cali, Valle del Cauca","(+57) 602 654 08 45","100% ANTICIPADO","AGROPARTS","","",""],
  ["cf1lIqq58n4K63YfvtwLD7","ALDEAVERDE",".","Bejuco #4, Col. El Carrizal, Querétaro, QRO 76030","+(52) 442 1612737","50% ANTICIPADO - 50% EX-WORKS","ALDEAVERDE","MEXICO","QUERETARO","SANTIAGO DE QUERETARO"],
  ["OYz4Yj7_wl4KIValjgfiS2","ASMETALES","805.029.638-5","Calle 36a # 4 - 33","(+57) 602 3451344","100% ANTICIPADO","ASMETALES","COLOMBIA","VALLE","CALI"],
  ["c928LTC11v4fiO3uq0Ikc7","AV COMPOSTING",".","","","100% ANTICIPADO","AV COMPOSTING","","",""],
  ["pjK89zCOl24WEPbczHnUgb","BERGMANN",".","","","50% ANTICIPADO - 50% EX-WORKS","BERGMANN","","",""],
  ["Memt9bMz074imFJfOf87d7","BIOAGRÍCOLA DEL LLANO S.A. E.S.P.","822.000.268","Relleno Sanitario Kirpas","","30 DÍAS","BIOAGRICOLA","COLOMBIA","META","VILLAVICENCIO"],
  ["OPCPLcAG-s4hie4HtjGOmd","BIO-FEED LIMITADA.","ID","Concilio Vaticano II #6080, Vitacura, Santiago - Chile","(+56) 9 9829 1791","50% ANTICIPADO - 50% EX-WORKS","BIO-FEED","CHILE","REGION METROPOLITANA","SANTIAGO DE CHILE"],
  ["X-r6Pf8vzn4Su5Dj4lxou9","CARBONES DEL CERREJON LIMITED.","860.069.804","Calle 100 # 21-64 - Bogotá","(+57) 601 595 55 55","30 DÍAS","CERREJON","COLOMBIA","CUNDINAMARCA","BOGOTA"],
  ["pF3yHej9d14KUEdfAEt8N4","COLREMAQ SUGAR CANE SAS.","ID","","","100% ANTICIPADO","COLREMAQ","","",""],
  ["JAcglWcnmH4CytfeSx2080","COLSUGAR","900.255.214","Km. 6 Vía Cencar - Aeropuerto Palmira","(+57) 602 6694689","100% ANTICIPADO","COLSUGAR","COLOMBIA","VALLE","PALMIRA"],
  ["vJJ36LUQWa4rY3LTkGN4v0","CONIX","","","","100% ANTICIPADO","CONIX","","",""],
  ["zPbp34vd4L4NIa_AQXaV37","EGGERSMANN SERVICE GMBH","","","","30 DAYS","EGGERSMANN SERVICE","","",""],
  ["OsepzWU67L4HidgCA48va8","ENTREPALMAS","800.174.659","Manzana E, casa 12, Barrio Canaima - Vía Pedro Daza - San Martin - Meta","","30% ANTICIPADO - 70% EX-WORKS","ENTREPALMAS","COLOMBIA","META","SAN MARTIN"],
  ["Qop-Lq33h-4XqnP86wjiN9","GALAGRO","","Cr42 84-05 Itagüí, Medellín","(+57) 604 362 08 88","100% ANTICIPADO","GALAGRO","COLOMBIA","ANTIOQUIA","LA VIRGINIA"],
  ["hGhrpae4MG4MmeWmz5ulf2","GRANJA INTEGRAL","","","","100% ANTICIPADO","GRANJA INTEGRAL","","",""],
  ["OivHv49ivn482mPoTPbVie","HYDROCARE","","Cra. 36 # 7 -52","3336025074","50% ANTICIPADO - 50% EX-WORKS","HYDROCARE","COLOMBIA","VALLE","CALI"],
  ["YWBsnrzBj44pYhQ4btM2m2","IMECOL SAS","","","","100% ANTICIPADO","IMECOL","COLOMBIA","VALLE","PALMIRA"],
  ["YldcQ_SwTW4u2g3PeeJ0H2","IMPORTAREX","","Carrera 6 # 24 - 46, Cali - Valle","(+57) 6022 6618787","100% ANTICIPADO","IMPORTAREX","","",""],
  ["Z4R6kB1l4p4oIN4GU-EYud","INCUBADORA SANTANDER S.A","890.200.474-5","Km. 4 Vía Villarica Caloto, Colombia","(+57) 602 485 63 40","30 DÍAS","INCUBADORA","COLOMBIA","CAUCA","LA ARROBLEDA"],
  ["8sCB07ymEe4FmyK7EpTsc0","INDUSTRIAS DEL PATIO","","","","100% ANTICIPADO","INDUSTRIAS DEL PATIO","","",""],
  ["QKW_mBsyPT4y6dHUsYMDWb","INGENIO DEL CAUCA SAS.","891.300.237-9","Cra9 # 28 – 103","(+57) 602 418 30 00","30 DÍAS","INCAUCA","COLOMBIA","CAUCA","ORTIGAL"],
  ["fWQg-E9O5545qHDy-xK7qe","INGENIO MANUELITA","891.300.241-9","Km 7 Vía Palmira - Cerrito","(+57) 602 687 89 00","30 DÍAS","MANUELITA","COLOMBIA","VALLE","ROZO"],
  ["almTLNaDBA4VqHo35Uwo5e","INGENIO MAYAGÜEZ S.A","890.302.594-9","KM 2 Vía Florida Candelaria - Valle","(+57) 602 260 81 00","30 DÍAS","MAYAGÜEZ","COLOMBIA","VALLE","CANDELARIA"],
  ["P6cj1cBnvR4XIFYQS6SjC1","INGENIO PROVIDENCIA S.A","891.300.238-6","Carretera Central El Cerrito - Palmira","(+57) 602 438 49 50","30 DÍAS","PROVIDENCIA","COLOMBIA","VALLE","CERRITO"],
  ["9XBrNjfERj4yah46TW4Dba","INGENIO RISARALDA S.A","891.401.705-8","Cr 7 19-48 Edificio Banco Popular P 8 Oficinas","(+57) 606 335 24 75/6","30 DÍAS","RISARALDA","COLOMBIA","RISARALDA","LA VIRGINIA"],
  ["0vg2Cp0ytn4cI1JBH-C8y6","INTEGRATIVA AGROPECUARIA SAS.","901.071.157","Vía Chinchina Bodega 1 Entrada Alto Tablazo","(+57) 310 627 84 22","30% DE ANTICIPO Y 70% AL MOMENTO DE LA ENTREGA","INTEGRATIVA","COLOMBIA","CALDAS","ARAUCA"],
  ["KVmm2Uau1l49q-kWgCj7f2","LGA AGROSERVICIOS EIRL","20556021661","Cal. Cesar Vallejo Nro. 1248 Urb. Los Pinares, Los Olivos, Lima, Perú","(+51) 447 30 30","50% ANTICIPADO - 50% EX-WORKS","LGA","","",""],
  ["RPyJ8VuFrI4QycZegQuPo3","PROTISA","","Km. 45 Autop. Norte Bogotá - Tunja Vereda San Martín - Gachancipá Cundinamarca","","50% ANTICIPADO - 50% EX-WORKS","PROTISA","","",""],
  ["qFVs9y6FlU4BQImIpC6HN7","SANTA ANITA NAPOLES S.A.","900.211.167-1","Calle 70N # 3CN-275 Bodega 2","(+57) 602 685 66 66","30 DÍAS","SANTA ANITA","COLOMBIA","VALLE","PRADERA"],
  ["lp4z3d1lyh4BATVu6yGOBf","VEOLIA ASEO CALI S.A E.S.P.","900234847","Carrera 39 No. 15 - 49  Acopi - Yumbo","(+57) 316 521 85 81","30 DÍAS","VEOLIA","COLOMBIA","VALLE","LA PAILA"],
  ["W_4H3lafaz4UqtGQH1ahT3","XCARET HOTELES.","ID","","","100% ANTICIPADO","XCARET","MEXICO","QUINTANA ROO","PLAYA DEL CARMEN"],
  ["VWtVTNhqz1iLf9lkvDlaLS","KNO INGENIERÍA","800.208.128-0","Calle 36 # 7-70 Bodega 1","(+57) 602 443 65 22","30 DÍAS","KNO","","",""],
  ["jQac6PyIwgdVostuxgWJx7","INDUSTRIAS LEUNDA","890.305.010-3","Carrera 37 # 14-80 - Acopi Yumbo","(+57) 602 664 42 89","30 DÍAS","LEUNDA","","",""],
  ["VSWaf0UdWkYjW4k5kMeXrr","BIO ORGANICOS SA","800.233.256","Km 5 Vía Antigua Girardota al Hatillo - Girardota/Antioquia","(+57) 312 258 89 48","100% ANTICIPADO","BIO ORGANICOS","COLOMBIA","ANTIOQUIA","GIRARDOTA"],
  ["mEX7FR1dT94VAA4qY4Iic8","CA-TEKOM - DEVOLUCIÓN","","","","100% ANTICIPADO","CA-TEKOM","","",""],
  ["vc4NZHuIyH4l2UE-EgGXjf","BODYESTIN SAS - DEVOLUCIÓN","","","","100% ANTICIPADO","BODYESTIN","","",""],
  ["pu_jd76uWN47u6owC65W6e","LJPROCENTER - DEVOLUCIÓN","","","","100% ANTICIPADO","LJPROCENTER","","",""],
  ["3griJACK13Cna3Rh8RvsWH","POLITECNICO - MEXICO","","Av. Luis Enrique Erro S/N, Nueva Industrial Vallejo, Gustavo A. Madero, 07738 Ciudad de México, CDMX, México","","50% ANTICIPADO - 50% EX-WORKS","POLITECNICO","","",""],
  ["khqkmxFXtgduFmvBn2W0by","PALMAS DEL CESAR S.A.","","Calle 35 # 17 - 56 Oficina 1501, Edificio Davivienda, Bucaramanga, Santander","","30% ANTICIPADO - 70% EX-WORKS","PALMAS DEL CESAR","","",""],
  ["nvCwEa_epY4M2rsKe8Sg41","CÍA. GENERAL DE ACEROS","860.069.182-1","","","100% ANTICIPADO","CGA","COLOMBIA","",""],
  ["WcOPnOg9oX48uyre9cxITf","BIOCARBONO SAS ESP","901.067.025-0","Km 14 vía Mosquera - La Mesa Finca San Cayetano","(+57) 311 501 93 84","50% ANTICIPADO - 50% EX-WORKS","BIOCARBONO","COLOMBIA","CUNDINAMARCA","BOJACA"],
  ["eMxHevj8bceszK3Ht2ImWA","ACEROSCOL - DEVOLUCIÓN","","","","100% ANTICIPADO","ACEROSCOL","","",""],
  ["0JEp-KcEa94JukUweNJKH3","BANCO DE OCCIDENTE","890.300.279-4","Calle 19 No 9-50 Of 501, Pereira","(+57) 606 340 22 85","30% ANTICIPADO - 70% EX-WORKS","BANCO DE OCCIDENTE","","",""],
  ["Jwm62Fme33Yuokzhi9oIr8","LUMATECH","","Taller Central - República Oriental del Uruguay 1764 Cañuelas . Bs As","011-5930-3873","30% ANTICIPADO - 70% EX-WORKS","LUMATECH","","",""],
  ["wBZaLbKyWQh4DlwmfN1G40","AGROCOSTA - DEVOLUCIÓN","890.103.075","Carrera 67B # via 40 - 21 Barrio modelo","3114157777","100% ANTICIPADO","AGROCOSTA","","",""],
  ["1SBXH3gbC35bYCITCbsU7X","EGGERSMANN GMBH","","Rothenschlatt 18, 26203 Wardenburg - - GERMANY","(+49) (0) 4407 9133 0","30 DAYS","EGGERSMANN","ALEMANIA","OLDENBURG","WARDENBURG"],
  ["4jP2sb2bKLH3989J3JgrtS","Blastech Mining S A S","901388980-7","CR 52 CL 86 57 AP604AED","3216990423","100% ANTICIPADO","BLASTECH","","",""],
  ["GENI2aDDBuOf1i7wkAYWM1","EJEMPLO","0","","","30 DÍAS","EJEMPLO","","",""],
  ["g9QQb4vFu19OZQNmmFjtPG","CONSORCIO LAGUNA RIO FRIO","901834507","CEN INDUSTRIAL Y LOGISTICO SAN JORGE BODEGA 16","6076159848","100% ANTICIPADO","CORTO TIEMPO","","",""],
  ["M9MqbCYmiLrOS7OatyCwb2","AGRÍCOLA DEL ALTO.","900.425.220-3","VDA LAGUNETA KM 14 VIA PEREIRA ARMENIA FCA LA FORTALEZA","3156320095","30% ANTICIPADO - 70% EX-WORKS","ADA","","",""],
  ["DdJsXz6DwZwhENh0xLfsma","INVERSIONES AGROTERRA S.A.S.","901.342.230-3","Av. 4 Oeste # 7 - 143, Cali, Valle","(+57) 316 635 84 46","50% ANTICIPADO - 50% EX-WORKS","AGROTERRA","","",""],
  ["xDJxo4GydzZXUrQ7sALCMY","FUNDELEC LTDA.","800.070.184","Av. 6 oeste # 32 - 05","(602)8828630","100% ANTICIPADO","FUNDELEC","","",""],
  ["70JwzBO8pw43dpwgYv0ZTM","MULTIPARTS SERVICE S.A.S.","9013799721","CALLE 35 NORTE 3G 70","602 4082127","100% ANTICIPADO","MULTIPARTS SERVICE","","",""],
  ["gz72MIJk0C0HFYk3JYLbgZ","COFERTIL S.A.S.","901.597.129-1","TRON OCC KM 18 VDA SAN JOSE BG 46","3505568293","50% ANTICIPADO - 50% EX-WORKS","COFERTIL","COLOMBIA","CUNDINAMARCA","VDA SAN JOSE"],
  ["ETRpCoZa094TIExcjbCg17","AGRICOL","","","","100% ANTICIPADO","AGRICOL","COLOMBIA","VALLE","VILLA RICA"],
  ["V3R_y3_AKF4GqhZGxqcDg4","AGRICOLA SUPER LTDA","88680500","CAMINO LA ESTRELLA 401 SECTOR PUNTA DE CORTES","72 2356800","100% ANTICIPADO","AGROSUPER","CHILE","MELIPILLA","MELIPILLA"],
  ["TwJjJwZwcw4-QZgoBzeJfa","BIOSKA SA","","","","100% ANTICIPADO","BIOSKA SA","GUATEMALA","ESCUINTLA","LA DEMOCRACIA"],
  ["Sk9gZPCAS34HELqg1m9Fm4","DACSA","","","","100% ANTICIPADO","DACSA","HONDURAS","FRANCISCO MORAZÁN","TALANGA"],
  ["BcBT-x17rx4jqaSBlxEb21","EMCALI","","","","100% ANTICIPADO","EMCALI","COLOMBIA","VALLE","CALI"],
  ["MzX4WofkG14SIUQD1SjYX8","EPACEM","","","","100% ANTICIPADO","EPACEM","ECUADOR","SANTO DOMINGO","SANTO DOMINGO"],
  ["WT6hCRZWGP4ja2qeazpiq9","EQUITEC","","","","100% ANTICIPADO","EQUITEC","COLOMBIA","HUILA","NEIVA"],
  ["M4VeDuNLa94uU-kZZKozX6","EVAS AMBIENTALES","","","","100% ANTICIPADO","EVAS AMBIENTALES","COLOMBIA","ANTIOQUIA","MEDELLIN"],
  ["hxVGXPsfkR4By8ioDWJhV6","EXTRACTORA SAN SEBASTIANO","","","","100% ANTICIPADO","SAN SEBASTIANO","COLOMBIA","META","VIA RUBIALES"],
  ["EkmX72o4mz41E6DDrma9x7","FRIGORIFICO GUADALUPE","","","","100% ANTICIPADO","FRIGORIFICO GUADALUPE","COLOMBIA","CUNDINAMARCA","BOGOTA"],
  ["VvRH5X1mSO4KE_lReKgCy6","GIPSA","","","","100% ANTICIPADO","GIPSA","MEXICO","NUEVO LEON","LINARES"],
  ["K9NDiGfXMB4hUrgRdDr9Xf","MEZCALES ARTESANALES CASA LUMBRE.","MAC1810267S9","Carretera Federal a San Pedro, Benito Juarez No. 3, Lomas de Axocopan, Atlixco, Puebla.CP 74365","5215580097389","100% ANTICIPADO","CASA LUMBRE","MEXICO","AXOCOPAN","PUEBLA"],
  ["iwivhiruQE4EUUVKapTTw5","POLIGROW","","","","100% ANTICIPADO","POLIGROW","COLOMBIA","META","MAPIRIPAN"],
  ["iqFIPx2V3J4FE_xTmrOKrc","PRONACA","","","","100% ANTICIPADO","PRONACA","ECUADOR","SANTO DOMINGO","SANTO DOMINGO"],
  ["WtTO87JZ4A47I5l-FAUxR2","RILESUR","76.671.390-4","","","100% ANTICIPADO","RILESUR","CHILE","VALDIVIA","PAILLACO"],
  ["sGVwCYhXIs4CeTC3TszKh3","VOLTA - ECOMAULE SPA","99539220-8","Américo Vespucio 0800, Quilicura. Santiago, Chile.","","100% ANTICIPADO","VOLTA","CHILE","REGIÓN DEL MAULE","CAMARICO"],
  ["iQs08cQgnN4yU2YFGk2XWa","COMPONENTES INDUSTRIALES","","13 Avenida 17-38, Zona 10 Guatemala, Ciudad 01010, C.A.","+502 2312-1700","50% ANTICIPADO - 50% EX-WORKS","COMPONENTES","GUATEMALA","GUATEMALA","CIUDAD DE GUATEMALA"],
  ["xFUhwtvfJ4hs9OhDc4agic","TERRASABIA AGRO SAS","901476414-7","Carrera 32  6 SUR 45 UN BOSQUES DE LA CASCADA 1107","3175009758","30% ANTICIPADO - 70% EX-WORKS","TERRASABIA","COLOMBIA","ANTIOQUIA","MEDELLIN"],
  ["-upzLBeLBk4x6IHEh9ho5d","BIOTERRA","ID","","","50% ANTICIPADO - 50% EX-WORKS","BIOTERRA","URUGUAY","MONTEVIDEO","MONTEVIDEO"],
  ["FOAA6FVZQY4ku-EEuBQ2He","VITATERRA.","ID.","DORADOS DEL SOL, URUGUAY","","50% ANTICIPADO - 50% EX-WORKS","VITATERRA","URUGUAY","MONTEVIDEO","MONTEVIDEO"],
  ["m1YoE0EPpk4UYvmZ43hZ-e","AVICOLA PRODHIN","","","","50% ANTICIPADO - 50% EX-WORKS","PRODHIN","URUGUAY","MONTEVIDEO","MONTEVIDEO"],
  ["EgGkNL_Ixc4KuvhPQz18O8","PATRON SPIRITS.","ID","","","50% ANTICIPADO - 50% EX-WORKS","PATRON","MEXICO","JALISCO","ATOTONILCO"],
  ["gZxxPNjiwiOO6VnN6rg3dB","ERCAST SUR S.A","30-71776119-3","43 ENTRE 183 Y 184 4421, LISANDRO OLMOS (SUDESTE) 1901 - BUENOS AIRES","","70% ANTICIPADO - 30% EX-WORKS","ERCAST SUR","ARGENTINA","PROVINCIA DE BUENOS AIRES","BUENOS AIRES"],
  ["WsUVFaTwYz8i19W5jq4PPu","TECNISERVICIOS DIESEL S.A.S","901274631-1","KILOMETRO 18 VIA ESPINAL","3182840607","100% ANTICIPADO","TECNISERVICIOS","COLOMBIA","TOLIMA","ESPINAL"],
  ["l7nr7AWYyb8gZ5oXRK0Os6","INGENIO SAN CARLOS","891.900.129-6","KILOMETRO 7 VIA RIOFRIO PALOMESTIZO","(602) 2311515","40% ANTICIPADO - 60% EX-WORKS","SAN CARLOS","COLOMBIA","VALLE DEL CAUCA","RIOFRIO"],
  ["kBM7p8npBCFY5K5o4Qcefv","BIO-ABONOS GAIA S.A.S","811043227-1","Vda la Tolva FCA las Tapias","3176364611","30% ANTICIPADO - 70% EX-WORKS","GAIA","COLOMBIA","ANTIOQUIA",""],
  ["dpa61GpfrpQodXspTdSBwr","RECONSTRUCTORA SERVIRODAJES S.A.S","800212675-3","Carrera 30 #   10 - 249, Yumbo","3137978824","100% ANTICIPADO","SERVIRODAJES","COLOMBIA","VALLE DEL CAUCA","CALI"],
  ["iqi8Q136ahf2lsVy6e5Jvo","EMPRESA DE ASEO DE BUCARAMANGA SA E.S.P.","804006674","PAR INTERCAMBIADOR VIAL AV QUEBRADA SECA CON CRA 15 MD CCIAL 1 BRR GRANADA","6077000488","30% ANTICIPADO - 70% EX-WORKS","EMAB","COLOMBIA","SANTANDER","BUCARAMANGA"],
  ["K4eP7yOWs4JVKfdOEGDOAg","DELIFLOR AMERICAS SAS","901544539","LT B FCA MANZANARES KM 3 VIA RIONEGRO","3227316256","30% ANTICIPADO - 70% EX-WORKS","DELIFLOR","COLOMBIA","ANTIOQUIA","RIO NEGRO"],
  ["vy6mHajoBPYJb0ltruB7l7","TRANSPORTES AVITRANS.","ID","","","100% ANTICIPADO","AVITRANS","CHILE","VALPARAISO","QUILPUE"],
  ["GHtzJURd5mHBgrfZwIFGGT","AVICOLA EL GUAMITO S.A.S.","890209157","Kilometro 5 Via Palenque, Florida Blanca, Parque Industrial La Fortuna Bodega , Giron Santander.","3115895957","50% ANTICIPADO - 50% EX-WORKS","GUAMITO","COLOMBIA","SANTANDER","FLORIDA BLANCA"],
  ["ydVHbv1stHV1jbwpLIZ7eq","I+D CONSULTING S.S","3071 85 88 363","Patagonia (Argentina)","2804608886","30% ANTICIPADO - 70% EX-WORKS","I+D CONSULTING","ARGENTINA","PATAGONIA","PATAGONIA"],
  ["Dxju3rA5B6sfug31pimZQh","GENVAL SAS","900586301","CL 98 21 50 OF 902","6017436210","30% ANTICIPADO - 70% EX-WORKS","GENVAL SAS","COLOMBIA","BOGOTA DC","BOGOTA DC"],
  ["D1fvh8BEVyBq3dNqtxn0tG","Julian David Muñoz Suarez","1049635356-1","","320 8429607","30% ANTICIPADO - 70% EX-WORKS","Julian David Muñoz Suarez","Colombia","Boyaca","Tunja"],
  ["uREl6tbwX64769Oy2GjFK5","COMPAÑÍA PALMA TICA S.A.","-","","","100% ANTICIPADO","PALMA TICA","COSTA RICA","",""],
  ["eGVRoTExB50ajKBjnlsrwO","EMPRESA PUBLICA DE ALCANTARILLADO DE SANTANDER S.A E.S.P","900.115.931","CL 24 23 68 BRR ALARCON","6076059377","30% ANTICIPADO - 70% EX-WORKS","EMPAS S.A","Colombia","Santander","Bucaramanga"],
  ["M3kZiKwA7c4NLAbmCvsUmr","Oscar Andrés Díaz León","1095813137","Meta, Colombia","","30% ANTICIPADO - 70% EX-WORKS","Oscar Andrés Díaz León","Colombia","Meta",""],
  ["JsqdJ6xzKfTAAOBHNFXjyH","HONDUPALMA","18039002001811","","","50% ANTICIPADO - 50% EX-WORKS","HONDUPALMA","HONDURAS","YORO","GUAYMITAS"],
  ["RTQwC4NwyZ2OtddlyinmHU","ASMETALES INGENIERIA SAS","901679595","CALLE 36A No. 4-33 Barrio las Delicias","3153719785","30 DÍAS","ASMETALES INGENIERIA SAS","COLOMBIA","VALLE DEL CAUCA","CALI"],
  ["gtRDGXpcBrZUSB21H46Y56","TRACTO SERVICIOS Y REPUESTOS ZOMAC SAS","901606591","CALLE 6 No. 11-21 CENTRO","3164733888","100% ANTICIPADO","1","COLOMBIA","VALLE DEL CAUCA","PRADERA"],
  ["ryJoIT7vHmhqkDNByZCuiy","TECNOLACGROUP S.A","155716212-2-2021","Capellanía Coclé.","","70% ANTICIPADO - 30% EX-WORKS","TECNOLACGROUP S.A","Panamá","Capellanía Coclé.","Capellanía Coclé."],
  ["UqANK5Twp2MHSKoV1OHsHv","GLOBAL PARTS AND EQUIPMENT SAS","901534041-2","CARRERA  35A 13 91","314833200","100% ANTICIPADO","GLOBAL PARTS AND EQUIPMENT SAS","COLOMBIA","VALLE DEL CAUCA","CALI"],
  ["aK7aYDLc6v8mlFeJ1A6XJh","AVÍCOLA NACIONAL S.A. - AVINAL","8909116251","La Unión - Antioquia","","30% ANTICIPADO - 70% EX-WORKS","AVINAL","COLOMBIA","ANTIOQUIA","LA UNIÓN"],
  ["Ls9IFu7qRAYPrjqx0RCkU3","MOLINA HYDRAULICS SAS","900.861.53-4","AVENIDA 3 NORTE 32N 63","(602)3797717","100% ANTICIPADO","MOLINA HIDRAULICS SAS","Colombia","VAC",""],
  ["ae87rlG1lj6DgCWqKxUSzc","BIOPROCESOS S.A.S.","811.046.761-7","TV 5 D CR 39 174 IN 401","3116307644","100% ANTICIPADO","BP COLOMBIA","COLOMBIA","ANTIOQUIA","MEDELLÍNE"],
  ["gAlK8ID41bkLGKa6MyyWr4","INDUSTRIAS OLEOPALMA S.A.","ID","TAPACHULA, CHIAPAS, MÉXICO.","52 916 3458150","50% ANTICIPADO - 50% EX-WORKS","OLEOPALMA","MEXICO","CHIAPAS","PALENQUE"],
  ["TtrmHUnAIswRZ53x0V5XD9","AVICOLA TRIPLE A S.A.S.","900.294.923-9","Km 25 vía Ibagué-Espinal. Departamento de Tolima","","70% ANTICIPADO - 30% EX-WORKS","TRIPLE A","COLOMBIA","TOLIMA","IBAGUE"],
  ["bYw9B4uK7Q3iyn0k8qMT5U","VEOLIA ASEO BUGA S.A. E.S.P.","815000649","CALLE 6 10-80","6012283583","30 DÍAS","VEOLIA ASEO BUGA S.A. E.S.P.","COLOMBIA","VALLE","BUGA"],
  ["xfSGs326dtm9pH5Adcp8yp","ACEITES MANUELITA SAS.","900015051-6","CENTRO COMERCIAL VILLACENTRO VILLAVICENCIO META","(608)6611666","30 DÍAS","MANUELITA ACEITES Y ENERGIA SAS","Colombia","META","VILLAVICENCIO"],
  ["6aziMWDPmThzTQcMIJvpXh","BIOSOIL S.A.S E.SP","901.566.486-3","Km 2, Vereda Flor de Damas, Cuchara Larga, Cartago, Valle","3104129565","30% ANTICIPADO - 70% EX-WORKS","BIOSOIL","COLOMBIA","VALLE DEL CAUCA","CARTAGO"],
  ["ZMkkIUPhbObE1njIXmt7e8","MAINPORT SPA","78.120.054-9","Parcela 20-A Santa Rosa Esmeralda, Melipilla","56958351778","100% ANTICIPADO","MAINPORT SPA","CHILE","Parcela 20-A Santa Rosa Esmeralda, Melipilla","Melipilla"],
  ["HFLLYgkihUGjszLREp6Smt","IMPORTADORA EL GRAN TORNILLO SAS","8903195359","CARRERA 5 No: 24 45","6028823114","100% ANTICIPADO","IMPORTADORA EL GRAN TORNILLO SAS","COLOMBIA","VALLE DEL CAUCA",""],
  ["3Puzqil8YrO7KlcCD5PzBl","SERVICIO DE MANTENCIONES NACHA LTDA","76.517.669-7","","","100% ANTICIPADO","NACHA LTDA","CHILE","",""],
];

// === Máquinas Data (from Google Sheets) ===
const maquinasRaw = [
  ["Wlu-Avfd4e4jm7TCyf90k1","14 28 EMCALI","ujr0-juUeC4mq99wL1E1u6","BcBT-x17rx4jqaSBlxEb21","No","PARADA NO PROGRAMADA","","","",""],
  ["1wdKvopMcB4EisJA7rLPu6","14 28 GUADALUPE","ujr0-juUeC4mq99wL1E1u6","EkmX72o4mz41E6DDrma9x7","No","DESCONOCIDO","","","",""],
  ["JzY3-0tka34cMotHIlVw04","13798","DeDXtyeN5c4AujxQ24t1Tb","WT6hCRZWGP4ja2qeazpiq9","No","DESCONOCIDO","","","",""],
  ["jApeoR1nvI4-qmE5Pttb0f","265","B5Qb5iuStz4wQzivpxzBoc","M4VeDuNLa94uU-kZZKozX6","Si","OPERACIONAL","","","",""],
  ["MJid5H5WHJ4c2V3XLWl-2b","894","YrEFl5FvBw4sErwBmV4m44","Qop-Lq33h-4XqnP86wjiN9","Si","OPERACIONAL","","","",""],
  ["glWfVW5N-N4QEhq5UYRwr5","876","YrEFl5FvBw4sErwBmV4m44","Memt9bMz074imFJfOf87d7","Si","OPERACIONAL","","","",""],
  ["Tfc_IUAxnm4bEU4HQVKuv1","848","YrEFl5FvBw4sErwBmV4m44","qFVs9y6FlU4BQImIpC6HN7","Si","OPERACIONAL","","","",""],
  ["y2I55MO1zu4lULWRdr-L78","992","YrEFl5FvBw4sErwBmV4m44","iqFIPx2V3J4FE_xTmrOKrc","No","DESCONOCIDO","","","",""],
  ["jOmHI9zhJA4VUeMRGhugL7","996","YrEFl5FvBw4sErwBmV4m44","iqFIPx2V3J4FE_xTmrOKrc","No","DESCONOCIDO","","","",""],
  ["45Y4cJ-kzQ4PUIyHWpPVS4","828","YrEFl5FvBw4sErwBmV4m44","iqFIPx2V3J4FE_xTmrOKrc","Si","OPERACIONAL","","","",""],
  ["icFWbZjIz_4LaUKkVwFt40","786","o63PW3LUbL4GasBrziWFv1","gz72MIJk0C0HFYk3JYLbgZ","No","OPERACIONAL","","","",""],
  ["T_IBdaAkDp4bu7evvn-DLa","103280","Ys89_l9bxT4SMDmUz6Zj41","QKW_mBsyPT4y6dHUsYMDWb","Si","OPERACIONAL","","","103280",""],
  ["CGmtrPuksw4-eh7fC8eoJ0","105980","Ys89_l9bxT4SMDmUz6Zj41","QKW_mBsyPT4y6dHUsYMDWb","Si","OPERACIONAL","","","",""],
  ["n1uZWmrHEL4X2cHNk5RUUc","410","Ys89_l9bxT4SMDmUz6Zj41","P6cj1cBnvR4XIFYQS6SjC1","Si","OPERACIONAL","","","923858",""],
  ["u6cbPm-YgG48q9yZHYcCh1","R55 1","kYW7lgtrF04FYyCk6POu89","P6cj1cBnvR4XIFYQS6SjC1","No","DISPOSICIÓN FINAL","","","928300",""],
  ["QarCgfertg4OEXWUbnQf82","448 06","Ys89_l9bxT4SMDmUz6Zj41","almTLNaDBA4VqHo35Uwo5e","No","DISPOSICIÓN FINAL","","","",""],
  ["SR7TUpW9md4gIbIffObx6d","442","Ys89_l9bxT4SMDmUz6Zj41","9XBrNjfERj4yah46TW4Dba","No","DISPOSICIÓN FINAL","","","",""],
  ["Yk0DVirOry4zYzad9dPij5","515","UKf0bBUyQa4ye5QNf6iZLa","OsepzWU67L4HidgCA48va8","Si","OPERACIONAL","","","",""],
  ["wJkZgW02FO4S2fEkyTAmO9","892","UKf0bBUyQa4ye5QNf6iZLa","hxVGXPsfkR4By8ioDWJhV6","Si","OPERACIONAL","","","",""],
  ["wGXtn3E-pp4EUq1DfxJiJ0","915","UKf0bBUyQa4ye5QNf6iZLa","Z4R6kB1l4p4oIN4GU-EYud","Si","OPERACIONAL","","","",""],
  ["2ZNqQkyY7i4f63ZDfBtRhb","716","kYW7lgtrF04FYyCk6POu89","almTLNaDBA4VqHo35Uwo5e","No","DISPOSICIÓN FINAL","","","",""],
  ["_BN_hh7w9K4fuXFNvzfwgb","R55 2","kYW7lgtrF04FYyCk6POu89","9XBrNjfERj4yah46TW4Dba","Si","OPERACIONAL","","","6902",""],
  ["0-DiyeVFQL4TEXZSkpXTLf","969","jb_KLAEz6r4HQm1mi1Bxb6","0vg2Cp0ytn4cI1JBH-C8y6","Si","OPERACIONAL","","","",""],
  ["hcVIHXSJhE4eikTyF26wK5","1000","IDuMiikk5l4GQq2wYLjQXc","P6cj1cBnvR4XIFYQS6SjC1","Si","OPERACIONAL","","","928597",""],
  ["RqsqTgAjS34CmlsI92QDK5","1167","4OgMFmbKIG4imsOjqDEeh1","6aziMWDPmThzTQcMIJvpXh","Si","OPERACIONAL","","","",""],
  ["-z1wItgiKs4fECapuhoig9","1468","dawnijzzNx40a4LzdaWuv1","W_4H3lafaz4UqtGQH1ahT3","Si","OPERACIONAL","","","",""],
  ["H_srxsSbsu4NEb2PUmWa10","1157","5m694yNt-e4imUmAYEqxT1","Z4R6kB1l4p4oIN4GU-EYud","Si","OPERACIONAL","","","",""],
  ["Ob-vWdjhh-4vIxcdNxqnse","1105","R8WBgbbiBK4fmfyN2k7wC5","QKW_mBsyPT4y6dHUsYMDWb","Si","OPERACIONAL","","","120758",""],
  ["W2CtTTt5_B4BMUpqnUg601","1335","R8WBgbbiBK4fmfyN2k7wC5","almTLNaDBA4VqHo35Uwo5e","Si","OPERACIONAL","","","",""],
  ["5PzIHoO0Wo4JUAinJXEZc0","1556","R8WBgbbiBK4fmfyN2k7wC5","almTLNaDBA4VqHo35Uwo5e","Si","OPERACIONAL","","","",""],
  ["1Y8EDVh0TO45e3ZbfY6oMa","1164","R8WBgbbiBK4fmfyN2k7wC5","9XBrNjfERj4yah46TW4Dba","Si","OPERACIONAL","","","",""],
  ["rrUSIGy9AA4YE8bs-8XSb8","1190","oQ0diz17et4Hq-CrPPvycb","XAGVNsrpjo4cuHcrT-ACH5","Si","OPERACIONAL","","","",""],
  ["q_oTGnzr5A4CMmJvt-E43b","1200","7xVFNV7f0x4XqiNBbMnhsc","V3R_y3_AKF4GqhZGxqcDg4","Si","OPERACIONAL","","","",""],
  ["GMljt9pKXY4MAUQ36w8KF5","1281","2zCshoKbPQ4_q95VzCw_c0","lp4z3d1lyh4BATVu6yGOBf","Si","OPERACIONAL","","","",""],
  ["TiCmxGoBA_4LELnXSCIGud","1282","2zCshoKbPQ4_q95VzCw_c0","lp4z3d1lyh4BATVu6yGOBf","Si","OPERACIONAL","","","",""],
  ["8EBeHhQyHj4AI0dCdB6mLa","827","iig2jiBDlP4kyHBeZqXJN2","ETRpCoZa094TIExcjbCg17","No","DESCONOCIDO","","","",""],
  ["8Js3Eb8Xa-4X2mPl_RtSqa","ECOFEB 36 EPACEM","iig2jiBDlP4kyHBeZqXJN2","MzX4WofkG14SIUQD1SjYX8","No","DESCONOCIDO","","","",""],
  ["NSk7e6c9eQ4-uULYX0l3-9","937","jrqHMVJ-QX4bi3HvUyZu78","OYz4Yj7_wl4KIValjgfiS2","No","PARADA NO PROGRAMADA","","","",""],
  ["3YRUKbfGid4aAbeA1P8qb9","442 HD","tRKg9-nHVf4_2cbbwxscQ4","9XBrNjfERj4yah46TW4Dba","Si","OPERACIONAL","","","",""],
  ["MYoJGqNyAv49uRuWzRFRQ1","441 HD","tRKg9-nHVf4_2cbbwxscQ4","P6cj1cBnvR4XIFYQS6SjC1","Si","OPERACIONAL","","","",""],
  ["jR4EJsyNTe4_6H4YB-v0z0","897","2FPmrK0c7i4g6rqY8VonB1","hxVGXPsfkR4By8ioDWJhV6","No","PARADA NO PROGRAMADA","","","",""],
  ["YMEl0QqIcD4Pm_5br2n_Wd","HD 90 20S 1","CzAHoYZV4i4PqtRl0aQ612","QKW_mBsyPT4y6dHUsYMDWb","Si","OPERACIONAL","","","103281",""],
  ["ZIOjOqBksU4euP4g2GzqZb","HD 90 20S 2","CzAHoYZV4i4PqtRl0aQ612","QKW_mBsyPT4y6dHUsYMDWb","Si","OPERACIONAL","","","108303",""],
  ["FARahx-BmR4RYq8G8fSgx4","410 HD","CzAHoYZV4i4PqtRl0aQ612","almTLNaDBA4VqHo35Uwo5e","Si","PARADA NO PROGRAMADA","","","",""],
  ["j_5FRxkcZF44A5_9kwfjl1","743","CzAHoYZV4i4PqtRl0aQ612","almTLNaDBA4VqHo35Uwo5e","Si","OPERACIONAL","","","",""],
  ["tE1l22Qx514MeHNoiHHeB1","548","CzAHoYZV4i4PqtRl0aQ612","P6cj1cBnvR4XIFYQS6SjC1","Si","OPERACIONAL","","","921035",""],
  ["n3EG-INtpb4tI6uBJqouK9","1079","CzAHoYZV4i4PqtRl0aQ612","9XBrNjfERj4yah46TW4Dba","Si","OPERACIONAL","","","",""],
  ["Aj3gzIQqKC4_ex97XBN3G5","686","lwgKqPlYXi4lupubILNMB6","VvRH5X1mSO4KE_lReKgCy6","Si","OPERACIONAL","","","",""],
  ["PZ5eIQ8l0IBk3T0xS8ea7A","1488","R8WBgbbiBK4fmfyN2k7wC5","fWQg-E9O5545qHDy-xK7qe","Si","OPERACIONAL","","","",""],
  ["A0CsfIBgBnytLH1m0exWNh","1512","CzAHoYZV4i4PqtRl0aQ612","fWQg-E9O5545qHDy-xK7qe","Si","OPERACIONAL","","","",""],
  ["W4LpPHB36nI9iMceOw7urZ","1461","2zCshoKbPQ4_q95VzCw_c0","sGVwCYhXIs4CeTC3TszKh3","Si","OPERACIONAL","","","",""],
  ["uoRwbDc1vBVmm9QM61pO2k","1506","4OgMFmbKIG4imsOjqDEeh1","7TLfmBqmU04SM1GlUBqaDc","Si","OPERACIONAL","","","",""],
  ["zW72OmVbRjzBIig84u9XL9","1507","4OgMFmbKIG4imsOjqDEeh1","K9NDiGfXMB4hUrgRdDr9Xf","Si","OPERACIONAL","","","",""],
  ["iFSpxvL2MTrtDT2vZSMfFm","1612","R8WBgbbiBK4fmfyN2k7wC5","P6cj1cBnvR4XIFYQS6SjC1","Si","OPERACIONAL","","","",""],
  ["xLnqRDl7jC1kPgaqvYloZB","1537","fdCPvHb95V6WSNLNUHWzJr","TwJjJwZwcw4-QZgoBzeJfa","Si","OPERACIONAL","","","",""],
  ["aomvnDZigSajZ95HJxhjwJ","1598","J1xGKZmLb6Og8T31f5z80y","Sk9gZPCAS34HELqg1m9Fm4","Si","OPERACIONAL","","","",""],
  ["dwd8jNzJEeZamkw22VRncu","1634","dawnijzzNx40a4LzdaWuv1","qFVs9y6FlU4BQImIpC6HN7","Si","OPERACIONAL","","","",""],
  ["XZeYbinraZv14qleti2GOh","1646","7xVFNV7f0x4XqiNBbMnhsc","WtTO87JZ4A47I5l-FAUxR2","Si","OPERACIONAL","","","",""],
  ["EdH2JnhpPzqQCLbDsaDX7g","1339","4OgMFmbKIG4imsOjqDEeh1","cf1lIqq58n4K63YfvtwLD7","Si","OPERACIONAL","","","",""],
  ["m2H2k6KJXXIhZsbmIpFf0Q","1657","dawnijzzNx40a4LzdaWuv1","W_4H3lafaz4UqtGQH1ahT3","Si","OPERACIONAL","","","",""],
  ["lqN9wYj4bMd7BoWuYzWNWA","1665","fdCPvHb95V6WSNLNUHWzJr","-upzLBeLBk4x6IHEh9ho5d","Si","OPERACIONAL","","","",""],
  ["iSeiEEtLspweIpCDMvoY9q","1566","4OgMFmbKIG4imsOjqDEeh1","FOAA6FVZQY4ku-EEuBQ2He","No","PARADA NO PROGRAMADA","","","",""],
  ["MFAHoIRFZy13dkA5v6LHiH","1571","4OgMFmbKIG4imsOjqDEeh1","m1YoE0EPpk4UYvmZ43hZ-e","Si","OPERACIONAL","","","",""],
  ["Fo7PeE3eAH8R9KcnW8ctvt","1659","5m694yNt-e4imUmAYEqxT1","EgGkNL_Ixc4KuvhPQz18O8","Si","OPERACIONAL","","","",""],
  ["WUoMVYtTvysbtMMd7ydyyO","00656CS5303320","4p_KYBgWTQ4NiX6FgcyLQ0","lp4z3d1lyh4BATVu6yGOBf","Si","OPERACIONAL","","","",""],
  ["OWGmUypFXExxJkTnLGfJGY","1673","R8WBgbbiBK4fmfyN2k7wC5","9XBrNjfERj4yah46TW4Dba","Si","OPERACIONAL","","","",""],
  ["0vqMcWyTCisBLGGD7nQ5Uz","1690","2uJD9iLqXEBkhwOr2JzUZC","vy6mHajoBPYJb0ltruB7l7","Si","OPERACIONAL","","","",""],
  ["EdTfYPJSwTAU2tkSn4UopX","1684","dawnijzzNx40a4LzdaWuv1","GHtzJURd5mHBgrfZwIFGGT","Si","OPERACIONAL","","","",""],
  ["pBGop77OPxIdTvyH6D9XhM","810","1QgxK725PQHjE2jSb4G6jh","JsqdJ6xzKfTAAOBHNFXjyH","Si","OPERACIONAL","","","",""],
  ["LPrHIVMp4QEQrPI0LCcSat","814","kYW7lgtrF04FYyCk6POu89","V3R_y3_AKF4GqhZGxqcDg4","Si","OPERACIONAL","","","",""],
  ["bdoXZdO5ale3d4tcGTD8CO","1706","CzAHoYZV4i4PqtRl0aQ612","almTLNaDBA4VqHo35Uwo5e","Si","OPERACIONAL","","","",""],
  ["mIB7Gbd1SwoHxbR4JM089h","1724","2uJD9iLqXEBkhwOr2JzUZC","qFVs9y6FlU4BQImIpC6HN7","Si","OPERACIONAL","","","",""],
  ["7K3xVuFjYxtgClabVDruKL","1719","7xVFNV7f0x4XqiNBbMnhsc","V3R_y3_AKF4GqhZGxqcDg4","Si","OPERACIONAL","","","",""],
  ["Byvic1E1MK1mHBpaKM0bUq","1762","R8WBgbbiBK4fmfyN2k7wC5","almTLNaDBA4VqHo35Uwo5e","Si","OPERACIONAL","","","",""],
];

// Build client UUID → name lookup
const clientDict = {};
for (const c of clientesRaw) {
  clientDict[c[0]] = c[1]; // Row ID → Cliente name
}

// === Generate SQL ===
const lines = [];

lines.push('-- ASM·360° Phase 1 Migration: Clientes + Activos from AppSheet');
lines.push('-- Generated: ' + new Date().toISOString());
lines.push('-- Run with: psql -U asmetales -d asmetales_dev -f phase1.sql');
lines.push('');
lines.push('BEGIN;');
lines.push('');

// Step 1: Get empresa_id
lines.push('-- Step 1: Store empresa_id');
lines.push("DO $$");
lines.push("DECLARE");
lines.push("  eid UUID;");
lines.push("BEGIN");
lines.push("  SELECT id INTO eid FROM empresas LIMIT 1;");
lines.push("  IF eid IS NULL THEN");
lines.push("    RAISE EXCEPTION 'No empresa found';");
lines.push("  END IF;");
lines.push("");

// Step 2: Delete seed data (cascade will handle FK)
lines.push("  -- Step 2: Clear seed data");
lines.push("  DELETE FROM activos_cmms WHERE empresa_id = eid;");
lines.push("  DELETE FROM clientes WHERE empresa_id = eid;");
lines.push("");

// Step 3: Insert real clients
lines.push("  -- Step 3: Insert " + clientesRaw.length + " real clients");
for (const c of clientesRaw) {
  const nombre = escNotNull(c[1].substring(0, 200));
  const nit = esc(c[2] ? c[2].substring(0, 20) : '');
  const direccion = esc(c[3] ? c[3].substring(0, 300) : '');
  const telefono = esc(c[4] ? c[4].substring(0, 50) : '');
  const forma_pago = esc(c[5] ? c[5].substring(0, 100) : '');
  const nombre_corto = esc(c[6] ? c[6].substring(0, 50) : '');
  const pais = esc(c[7] ? c[7].substring(0, 100) : '');
  const departamento = esc(c[8] ? c[8].substring(0, 100) : '');
  const ciudad = esc(c[9] ? c[9].substring(0, 100) : '');

  lines.push(`  INSERT INTO clientes (empresa_id, nombre, nit, direccion, telefono, forma_pago, nombre_corto, pais, departamento, ciudad, activo)`);
  lines.push(`  VALUES (eid, ${nombre}, ${nit}, ${direccion}, ${telefono}, ${forma_pago}, ${nombre_corto}, ${pais}, ${departamento}, ${ciudad}, true);`);
}
lines.push("");

// Step 4: Insert machines as activos
lines.push("  -- Step 4: Insert " + maquinasRaw.length + " machines as activos_cmms");
for (const m of maquinasRaw) {
  const serial = m[1];
  const modeloUuid = m[2];
  const companiaUuid = m[3];
  const activa = m[4] === 'Si';
  const estadoRaw = m[5];
  const sede = m[8] || '';
  const codInterno = m[9] || '';

  const modelo = modeloDict[modeloUuid] || 'DESCONOCIDO';
  const marca = getMarca(modelo);
  const nombre = escNotNull(`${marca} ${modelo} SN:${serial}`);
  const codigo = escNotNull((codInterno || serial).substring(0, 50));
  const serie = escNotNull(serial.substring(0, 100));
  const estado = escNotNull(mapEstado(estadoRaw));
  const ubicacion = esc(sede.substring(0, 100));
  const clienteNombre = clientDict[companiaUuid];

  if (!clienteNombre) {
    lines.push(`  -- WARNING: No client found for Compañia UUID ${companiaUuid} (machine ${serial})`);
    continue;
  }

  const clienteLookup = `(SELECT id FROM clientes WHERE nombre = ${escNotNull(clienteNombre)} AND empresa_id = eid LIMIT 1)`;

  lines.push(`  INSERT INTO activos_cmms (empresa_id, codigo, nombre, marca, modelo, serie, tipo, categoria, ubicacion, cliente_id, estado, activo, horometro, odometro)`);
  lines.push(`  VALUES (eid, ${codigo}, ${nombre}, ${escNotNull(marca)}, ${escNotNull(modelo)}, ${serie}, 'volteadora', 'maquinaria_pesada', ${ubicacion}, ${clienteLookup}, ${estado}, ${activa}, 0, 0);`);
}
lines.push("");

lines.push("  RAISE NOTICE 'Phase 1 migration complete: % clients, % machines', " + clientesRaw.length + ", " + maquinasRaw.length + ";");
lines.push("END $$;");
lines.push("");
lines.push("COMMIT;");
lines.push("");

// Summary
lines.push("-- Verify counts:");
lines.push("SELECT 'Clientes' as tabla, COUNT(*) as total FROM clientes");
lines.push("UNION ALL SELECT 'Activos', COUNT(*) FROM activos_cmms");
lines.push("UNION ALL SELECT 'Productos', COUNT(*) FROM productos;");

const sql = lines.join('\n');
writeFileSync('phase1-clientes-activos.sql', sql);
console.log(`Generated phase1-clientes-activos.sql (${clientesRaw.length} clients, ${maquinasRaw.length} machines)`);
