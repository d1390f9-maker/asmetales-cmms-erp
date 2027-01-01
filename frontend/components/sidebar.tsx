'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, Wrench, ClipboardList, CalendarClock,
  Users, Package, FileText, Menu, X, Cog, Settings,
  BookOpen, Receipt, Wallet, ShoppingCart, Landmark, Scale, CheckSquare,
  Archive, UserCheck, Building2, Factory, ShoppingBag, ClipboardCheck, FolderKanban,
  Shield, Tag, TrendingUp, History, ChevronLeft, ChevronRight, Truck,
  FileBox, ShoppingBasket, Clock, Gauge, Search, CalendarRange,
  GraduationCap, Bell, Database, Upload, Activity, CreditCard, Banknote, DollarSign, BarChart2, Key, Zap, Palette, Mail, Server, FileSpreadsheet, HardDrive, Globe, Timer, GitBranch, AlertTriangle,
} from 'lucide-react';
import { useState, useEffect, useMemo } from 'react';
import { useModulosHabilitados } from '@/lib/use-modulos';
import { useSidebarCounts } from '@/lib/use-sidebar-counts';
import { useTranslation } from '@/lib/i18n-context';

interface NavItem {
  href: string;
  label: string;
  navKey?: string;
  icon: any;
  modulo?: string;
}

const adminNav: NavItem[] = [
  { href: '/admin/usuarios', label: 'Usuarios', navKey: 'nav.users', icon: Users, modulo: 'usuarios' },
  { href: '/admin/roles', label: 'Roles y Permisos', navKey: 'nav.roles', icon: Shield, modulo: 'roles' },
  { href: '/admin/configuracion-dian', label: 'Config. DIAN', navKey: 'nav.dian_config', icon: Settings, modulo: 'config-dian' },
  { href: '/admin/backups', label: 'Backups', navKey: 'nav.backups', icon: Database, modulo: 'backups' },
  { href: '/admin/import-export', label: 'Import/Export', navKey: 'nav.import_export', icon: Upload, modulo: 'import-export' },
  { href: '/admin/audit-log', label: 'Auditoría', navKey: 'nav.audit_log', icon: Activity, modulo: 'audit-log' },
  { href: '/admin/licencias', label: 'Licencias', navKey: 'nav.licenses', icon: CreditCard, modulo: 'licencias' },
  { href: '/admin/api-keys', label: 'API Keys', navKey: 'nav.api_keys', icon: Key, modulo: 'api-keys' },
  { href: '/admin/webhooks', label: 'Webhooks', navKey: 'nav.webhooks', icon: Zap, modulo: 'webhooks' },
  { href: '/admin/branding', label: 'Marca / Branding', navKey: 'nav.branding', icon: Palette, modulo: 'branding' },
  { href: '/admin/email-templates', label: 'Email Templates', navKey: 'nav.email_templates', icon: Mail, modulo: 'email-templates' },
  { href: '/admin/exportar', label: 'Exportar CSV', navKey: 'nav.export_csv', icon: FileSpreadsheet, modulo: 'exportar' },
  { href: '/actividad', label: 'Actividad', navKey: 'nav.activity', icon: Activity, modulo: 'actividad' },
  { href: '/admin/reportes-programados', label: 'Reportes Programados', navKey: 'nav.scheduled_reports', icon: CalendarClock, modulo: 'reportes-programados' },
  { href: '/admin/retencion', label: 'Retención de Datos', navKey: 'nav.data_retention', icon: Shield, modulo: 'retencion' },
  { href: '/admin/workflows', label: 'Automatizaciones', navKey: 'nav.automations', icon: GitBranch, modulo: 'workflows' },
  { href: '/admin/alertas-umbral', label: 'Alertas Umbral', navKey: 'nav.threshold_alerts', icon: AlertTriangle, modulo: 'alertas-umbral' },
  { href: '/knowledge-base', label: 'Base de Conocimiento', navKey: 'nav.knowledge_base', icon: BookOpen, modulo: 'knowledge-base' },
  { href: '/admin/kpi-builder', label: 'KPIs', navKey: 'nav.kpis', icon: Gauge, modulo: 'kpi-builder' },
  { href: '/admin/announcements', label: 'Comunicados', navKey: 'nav.announcements', icon: Bell, modulo: 'announcements' },
  { href: '/admin/doc-templates', label: 'Plantillas Doc.', navKey: 'nav.doc_templates', icon: FileSpreadsheet, modulo: 'doc-templates' },
  { href: '/calendar', label: 'Calendario', navKey: 'nav.calendar', icon: CalendarRange, modulo: 'calendar' },
  { href: '/admin/cost-centers', label: 'Centros de Costo', navKey: 'nav.cost_centers', icon: DollarSign, modulo: 'cost-centers' },
  { href: '/mi-cuenta', label: 'Mi Cuenta', navKey: 'nav.my_account', icon: Building2, modulo: 'mi-cuenta' },
];

