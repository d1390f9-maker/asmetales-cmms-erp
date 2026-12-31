'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Cog, Wrench, CalendarClock, Users, DollarSign, FileText, AlertTriangle, Landmark, Package, Clock, TrendingUp, Activity, ClipboardList, Gauge, ShoppingCart, UserCheck, BarChart3, Plus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import api from '@/lib/api';
import StatCard from '@/components/ui/stat-card';
import { useCurrency } from '@/lib/use-currency';
import { useContextoEmpresa } from '@/lib/use-contexto';
import { useTranslation } from '@/lib/i18n-context';
import OnboardingWizard from '@/components/onboarding-wizard';

interface ErpData {
  facturacion: { total_facturas: number; total_facturado: number; facturado_pendiente: number; facturado_pagado: number; facturas_dian: number };
  cartera: { saldo_cartera: number; facturas_vencidas: number; cartera_vencida: number };
  tesoreria: { cuentas_activas: number; total_disponible: number };
}

interface OsResumen {
  total: number;
  activas: number;
  completadas: number;
  facturadas: number;
  ingreso_facturado: number;
  costo_total: number;
  por_estado: { estado: string; total: number }[];
  por_tipo: { tipo: string; total: number }[];
}

interface DashboardData {
  activos?: { total: number };
  ordenes_trabajo?: { total: number; abiertas: number; en_proceso: number; por_tipo: { tipo: string; total: string }[]; por_estado: { estado: string; total: string }[] };
  planes_mantenimiento?: { total: number; vencidos: number };
  clientes?: { total: number };
  inventario?: { items_bajo_stock: number };
  erp?: ErpData;
  ot_por_mes?: { mes: string; cantidad: number }[];
}

const ESTADO_COLORS: Record<string, string> = { abierta: '#f59e0b', en_proceso: '#3b82f6', cerrada: '#22c55e', cancelada: '#94a3b8' };
const TIPO_COLORS: Record<string, string> = { Correctivo: '#ef4444', Preventivo: '#3b82f6', Predictivo: '#8b5cf6', Inspección: '#f59e0b' };

const quickActionKeys = [
  { labelKey: 'dashboard.quick_new_os', fallback: 'Nueva OS', href: '/ordenes-servicio', icon: ClipboardList, color: 'bg-blue-600 hover:bg-blue-700' },
  { labelKey: 'dashboard.quick_new_ot', fallback: 'Nueva OT', href: '/ordenes-trabajo', icon: Wrench, color: 'bg-amber-600 hover:bg-amber-700' },
  { labelKey: 'dashboard.quick_new_invoice', fallback: 'Nueva Factura', href: '/facturacion', icon: FileText, color: 'bg-green-600 hover:bg-green-700' },
  { labelKey: 'dashboard.quick_exec_summary', fallback: 'Resumen Ejecutivo', href: '/resumen-ejecutivo', icon: BarChart3, color: 'bg-purple-600 hover:bg-purple-700' },
];

