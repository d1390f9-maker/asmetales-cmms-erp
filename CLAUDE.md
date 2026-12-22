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

### ERP (5)
Contabilidad (Plan de cuentas NIIF, asientos, balance), Facturación (facturas electrónicas DIAN, resoluciones), Cartera (cuentas por cobrar, edad de cartera, recaudos), Compras (órdenes de compra, recepción), Tesorería (cuentas bancarias, movimientos, conciliación)

### Total: 77 endpoints REST (35 CMMS + 42 ERP)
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

### PWA
- Manifest para instalar como app de escritorio
- Iconos SVG + PNG (192x192, 512x512)