const superAdminNav: NavItem[] = [
  { href: '/admin/plataforma', label: 'Plataforma', navKey: 'nav.platform', icon: Activity, modulo: 'plataforma' },
  { href: '/admin/tenants', label: 'Tenants', navKey: 'nav.tenants', icon: Building2, modulo: 'tenants' },
  { href: '/admin/analytics', label: 'Analytics', navKey: 'nav.analytics', icon: BarChart2, modulo: 'analytics' },
  { href: '/admin/plantillas', label: 'Plantillas', navKey: 'nav.templates', icon: Factory, modulo: 'plantillas' },
  { href: '/admin/status', label: 'Estado Sistema', navKey: 'nav.system_status', icon: Server, modulo: 'status' },
  { href: '/admin/metering', label: 'Uso Plataforma', navKey: 'nav.platform_usage', icon: HardDrive, modulo: 'metering' },
  { href: '/admin/ip-whitelist', label: 'IP Whitelist', navKey: 'nav.ip_whitelist', icon: Globe, modulo: 'ip-whitelist' },
  { href: '/admin/sla', label: 'SLA', navKey: 'nav.sla', icon: Timer, modulo: 'sla' },
];

const cmmsNav: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', navKey: 'nav.dashboard', icon: LayoutDashboard, modulo: 'dashboard' },
  { href: '/activos', label: 'Activos', navKey: 'nav.assets', icon: Cog, modulo: 'activos' },
  { href: '/ordenes-trabajo', label: 'Órdenes de Trabajo', navKey: 'nav.work_orders', icon: Wrench, modulo: 'ot' },
  { href: '/planes-pm', label: 'Planes PM', navKey: 'nav.pm_plans', icon: CalendarClock, modulo: 'planes-pm' },
  { href: '/clientes', label: 'Clientes', navKey: 'nav.clients', icon: Users, modulo: 'clientes' },
  { href: '/inventario', label: 'Inventario', navKey: 'nav.inventory', icon: Package, modulo: 'inventario' },
  { href: '/kardex', label: 'Kardex', navKey: 'nav.kardex', icon: Archive, modulo: 'kardex' },
  { href: '/cotizaciones', label: 'Cotizaciones', navKey: 'nav.quotes', icon: FileText, modulo: 'cotizaciones' },
  { href: '/codigos-servicio', label: 'Códigos de Servicio', navKey: 'nav.service_codes', icon: Tag, modulo: 'codigos-servicio' },
  { href: '/presupuesto-pm', label: 'Presupuesto PM', navKey: 'nav.pm_budget', icon: TrendingUp, modulo: 'presupuesto-pm' },
  { href: '/consumo-repuestos', label: 'Consumo Repuestos', navKey: 'nav.spare_parts_usage', icon: History, modulo: 'consumo-repuestos' },
  { href: '/remisiones', label: 'Remisiones', navKey: 'nav.shipping', icon: FileBox, modulo: 'remisiones' },
  { href: '/oc-clientes', label: 'OC Clientes', navKey: 'nav.client_pos', icon: ShoppingBasket, modulo: 'oc-clientes' },
  { href: '/registro-horas', label: 'Registro Horas', navKey: 'nav.time_tracking', icon: Clock, modulo: 'registro-horas' },
  { href: '/inspecciones', label: 'Inspecciones 360°', navKey: 'nav.inspections', icon: Search, modulo: 'inspecciones' },
  { href: '/horometro', label: 'Horómetro', navKey: 'nav.hourmeter', icon: Gauge, modulo: 'horometro' },
  { href: '/matriz-pm', label: 'Matriz Programación PM', navKey: 'nav.pm_matrix', icon: CalendarRange, modulo: 'matriz-pm' },
  { href: '/proveedores', label: 'Proveedores', navKey: 'nav.suppliers', icon: Truck, modulo: 'proveedores' },
  { href: '/confiabilidad', label: 'Confiabilidad & AMEF', navKey: 'nav.reliability', icon: Shield, modulo: 'confiabilidad' },
  { href: '/scoring-riesgo', label: 'Scoring Riesgo', navKey: 'nav.risk_scoring', icon: AlertTriangle, modulo: 'scoring-riesgo' },
  { href: '/predictivo', label: 'Predictivo', navKey: 'nav.predictive', icon: TrendingUp, modulo: 'predictivo' },
  { href: '/nlp-fallas', label: 'NLP Fallas', navKey: 'nav.nlp_failures', icon: Search, modulo: 'nlp-fallas' },
  { href: '/forecasting', label: 'Forecasting', navKey: 'nav.forecasting', icon: BarChart2, modulo: 'forecasting' },
  { href: '/anomalias', label: 'Anomalías', navKey: 'nav.anomalies', icon: Zap, modulo: 'anomalias' },
  { href: '/apm-backhus', label: 'APM Backhus', navKey: 'nav.apm_backhus', icon: Cog, modulo: 'apm-backhus' },
  { href: '/portal-cliente', label: 'Portal Cliente', navKey: 'nav.client_portal', icon: Users, modulo: 'portal-cliente' },
  { href: '/aprendizaje', label: 'Aprendizaje Técnico', navKey: 'nav.technical_learning', icon: GraduationCap, modulo: 'aprendizaje' },
  { href: '/notificaciones', label: 'Notificaciones', navKey: 'nav.notifications', icon: Bell, modulo: 'notificaciones' },
];