export default function DashboardPage() {
  const router = useRouter();
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<DashboardData>({});
  const [osResumen, setOsResumen] = useState<OsResumen | null>(null);
  const [indicadores, setIndicadores] = useState<any>(null);
  const [actividad, setActividad] = useState<any[]>([]);
  const [alertas, setAlertas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'cmms' | 'erp' | 'salud'>('cmms');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const { contexto } = useContextoEmpresa();
  const { t } = useTranslation();

  useEffect(() => {
    const key = `onboarding_done_${contexto?.empresa_id || ''}`;
    if (contexto?.empresa_id && !localStorage.getItem(key)) setShowOnboarding(true);
  }, [contexto?.empresa_id]);

  const dismissOnboarding = () => {
    setShowOnboarding(false);
    const key = `onboarding_done_${contexto?.empresa_id || ''}`;
    localStorage.setItem(key, '1');
  };

  useEffect(() => {
    Promise.all([
      api.get('/dashboard').then((r) => setData(r.data)).catch(() => {}),
      api.get('/ordenes-servicio/resumen').then((r) => setOsResumen(r.data)).catch(() => {}),
      api.get('/dashboard/indicadores').then((r) => setIndicadores(r.data)).catch(() => {}),
      api.get('/dashboard/actividad-reciente').then((r) => setActividad(r.data)).catch(() => {}),
      api.get('/dashboard/alertas').then((r) => setAlertas(r.data?.alertas || [])).catch(() => {}),
    ]).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  const onboardingEl = showOnboarding ? (
    <OnboardingWizard empresaNombre={contexto?.empresa_nombre || ''} onDismiss={dismissOnboarding} />
  ) : null;

  const erp = data.erp;
  const facturacionPie = erp ? [
    { name: t('dashboard.paid', 'Pagado'), value: erp.facturacion.facturado_pagado },
    { name: t('dashboard.pending', 'Pendiente'), value: erp.facturacion.facturado_pendiente },
  ].filter(d => d.value > 0) : [];

  const estadoPie = (data.ordenes_trabajo?.por_estado || []).map(e => ({
    name: e.estado.charAt(0).toUpperCase() + e.estado.slice(1).replace('_', ' '),
    value: Number(e.total),
    color: ESTADO_COLORS[e.estado] || '#94a3b8',
  })).filter(e => e.value > 0);

  const tipoPie = (data.ordenes_trabajo?.por_tipo || []).map(t => ({
    name: t.tipo,
    value: Number(t.total),
    color: TIPO_COLORS[t.tipo] || '#94a3b8',
  })).filter(t => t.value > 0);

  const otCerradas = Number(data.ordenes_trabajo?.por_estado?.find(e => e.estado === 'cerrada')?.total || 0);
  const otTotal = data.ordenes_trabajo?.total || 0;

  const mesLabels: Record<string, string> = { '01': t('common.jan', 'Ene'), '02': t('common.feb', 'Feb'), '03': t('common.mar', 'Mar'), '04': t('common.apr', 'Abr'), '05': t('common.may', 'May'), '06': t('common.jun', 'Jun'), '07': t('common.jul', 'Jul'), '08': t('common.aug', 'Ago'), '09': t('common.sep', 'Sep'), '10': t('common.oct', 'Oct'), '11': t('common.nov', 'Nov'), '12': t('common.dec', 'Dic') };
  const otMesData = (data.ot_por_mes || []).map(d => ({
    mes: mesLabels[d.mes.split('-')[1]] || d.mes,
    cantidad: d.cantidad,
  }));

  return (
    <div>
      {onboardingEl}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('dashboard.title', 'Dashboard')}</h1>
          <p className="text-sm text-slate-500">{t('dashboard.system_overview', 'Vista general del sistema')}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setTab('cmms')} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'cmms' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {t('dashboard.tab_maintenance', 'Mantenimiento')}
          </button>
          <button onClick={() => setTab('erp')} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'erp' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {t('dashboard.tab_financial', 'Financiero')}
          </button>
          <button onClick={() => setTab('salud')} className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === 'salud' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            {t('dashboard.tab_indicators', 'Indicadores')}
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        {quickActionKeys.map(a => (
          <button key={a.href} onClick={() => router.push(a.href)} className={`flex items-center gap-1.5 rounded-lg ${a.color} px-3 py-2 text-xs font-medium text-white shadow-sm transition`}>
            <a.icon size={14} /> {t(a.labelKey, a.fallback)}
          </button>
        ))}
      </div>

      {alertas.length > 0 && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4">
          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-red-800">
            <AlertTriangle size={16} /> {alertas.length} {t('dashboard.alerts_active', 'Alertas Activas')}
          </h3>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {alertas.map((a: any, i: number) => (
              <div key={i} className={`rounded-lg border p-3 text-sm ${a.severidad === 'alta' ? 'border-red-300 bg-white' : 'border-amber-300 bg-white'}`}>
                <div className="flex items-center gap-2">
                  <span className={`inline-block h-2 w-2 rounded-full ${a.severidad === 'alta' ? 'bg-red-500' : 'bg-amber-500'}`} />
                  <span className="font-semibold text-slate-800">{a.titulo}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{a.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'cmms' && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard title={t('dashboard.assets_total', 'Total Activos')} value={data.activos?.total ?? 0} icon={Cog} color="blue" />
            <StatCard title={t('dashboard.wo_open', 'OT Abiertas')} value={data.ordenes_trabajo?.abiertas ?? 0} icon={Wrench} color="yellow" subtitle={t('dashboard.wo_pending', 'pendientes')} />
            <StatCard title={t('dashboard.wo_in_progress', 'OT En Proceso')} value={data.ordenes_trabajo?.en_proceso ?? 0} icon={Clock} color="blue" subtitle={t('dashboard.wo_in_execution', 'en ejecución')} />
            <StatCard title={t('dashboard.pm_overdue', 'PM Vencidos')} value={data.planes_mantenimiento?.vencidos ?? 0} icon={CalendarClock} color="red" subtitle={t('dashboard.pm_needs_attention', 'requieren atención')} />
            <StatCard title={t('dashboard.low_stock', 'Bajo Stock')} value={data.inventario?.items_bajo_stock ?? 0} icon={Package} color="red" subtitle={t('dashboard.critical_parts', 'repuestos críticos')} />
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <StatCard title={t('dashboard.total_wos', 'Total OTs')} value={otTotal} icon={Activity} color="slate" subtitle={`${otCerradas} ${t('dashboard.closed', 'cerradas')}`} />
            <StatCard title={t('dashboard.active_pms', 'PM Activos')} value={data.planes_mantenimiento?.total ?? 0} icon={TrendingUp} color="green" subtitle={t('dashboard.scheduled_plans', 'planes programados')} />
            <StatCard title={t('dashboard.clients', 'Clientes')} value={data.clientes?.total ?? 0} icon={Users} color="green" />
          </div>

          <div className="mb-6 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.wo_trend_12m', 'Tendencia de OTs (12 meses)')}</h2>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={otMesData}>
                    <defs>
                      <linearGradient id="colorOt" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
                    <YAxis stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                    <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="cantidad" stroke="#3b82f6" strokeWidth={2} fill="url(#colorOt)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.wo_by_status', 'OTs por Estado')}</h2>
              {estadoPie.length > 0 ? (
                <>
                  <div className="h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={estadoPie} cx="50%" cy="50%" innerRadius={40} outerRadius={70} paddingAngle={3} dataKey="value">
                          {estadoPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 text-sm">
                    {estadoPie.map(e => (
                      <div key={e.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="h-3 w-3 rounded-full" style={{ backgroundColor: e.color }} />
                          <span className="text-slate-600">{e.name}</span>
                        </div>
                        <span className="font-medium text-slate-900">{e.value}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-slate-400">{t('dashboard.no_data', 'Sin datos')}</p>
              )}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.wo_by_type', 'OTs por Tipo')}</h2>
              {tipoPie.length > 0 ? (
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={tipoPie} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis type="number" stroke="#94a3b8" fontSize={12} allowDecimals={false} />
                      <YAxis type="category" dataKey="name" stroke="#94a3b8" fontSize={12} width={90} />
                      <Tooltip />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                        {tipoPie.map((t, i) => <Cell key={i} fill={t.color} />)}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <p className="text-slate-400">{t('dashboard.no_data', 'Sin datos')}</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.operational_summary', 'Resumen Operativo')}</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4">
                  <span className="text-sm font-medium text-blue-800">{t('dashboard.close_effectiveness', 'Efectividad de cierre')}</span>
                  <span className="text-lg font-bold text-blue-700">
                    {otTotal > 0 ? Math.round((otCerradas / otTotal) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-amber-50 p-4">
                  <span className="text-sm font-medium text-amber-800">{t('dashboard.pending_wos', 'OTs pendientes')}</span>
                  <span className="text-lg font-bold text-amber-700">{(data.ordenes_trabajo?.abiertas ?? 0) + (data.ordenes_trabajo?.en_proceso ?? 0)}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-green-50 p-4">
                  <span className="text-sm font-medium text-green-800">{t('dashboard.active_vs_overdue_pms', 'PM activos vs vencidos')}</span>
                  <span className="text-lg font-bold text-green-700">
                    {(data.planes_mantenimiento?.total ?? 0) - (data.planes_mantenimiento?.vencidos ?? 0)} / {data.planes_mantenimiento?.vencidos ?? 0}
                  </span>
                </div>
                {(data.inventario?.items_bajo_stock ?? 0) > 0 && (
                  <div className="flex items-center justify-between rounded-lg bg-red-50 p-4">
                    <span className="text-sm font-medium text-red-800">{t('dashboard.parts_below_min', 'Repuestos bajo stock mínimo')}</span>
                    <span className="text-lg font-bold text-red-700">{data.inventario?.items_bajo_stock}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'erp' && erp && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard title={t('dashboard.total_invoiced', 'Total Facturado')} value={COP(erp.facturacion.total_facturado)} icon={FileText} color="blue" subtitle={`${erp.facturacion.total_facturas} ${t('dashboard.invoices', 'facturas')}`} />
            <StatCard title={t('dashboard.pending_portfolio', 'Cartera Pendiente')} value={COP(erp.cartera.saldo_cartera)} icon={DollarSign} color="yellow" subtitle={`${erp.cartera.facturas_vencidas} ${t('dashboard.overdue', 'vencidas')}`} />
            <StatCard title={t('dashboard.overdue_portfolio', 'Cartera Vencida')} value={COP(erp.cartera.cartera_vencida)} icon={AlertTriangle} color="red" subtitle={t('dashboard.requires_management', 'requiere gestión')} />
            <StatCard title={t('dashboard.bank_balance', 'Disponible Bancos')} value={COP(erp.tesoreria.total_disponible)} icon={Landmark} color="green" subtitle={`${erp.tesoreria.cuentas_activas} ${t('dashboard.active_accounts', 'cuentas activas')}`} />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.invoicing_status', 'Estado de Facturación')}</h2>
              {facturacionPie.length > 0 ? (
                <>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={facturacionPie} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={4} dataKey="value">
                          <Cell fill="#2563eb" />
                          <Cell fill="#f59e0b" />
                        </Pie>
                        <Tooltip formatter={(v) => COP(Number(v))} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-6 text-sm">
                    {facturacionPie.map((d, i) => (
                      <div key={d.name} className="flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full" style={{ backgroundColor: i === 0 ? '#2563eb' : '#f59e0b' }} />
                        <span className="text-slate-600">{d.name}: {COP(d.value)}</span>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-slate-400">{t('dashboard.no_invoicing_data', 'Sin datos de facturación')}</p>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.financial_indicators', 'Indicadores Financieros')}</h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-lg bg-blue-50 p-4">
                  <span className="text-sm font-medium text-blue-800">{t('dashboard.invoices_with_cufe', 'Facturas con CUFE')}</span>
                  <span className="text-lg font-bold text-blue-700">{erp.facturacion.facturas_dian}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-amber-50 p-4">
                  <span className="text-sm font-medium text-amber-800">{t('dashboard.without_cufe_pending', 'Sin CUFE (pendientes)')}</span>
                  <span className="text-lg font-bold text-amber-700">{erp.facturacion.total_facturas - erp.facturacion.facturas_dian}</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-green-50 p-4">
                  <span className="text-sm font-medium text-green-800">{t('dashboard.collection_vs_invoiced', 'Recaudo vs Facturado')}</span>
                  <span className="text-lg font-bold text-green-700">
                    {erp.facturacion.total_facturado > 0 ? Math.round((erp.facturacion.facturado_pagado / erp.facturacion.total_facturado) * 100) : 0}%
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
                  <span className="text-sm font-medium text-slate-700">{t('dashboard.avg_collection_days', 'Días promedio cobro')}</span>
                  <span className="text-lg font-bold text-slate-700">
                    {erp.cartera.facturas_vencidas > 0 ? '> 30' : '< 30'} {t('dashboard.days', 'días')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {osResumen && osResumen.total > 0 && (
            <>
              <h2 className="mb-4 mt-6 text-lg font-semibold text-slate-900">{t('dashboard.service_orders', 'Órdenes de Servicio')}</h2>
              <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard title={t('dashboard.os_total', 'OS Total')} value={osResumen.total} icon={ClipboardList} color="blue" subtitle={`${osResumen.activas} ${t('dashboard.active', 'activas')}`} />
                <StatCard title={t('dashboard.completed', 'Completadas')} value={osResumen.completadas} icon={Activity} color="green" subtitle={t('dashboard.pending_to_invoice', 'pendientes de facturar')} />
                <StatCard title={t('dashboard.invoiced', 'Facturadas')} value={osResumen.facturadas} icon={FileText} color="blue" subtitle={COP(osResumen.ingreso_facturado)} />
                <StatCard title={t('dashboard.os_total_cost', 'Costo Total OS')} value={COP(osResumen.costo_total)} icon={DollarSign} color="slate" />
              </div>
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">{t('dashboard.by_status', 'Por Estado')}</h3>
                  <div className="space-y-2">
                    {osResumen.por_estado.map(e => (
                      <div key={e.estado} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                        <span className="text-sm capitalize text-slate-600">{e.estado.replace(/_/g, ' ')}</span>
                        <span className="text-sm font-bold text-slate-800">{e.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">{t('dashboard.by_type', 'Por Tipo')}</h3>
                  <div className="space-y-2">
                    {osResumen.por_tipo.map(t => (
                      <div key={t.tipo} className="flex items-center justify-between rounded-lg bg-slate-50 p-3">
                        <span className="text-sm capitalize text-slate-600">{t.tipo}</span>
                        <span className="text-sm font-bold text-slate-800">{t.total}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {tab === 'erp' && !erp && (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
          <p className="text-slate-400">{t('dashboard.erp_no_data', 'Los KPIs financieros se cargan del backend. Verifica que el servidor esté corriendo.')}</p>
        </div>
      )}

      {tab === 'salud' && (
        <>
          {indicadores && (
            <>
              <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="rounded-lg bg-blue-100 p-2"><Gauge size={20} className="text-blue-600" /></div>
                    <span className="text-sm font-medium text-slate-500">{t('dashboard.dso', 'DSO (Días cobro)')}</span>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{indicadores.dso} <span className="text-base font-normal text-slate-400">{t('dashboard.days', 'días')}</span></p>
                  <p className="mt-1 text-xs text-slate-500">{indicadores.facturas_vencidas} {t('dashboard.overdue_invoices', 'facturas vencidas de')} {indicadores.facturas_pendientes} {t('dashboard.pending_invoices', 'pendientes')}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="rounded-lg bg-green-100 p-2"><BarChart3 size={20} className="text-green-600" /></div>
                    <span className="text-sm font-medium text-slate-500">{t('dashboard.inventory_turnover', 'Rotación Inventario')}</span>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{indicadores.rotacion_inventario}x <span className="text-base font-normal text-slate-400">{t('dashboard.per_year', '/año')}</span></p>
                  <p className="mt-1 text-xs text-slate-500">{t('dashboard.inventory', 'Inventario')}: {COP(indicadores.inventario_valorizado)}</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="rounded-lg bg-amber-100 p-2"><UserCheck size={20} className="text-amber-600" /></div>
                    <span className="text-sm font-medium text-slate-500">{t('dashboard.os_compliance', 'Cumplimiento OS')}</span>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{indicadores.tasa_cumplimiento_os}%</p>
                  <p className="mt-1 text-xs text-slate-500">{indicadores.tecnicos_activos} {t('dashboard.technicians', 'técnicos')} · {indicadores.horas_trabajadas_30d}h (30d)</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="rounded-lg bg-purple-100 p-2"><DollarSign size={20} className="text-purple-600" /></div>
                    <span className="text-sm font-medium text-slate-500">{t('dashboard.collection_effectiveness', 'Efectividad Cobranza')}</span>
                  </div>
                  <p className="text-3xl font-bold text-slate-900">{indicadores.efectividad_cobranza}%</p>
                  <p className="mt-1 text-xs text-slate-500">{t('dashboard.collection', 'Recaudo')}: {COP(indicadores.recaudo_30d)} / {COP(indicadores.facturado_30d)}</p>
                </div>
              </div>

              <div className="mb-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">{t('dashboard.purchases_30d', 'Compras (30 días)')}</h3>
                  <div className="flex items-center gap-4">
                    <ShoppingCart size={32} className="text-slate-300" />
                    <div>
                      <p className="text-2xl font-bold text-slate-900">{COP(indicadores.total_compras_30d)}</p>
                      <p className="text-xs text-slate-500">{indicadores.ordenes_compra_30d} {t('dashboard.purchase_orders', 'órdenes de compra')}</p>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                  <h3 className="mb-3 text-sm font-semibold text-slate-700">{t('dashboard.invoicing_vs_collection_30d', 'Facturación vs Recaudo (30 días)')}</h3>
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <div className="mb-1 flex justify-between text-xs text-slate-500">
                        <span>{t('dashboard.collected', 'Recaudado')}</span>
                        <span>{indicadores.efectividad_cobranza}%</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-slate-100">
                        <div className="h-3 rounded-full bg-green-500 transition-all" style={{ width: `${Math.min(indicadores.efectividad_cobranza, 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {actividad.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">{t('dashboard.recent_activity', 'Actividad Reciente')}</h2>
              <div className="space-y-3">
                {actividad.map((a, i) => {
                  const tipoLabel: Record<string, string> = { factura: 'Factura', orden_trabajo: 'OT', orden_servicio: 'OS', compra: 'Compra', inventario: 'Inventario' };
                  const tipoColor: Record<string, string> = { factura: 'bg-blue-100 text-blue-700', orden_trabajo: 'bg-amber-100 text-amber-700', orden_servicio: 'bg-green-100 text-green-700', compra: 'bg-purple-100 text-purple-700', inventario: 'bg-slate-100 text-slate-700' };
                  const fecha = new Date(a.created_at);
                  const hace = Math.round((Date.now() - fecha.getTime()) / 86400000);
                  const haceTxt = hace === 0 ? t('dashboard.today', 'Hoy') : hace === 1 ? t('dashboard.yesterday', 'Ayer') : `${t('dashboard.days_ago', 'Hace')} ${hace}d`;
                  return (
                    <div key={`${a.tipo}-${a.id}-${i}`} className="flex items-center gap-3 rounded-lg border border-slate-100 p-3">
                      <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-semibold uppercase ${tipoColor[a.tipo] || 'bg-slate-100 text-slate-600'}`}>
                        {tipoLabel[a.tipo] || a.tipo}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className="text-sm font-medium text-slate-800">{a.titulo}</span>
                        {a.estado && <span className="ml-2 text-xs text-slate-400 capitalize">{a.estado.replace(/_/g, ' ')}</span>}
                      </div>
                      {a.valor && <span className="shrink-0 text-sm font-medium text-slate-600">{COP(Number(a.valor))}</span>}
                      <span className="shrink-0 text-xs text-slate-400">{haceTxt}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
