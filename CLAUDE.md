# Apeiron Suite

Sistema unificado CMMS+ERP multi-tenant — SaaS industrial.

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

## Login
- Email: diego.gonzalez@asm360.com.co
- Password: Qazxsw21*_*/*_*

## Convenciones
- Multi-tenant: todas las queries filtran por empresa_id del JWT
- Entidades en español (activos_cmms, ordenes_trabajo, planes_mantenimiento)
- API REST en español: /api/activos, /api/ordenes-trabajo, /api/planes-pm
- API ERP: /api/contabilidad, /api/facturacion, /api/cartera, /api/compras, /api/tesoreria
- DTOs con class-validator para validación
- Swagger decorators en todos los controllers

## Módulos
### CMMS (12)
Dashboard, Activos, Órdenes de Trabajo, Planes PM, Clientes, Inventario, Cotizaciones, Horómetro, Inspecciones 360°, Matriz Programación PM, Aprendizaje Técnico, Notificaciones/Alertas

### ERP (12)
Contabilidad (Plan de cuentas NIIF, asientos, balance), Facturación (facturas electrónicas DIAN, resoluciones), Cartera (cuentas por cobrar, edad de cartera, recaudos), Compras (órdenes de compra, recepción), Tesorería (cuentas bancarias, movimientos, conciliación), Kardex (movimientos por producto, costo promedio ponderado, valorización), Nómina (empleados, liquidación quincenal, salud 4%, pensión 4%, auxilio transporte), Activos Fijos (registro NIIF, depreciación línea recta, historial, resumen por categoría), Producción/BOM (listas de materiales, costeo, órdenes de producción con estados), POS (punto de venta, consecutivo POS-XXXXX, resumen diario, anulación), Órdenes de Servicio (consecutivo por cliente OS-XXX-XXXX, control horas técnicos, repuestos, estados), Proyectos (gestión con tareas, avance automático, presupuesto vs costo real)

### Admin (7)
Usuarios, Roles y Permisos, Configuración DIAN, Backups Automáticos, Import/Export Masivo, Auditoría (registro de operaciones CRUD), Licencias (gestión de suscripciones y planes)

### SaaS / Multi-tenant
- @RequiereModulo() guard: feature flags por tenant en 13 controllers
- @Auditar() interceptor: audit log automático en 13 controllers
- LicenciasModule (global): Planes, Suscripciones, Catálogo de Módulos, Audit Log
- useModulosHabilitados hook: frontend filtra sidebar por suscripción

### Seguridad
- helmet.js: headers de seguridad HTTP
- @nestjs/throttler: rate limiting global (30/min) + login (5/min)
- JWT_SECRET obligatorio por env var (sin fallback)
- Token expira en 8h

### Total: 270+ endpoints REST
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

### Activos Fijos (NIIF)
- Entidades: ActivoFijo, Depreciacion
- Categorías: maquinaria, vehículo, equipo_computo, muebles, edificio, terreno
- Depreciación línea recta: (valor_adquisición - valor_residual) / vida_útil_meses
- Cuentas PUC: activo (1520), depreciación acumulada (1592), gasto (5160)
- Endpoints: CRUD, POST /depreciar (batch mensual), GET /:id/depreciaciones, GET /resumen
- Estados: activo → baja (con motivo y fecha)
- Frontend: listado, formulario registro, resumen por categoría, historial depreciación

### Producción / BOM
- Entidades: BOM, BOMDetalle, OrdenProduccion
- BOM: lista de materiales con costeo automático
- Órdenes de Producción: consecutivo OP-XXXX, costo estimado basado en BOM
- Estados: pendiente → en_proceso → completada | cancelada
- Endpoints: CRUD BOM, GET /bom/:id/costo, CRUD órdenes, POST /ordenes/:id/estado
- Frontend: creación BOM con materiales inline, listado órdenes con cambio de estado

### POS (Punto de Venta)
- Entidades: VentaPOS, DetallePOS
- Consecutivo automático POS-XXXXX
- Endpoints: GET /, GET /resumen-diario, GET /:id, POST /, POST /:id/anular
- Cálculo automático: subtotal, IVA 19%, total, cambio
- Resumen diario: total ventas, monto, desglose por forma de pago
- Frontend: mostrador de venta con items inline, resumen diario, historial

### Órdenes de Servicio
- Entidades: OrdenServicio, HoraServicio, RepuestoServicio
- Consecutivo por cliente: OS-CLI-XXXX
- Tipos: mantenimiento, reparación, inspección, instalación
- Control de horas: técnico, fecha, horas, tipo (normal/extra), valor hora
- Repuestos: descripción, cantidad, costo unitario, subtotal
- Recálculo automático de costos (mano de obra + repuestos)
- Estados: programada → en_ejecución → completada → facturada | cancelada
- Prioridades: baja, normal, alta, urgente
- Histórico por equipo y por cliente
- Endpoints: CRUD, POST /estado, POST /horas, POST /repuestos, GET /equipo/:id/historial, GET /cliente/:id/historial
- Frontend: listado, detalle con control de horas y repuestos, cambio de estado

### Proyectos
- Entidades: Proyecto, TareaProyecto
- Gestión de tareas con avance individual y recálculo automático del proyecto
- Presupuesto vs costo real con variación
- Estados: planificación → en_curso → completado | pausado | cancelado
- Endpoints: CRUD, PUT /avance, POST /tareas, PUT /tareas/:id, DELETE /tareas/:id, GET /resumen
- Frontend: listado con barra de avance, detalle con tareas, resumen ejecutivo

### PWA
- Manifest para instalar como app de escritorio
- Iconos SVG + PNG (192x192, 512x512)

## Despliegue (Docker)

### Requisitos
- Docker + Docker Compose
- Copiar `.env.example` como `.env` y completar secretos

### Desarrollo local (Docker)
```bash
docker compose up --build
# Backend: http://localhost:4100
# Frontend: http://localhost:4200
```

### Producción
```bash
docker compose -f docker-compose.prod.yml up -d --build
# Incluye: nginx reverse proxy (puerto 80/443), health checks, rate limiting
# Login rate limit: 5 req/min
# API rate limit: 30 req/s
```

### Arquitectura Docker
- `postgres`: PostgreSQL 16 Alpine con health check
- `backend`: NestJS multi-stage build, health endpoint en /api/health
- `frontend`: Next.js standalone output, optimizado para producción
- `nginx`: Reverse proxy con security headers, gzip, rate limiting

### CI/CD
- GitHub Actions: `.github/workflows/ci.yml`
- Jobs: Backend typecheck + build, Frontend build, Docker build test
- Triggers: push/PR a main

### Health Check
- GET /api/health — sin auth, retorna status, timestamp, uptime, database, version