const erpNav: NavItem[] = [
  { href: '/contabilidad', label: 'Contabilidad', navKey: 'nav.accounting', icon: BookOpen, modulo: 'contabilidad' },
  { href: '/balance-prueba', label: 'Balance de Prueba', navKey: 'nav.trial_balance', icon: Scale, modulo: 'contabilidad' },
  { href: '/facturacion', label: 'Facturación', navKey: 'nav.invoicing', icon: Receipt, modulo: 'facturacion' },
  { href: '/cartera', label: 'Cartera', navKey: 'nav.portfolio', icon: Wallet, modulo: 'cartera' },
  { href: '/compras', label: 'Compras', navKey: 'nav.purchases', icon: ShoppingCart, modulo: 'compras' },
  { href: '/tesoreria', label: 'Tesorería', navKey: 'nav.treasury', icon: Landmark, modulo: 'tesoreria' },
  { href: '/conciliacion', label: 'Conciliación', navKey: 'nav.reconciliation', icon: CheckSquare, modulo: 'tesoreria' },
  { href: '/nomina', label: 'Nómina', navKey: 'nav.payroll', icon: UserCheck, modulo: 'nomina' },
  { href: '/activos-fijos', label: 'Activos Fijos', navKey: 'nav.fixed_assets', icon: Building2, modulo: 'activos-fijos' },
  { href: '/produccion', label: 'Producción/BOM', navKey: 'nav.production', icon: Factory, modulo: 'produccion' },
  { href: '/pos', label: 'Punto de Venta', navKey: 'nav.pos', icon: ShoppingBag, modulo: 'pos' },
  { href: '/ordenes-servicio', label: 'Órdenes de Servicio', navKey: 'nav.service_orders', icon: ClipboardCheck, modulo: 'ordenes-servicio' },
  { href: '/proyectos', label: 'Proyectos', navKey: 'nav.projects', icon: FolderKanban, modulo: 'proyectos' },
];

const reportesNav: NavItem[] = [
  { href: '/rentabilidad', label: 'Rentabilidad', navKey: 'reports.profitability', icon: TrendingUp, modulo: 'ordenes-servicio' },
  { href: '/flujo-caja', label: 'Flujo de Caja', navKey: 'reports.cash_flow', icon: Banknote, modulo: 'tesoreria' },
  { href: '/costo-equipos', label: 'Costo por Equipo', navKey: 'reports.equipment_cost', icon: Gauge, modulo: 'activos' },
  { href: '/cumplimiento-pm', label: 'Cumplimiento PM', navKey: 'reports.pm_compliance', icon: CalendarRange, modulo: 'planes-mantenimiento' },
  { href: '/productividad-tecnicos', label: 'Productividad Técnicos', navKey: 'reports.technician_productivity', icon: Activity, modulo: 'ordenes-servicio' },
  { href: '/historial-repuestos', label: 'Historial Repuestos', navKey: 'reports.spare_parts_history', icon: FileBox, modulo: 'inventario' },
  { href: '/presupuesto-mto', label: 'Presupuesto Mto.', icon: DollarSign, modulo: 'planes-mantenimiento' },
  { href: '/viaticos', label: 'Viáticos y Hospedaje', icon: CreditCard, modulo: 'ordenes-servicio' },
  { href: '/resumen-ejecutivo', label: 'Resumen Ejecutivo', icon: BarChart2 },
];

