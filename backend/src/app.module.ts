import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { TenantThrottlerGuard } from './common/guards/tenant-throttler.guard';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { databaseConfig } from './config/database.config';
import { AuthModule } from './modules/auth/auth.module';
import { EmpresasModule } from './modules/empresas/empresas.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { RolesModule } from './modules/roles/roles.module';
import { ClientesModule } from './modules/clientes/clientes.module';
import { ProveedoresModule } from './modules/proveedores/proveedores.module';
import { ProductosModule } from './modules/productos/productos.module';
import { InventarioModule } from './modules/inventario/inventario.module';
import { ActivosModule } from './modules/activos/activos.module';
import { OrdenesTrabajoModule } from './modules/ordenes-trabajo/ordenes-trabajo.module';
import { PlanesMantenimientoModule } from './modules/planes-mantenimiento/planes-mantenimiento.module';
import { FallasModule } from './modules/fallas/fallas.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { CotizacionesModule } from './modules/cotizaciones/cotizaciones.module';
import { ContabilidadModule } from './modules/contabilidad/contabilidad.module';
import { FacturacionModule } from './modules/facturacion/facturacion.module';
import { CarteraModule } from './modules/cartera/cartera.module';
import { ComprasModule } from './modules/compras/compras.module';
import { TesoreriaModule } from './modules/tesoreria/tesoreria.module';
import { NominaModule } from './modules/nomina/nomina.module';
import { ActivosFijosModule } from './modules/activos-fijos/activos-fijos.module';
import { ProduccionModule } from './modules/produccion/produccion.module';
import { POSModule } from './modules/pos/pos.module';
import { OrdenesServicioModule } from './modules/ordenes-servicio/ordenes-servicio.module';
import { ProyectosModule } from './modules/proyectos/proyectos.module';
import { CodigosServicioModule } from './modules/codigos-servicio/codigos-servicio.module';
import { RemisionesModule } from './modules/remisiones/remisiones.module';
import { OcClientesModule } from './modules/oc-clientes/oc-clientes.module';
import { RegistroHorasModule } from './modules/registro-horas/registro-horas.module';
import { HealthModule } from './modules/health/health.module';
import { HorometroModule } from './modules/horometro/horometro.module';
import { InspeccionesModule } from './modules/inspecciones/inspecciones.module';
import { CaracterizacionModule } from './modules/caracterizacion/caracterizacion.module';
import { PortalClienteModule } from './modules/portal-cliente/portal-cliente.module';
import { AprendizajeModule } from './modules/aprendizaje/aprendizaje.module';
import { NotificacionesModule } from './modules/notificaciones/notificaciones.module';
import { BackupsModule } from './modules/backups/backups.module';
import { ImportExportModule } from './modules/import-export/import-export.module';
import { LicenciasModule } from './modules/licencias/licencias.module';
import { ConfiguracionModule } from './modules/configuracion/configuracion.module';
import { GeografiaModule } from './modules/geografia/geografia.module';
import { I18nModule } from './modules/i18n/i18n.module';
import { ApiKeysModule } from './modules/api-keys/api-keys.module';
import { WebhooksModule } from './modules/webhooks/webhooks.module';
import { EmailModule } from './modules/email/email.module';
import { StorageModule } from './modules/storage/storage.module';
import { QueueModule } from './modules/queue/queue.module';
import { EmailTemplatesModule } from './modules/email-templates/email-templates.module';
import { ReportesExportModule } from './modules/reportes/reportes-export.module';
import { ChangelogModule } from './modules/changelog/changelog.module';
import { AttachmentsModule } from './modules/attachments/attachments.module';
import { CommentsModule } from './modules/comments/comments.module';
import { TimelineModule } from './modules/timeline/timeline.module';
import { SavedFiltersModule } from './modules/saved-filters/saved-filters.module';
import { WidgetsModule } from './modules/widgets/widgets.module';
import { ScheduledReportsModule } from './modules/scheduled-reports/scheduled-reports.module';
import { MeteringModule } from './modules/metering/metering.module';
import { DataRetentionModule } from './modules/data-retention/data-retention.module';
import { IpWhitelistModule } from './modules/ip-whitelist/ip-whitelist.module';
import { BulkOperationsModule } from './modules/bulk-operations/bulk-operations.module';
import { TagsModule } from './modules/tags/tags.module';
import { SlaModule } from './modules/sla/sla.module';
import { FormBuilderModule } from './modules/form-builder/form-builder.module';
import { WorkflowsModule } from './modules/workflows/workflows.module';
import { ThresholdAlertsModule } from './modules/threshold-alerts/threshold-alerts.module';
import { KnowledgeBaseModule } from './modules/knowledge-base/knowledge-base.module';
import { KpiBuilderModule } from './modules/kpi-builder/kpi-builder.module';
import { AnnouncementsModule } from './modules/announcements/announcements.module';
import { DocTemplatesModule } from './modules/doc-templates/doc-templates.module';
import { CalendarModule } from './modules/calendar/calendar.module';
import { CostCentersModule } from './modules/cost-centers/cost-centers.module';
import { CustomDashboardsModule } from './modules/custom-dashboards/custom-dashboards.module';
import { ApprovalChainsModule } from './modules/approval-chains/approval-chains.module';
import { ConfiabilidadModule } from './modules/confiabilidad/confiabilidad.module';
import { ScoringRiesgoModule } from './modules/scoring-riesgo/scoring-riesgo.module';
import { PredictivoModule } from './modules/predictivo/predictivo.module';
import { NlpFallasModule } from './modules/nlp-fallas/nlp-fallas.module';
import { ForecastingModule } from './modules/forecasting/forecasting.module';
import { AnomaliasModule } from './modules/anomalias/anomalias.module';
import { ApmBachhusModule } from './modules/apm-backhus/apm-backhus.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 30 }]),
    TypeOrmModule.forRoot(databaseConfig()),
    // Auth & Base
    AuthModule,
    EmpresasModule,
    UsuariosModule,
    RolesModule,
    ClientesModule,
    ProveedoresModule,
    ProductosModule,
    // CMMS
    InventarioModule,
    ActivosModule,
    OrdenesTrabajoModule,
    PlanesMantenimientoModule,
    FallasModule,
    DashboardModule,
    CotizacionesModule,
    CodigosServicioModule,
    RemisionesModule,
    OcClientesModule,
    RegistroHorasModule,
    HorometroModule,
    InspeccionesModule,
    CaracterizacionModule,
    // ERP
    ContabilidadModule,
    FacturacionModule,
    CarteraModule,
    ComprasModule,
    TesoreriaModule,
    NominaModule,
    ActivosFijosModule,
    ProduccionModule,
    POSModule,
    OrdenesServicioModule,
    ProyectosModule,
    HealthModule,
    PortalClienteModule,
    // Nuevos módulos
    AprendizajeModule,
    NotificacionesModule,
    BackupsModule,
    ImportExportModule,
    // SaaS / Multi-tenant
    LicenciasModule,
    ConfiguracionModule,
    GeografiaModule,
    I18nModule,
    ApiKeysModule,
    WebhooksModule,
    EmailModule,
    StorageModule,
    QueueModule,
    EmailTemplatesModule,
    ReportesExportModule,
    ChangelogModule,
    // Enterprise features
    AttachmentsModule,
    CommentsModule,
    TimelineModule,
    SavedFiltersModule,
    WidgetsModule,
    ScheduledReportsModule,
    MeteringModule,
    DataRetentionModule,
    IpWhitelistModule,
    BulkOperationsModule,
    TagsModule,
    SlaModule,
    FormBuilderModule,
    WorkflowsModule,
    ThresholdAlertsModule,
    KnowledgeBaseModule,
    KpiBuilderModule,
    AnnouncementsModule,
    DocTemplatesModule,
    CalendarModule,
    CostCentersModule,
    CustomDashboardsModule,
    ApprovalChainsModule,
    // IA / Confiabilidad
    ConfiabilidadModule,
    ScoringRiesgoModule,
    PredictivoModule,
    NlpFallasModule,
    ForecastingModule,
    AnomaliasModule,
    ApmBachhusModule,
  ],
  providers: [
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: TenantThrottlerGuard },
  ],
})
export class AppModule {}
