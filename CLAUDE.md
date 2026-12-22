# ASM·360° Suite

Sistema unificado CMMS+ERP para Asmetales Ingeniería S.A.S.

## Stack
- **Backend**: NestJS 11 + TypeORM + PostgreSQL 16
- **Frontend**: Next.js 15 + Tailwind CSS + Recharts
- **Auth**: JWT + RBAC multi-tenant (empresa_id en todas las tablas)

## Desarrollo local
```bash
# Backend
cd backend && npm install && npm run start:dev

# Frontend  
cd frontend && npm install && npm run dev

# Seed datos demo
cd backend && npm run seed
```

## Puertos
- Backend API: http://localhost:4100
- Swagger docs: http://localhost:4100/api/docs
- Frontend: http://localhost:4200

## Login demo
- Email: admin@asmetales.com
- Password: admin123

## Convenciones
- Multi-tenant: todas las queries filtran por empresa_id del JWT
- Entidades en español (activos_cmms, ordenes_trabajo, planes_mantenimiento)
- API REST en español: /api/activos, /api/ordenes-trabajo, /api/planes-pm
- API ERP: /api/contabilidad, /api/facturacion, /api/cartera, /api/compras, /api/tesoreria
- DTOs con class-validator para validación
- Swagger decorators en todos los controllers

## Módulos
### CMMS (7)
Dashboard, Activos, Órdenes de Trabajo, Planes PM, Clientes, Inventario, Cotizaciones

### ERP (7)
Contabilidad (Plan de cuentas NIIF, asientos, balance), Facturación (facturas electrónicas DIAN, resoluciones), Cartera (cuentas por cobrar, edad de cartera, recaudos), Compras (órdenes de compra, recepción), Tesorería (cuentas bancarias, movimientos, conciliación), Kardex (movimientos por producto, costo promedio ponderado, valorización), Nómina (empleados, liquidación quincenal, salud 4%, pensión 4%, auxilio transporte)

### Total: 89 endpoints REST (35 CMMS + 54 ERP)
- Todos los módulos ERP tienen DTOs con class-validator
- Endpoints CRUD completos: GET, POST, PUT, DELETE

## Funcionalidad ERP avanzada
### Facturación Electrónica DIAN
- CUFE: cálculo SHA-384 según especificación DIAN
- XML UBL 2.1: generación completa con namespaces DIAN
- Endpoints: POST /cufe, GET /xml, POST /enviar-dian
- Ambiente: pruebas (ProfileExecutionID=2)

### Contabilidad
- Auto-contabilización: asientos automáticos al crear facturas y recaudos
- Recaudo → actualiza saldo factura + auto-contabilización (Bancos/CxC)
- Balance de prueba: saldos por cuenta con verificación de cuadre
- Libro mayor: movimientos detallados por cuenta con saldo acumulado
- Balance general: activos, pasivos, patrimonio + ecuación patrimonial

### Conciliación Bancaria
- GET /tesoreria/cuentas/:id/conciliacion: estado por cuenta (conciliados vs pendientes)
- POST /tesoreria/conciliar: marcar movimientos como conciliados en batch
- Frontend: página dedicada con selección y conciliación masiva

### Dashboard
- Tabs CMMS / ERP Financiero
- KPIs ERP: Total facturado, Cartera pendiente/vencida, Disponible bancos
- Gráficos: Pie chart estado facturación, Indicadores DIAN, % recaudo

### Kardex (Inventario)
- GET /inventario/kardex/:productoId: movimientos con saldo corrido
- Costo promedio ponderado: recalculado en cada entrada
- GET /inventario/valorizacion/resumen: valor total del inventario
- Frontend: selector de producto, tabla de movimientos con saldo/costo/valor

### Nómina Básica
- Entidades: Empleado, Nomina, DetalleNomina
- Endpoints: CRUD empleados, POST /liquidar, GET detalle, PUT detalle, POST aprobar
- Reglas colombianas: Salud 4%, Pensión 4%, Auxilio transporte (si salario ≤ 2×SMMLV)
- SMMLV 2024: $1,300,000, Auxilio: $162,000
- Horas extras: factor 1.25x
- Liquidación automática: genera detalle para todos los empleados activos
- Estados: borrador → aprobada
- Seed: 8 empleados demo con perfiles típicos colombianos

### PWA
- Manifest para instalar como app de escritorio
- Iconos SVG + PNG (192x192, 512x512)