const CLIENTE_CMMS_ALLOWED = new Set([
  'dashboard', 'activos', 'ot', 'planes-pm', 'cotizaciones',
  'presupuesto-pm', 'consumo-repuestos', 'remisiones', 'oc-clientes',
  'inspecciones', 'horometro', 'matriz-pm',
]);

const CLIENTE_ERP_ALLOWED = new Set([
  'facturacion', 'cartera', 'ordenes-servicio',
]);

function filterByPermisos(items: NavItem[], permisos: string[], isSuperAdmin: boolean): NavItem[] {
  if (isSuperAdmin) return items;
  if (permisos.length === 0) return items;
  return items.filter(item => !item.modulo || permisos.includes(`${item.modulo}:ver`));
}

function filterForCliente(items: NavItem[], allowed: Set<string>): NavItem[] {
  return items.filter(item => !item.modulo || allowed.has(item.modulo));
}

function NavSection({ title, items, pathname, onNavigate, collapsed, badges }: {
  title: string;
  items: NavItem[];
  pathname: string;
  onNavigate: () => void;
  collapsed: boolean;
  badges?: Record<string, number>;
}) {
  const { t } = useTranslation();
  if (items.length === 0) return null;
  return (
    <div>
      <div className={`mb-1 pt-4 text-[10px] font-semibold uppercase tracking-widest text-slate-500 ${collapsed ? 'px-1 text-center' : 'px-3'}`}>
        {collapsed ? title.slice(0, 3) : title}
      </div>
      {items.map((item) => {
        const active = pathname.startsWith(item.href);
        const displayLabel = item.navKey ? t(item.navKey, item.label) : item.label;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            title={collapsed ? displayLabel : undefined}
            className={`group relative flex items-center rounded-lg text-sm font-medium transition-colors ${
              collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3 py-2.5'
            } ${
              active
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={18} />
            {!collapsed && <span className="flex-1">{displayLabel}</span>}
            {!collapsed && badges && badges[item.href] > 0 && (
              <span className="ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">
                {badges[item.href] > 99 ? '99+' : badges[item.href]}
              </span>
            )}
            {collapsed && badges && badges[item.href] > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">
                {badges[item.href] > 99 ? '99+' : badges[item.href]}
              </span>
            )}
            {collapsed && (
              <span className="pointer-events-none absolute left-full ml-2 hidden whitespace-nowrap rounded-md bg-slate-800 px-2.5 py-1.5 text-xs text-white shadow-lg group-hover:block z-50">
                {displayLabel}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}

export default function Sidebar({ collapsed, onToggleCollapse }: { collapsed?: boolean; onToggleCollapse?: () => void }) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [userInfo, setUserInfo] = useState<{ es_super_admin: boolean; permisos: string[]; cliente_id?: string | null; rol?: string }>({
    es_super_admin: false,
    permisos: [],
    cliente_id: null,
  });
  const isCollapsed = collapsed ?? false;

  useEffect(() => {
    try {
      const raw = localStorage.getItem('user');
      if (raw) {
        const u = JSON.parse(raw);
        setUserInfo({
          es_super_admin: u.es_super_admin === true,
          permisos: u.permisos || [],
          cliente_id: u.cliente_id || null,
          rol: u.rol,
        });
      }
    } catch {}
  }, []);

  const isAdmin = userInfo.es_super_admin || userInfo.rol === 'administrador';
  const isCliente = !!userInfo.cliente_id;
  const { modulos: modulosHabilitados } = useModulosHabilitados();

  const filteredCmms = useMemo(() => {
    let items = filterByPermisos(cmmsNav, userInfo.permisos, userInfo.es_super_admin);
    if (isCliente) items = filterForCliente(items, CLIENTE_CMMS_ALLOWED);
    if (modulosHabilitados.length > 0 && !userInfo.es_super_admin) {
      items = items.filter(i => !i.modulo || modulosHabilitados.includes(i.modulo));
    }
    return items;
  }, [userInfo.permisos, userInfo.es_super_admin, isCliente, modulosHabilitados]);

  const filteredErp = useMemo(() => {
    let items = filterByPermisos(erpNav, userInfo.permisos, userInfo.es_super_admin);
    if (isCliente) items = filterForCliente(items, CLIENTE_ERP_ALLOWED);
    if (modulosHabilitados.length > 0 && !userInfo.es_super_admin) {
      items = items.filter(i => !i.modulo || modulosHabilitados.includes(i.modulo));
    }
    return items;
  }, [userInfo.permisos, userInfo.es_super_admin, isCliente, modulosHabilitados]);

  const filteredReportes = useMemo(() => {
    if (isCliente) return [];
    let items = filterByPermisos(reportesNav, userInfo.permisos, userInfo.es_super_admin);
    if (modulosHabilitados.length > 0 && !userInfo.es_super_admin) {
      items = items.filter(i => !i.modulo || modulosHabilitados.includes(i.modulo));
    }
    return items;
  }, [userInfo.permisos, userInfo.es_super_admin, isCliente, modulosHabilitados]);

  const filteredAdmin = useMemo(() =>
    filterByPermisos(adminNav, userInfo.permisos, userInfo.es_super_admin),
    [userInfo.permisos, userInfo.es_super_admin]
  );

  const counts = useSidebarCounts();
  const badges = useMemo<Record<string, number>>(() => ({
    '/ordenes-trabajo': counts.ot_abiertas,
    '/planes-pm': counts.pm_vencidos,
    '/inventario': counts.stock_bajo,
    '/cartera': counts.cartera_vencida,
  }), [counts]);

  return (
    <>
      <button
        className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-2 text-white lg:hidden"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-slate-900 text-white transition-all duration-300 lg:translate-x-0 ${
          isCollapsed ? 'w-16' : 'w-64'
        } ${open ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className={`flex h-16 items-center border-b border-slate-700 ${isCollapsed ? 'justify-center px-2' : 'gap-3 px-6'}`}>
          <ClipboardList size={24} className="text-blue-400 shrink-0" />
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold leading-tight">Apeiron Suite</span>
              <span className="text-[10px] text-slate-400">{isCliente ? t('nav.client_portal', 'Portal Cliente') : 'Industrial Suite'}</span>
            </div>
          )}
        </div>

        <nav className={`flex-1 space-y-1 overflow-y-auto py-2 ${isCollapsed ? 'px-1' : 'px-3'}`}>
          {filteredCmms.length > 0 && (
            <NavSection title={isCliente ? t('sidebar.cmms', 'MI PORTAL') : t('sidebar.cmms', 'CMMS')} items={filteredCmms} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} badges={badges} />
          )}
          {filteredErp.length > 0 && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title={isCliente ? t('sidebar.erp', 'SEGUIMIENTO') : t('sidebar.erp', 'ERP')} items={filteredErp} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} badges={badges} />
            </>
          )}
          {filteredReportes.length > 0 && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title={t('sidebar.reports', 'REPORTES')} items={filteredReportes} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
            </>
          )}
          {isAdmin && filteredAdmin.length > 0 && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title={t('sidebar.admin', 'ADMINISTRACIÓN')} items={filteredAdmin} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
            </>
          )}
          {userInfo.es_super_admin && (
            <>
              <div className="my-2 border-t border-slate-700/50" />
              <NavSection title={t('sidebar.super_admin', 'SUPER ADMIN')} items={superAdminNav} pathname={pathname} onNavigate={() => setOpen(false)} collapsed={isCollapsed} />
            </>
          )}
        </nav>

        <div className="border-t border-slate-700">
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              className={`hidden lg:flex w-full items-center text-slate-400 hover:bg-slate-800 hover:text-white transition-colors ${
                isCollapsed ? 'justify-center px-2 py-3' : 'gap-3 px-6 py-3'
              }`}
              title={isCollapsed ? t('sidebar.expand', 'Expandir menú') : t('sidebar.collapse', 'Colapsar menú')}
            >
              {isCollapsed ? <ChevronRight size={16} /> : <><ChevronLeft size={16} /><span className="text-xs">{t('sidebar.collapse', 'Colapsar')}</span></>}
            </button>
          )}
          {!isCollapsed && (
            <div className="px-6 py-3 text-xs text-slate-500">
              Apeiron Suite v1.0
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
