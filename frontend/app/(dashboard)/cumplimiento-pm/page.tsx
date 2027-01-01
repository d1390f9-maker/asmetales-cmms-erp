'use client';

import { useEffect, useState, useMemo } from 'react';
import { CalendarClock, AlertTriangle, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  al_dia: { label: 'Al día', color: '#10b981', bg: 'bg-green-100 text-green-800', icon: CheckCircle2 },
  proximo: { label: 'Próximo (≤7d)', color: '#f59e0b', bg: 'bg-amber-100 text-amber-800', icon: Clock },
  vencido: { label: 'Vencido', color: '#ef4444', bg: 'bg-red-100 text-red-800', icon: XCircle },
  sin_programar: { label: 'Sin programar', color: '#94a3b8', bg: 'bg-slate-100 text-slate-700', icon: AlertTriangle },
};


export default function CumplimientoPMPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/cumplimiento-pm').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    return filterStatus ? data.detalle.filter((d: any) => d.status === filterStatus) : data.detalle;
  }, [data, filterStatus]);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar el cumplimiento</p>;

  const { resumen } = data;
  const pieData = [
    { name: 'Al día', value: resumen.al_dia },
    { name: 'Próximo', value: resumen.proximos },
    { name: 'Vencido', value: resumen.vencidos },
    { name: 'Sin programar', value: resumen.sin_programar },
  ].filter(d => d.value > 0);
  const pieColors = ['#10b981', '#f59e0b', '#ef4444', '#94a3b8'];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Cumplimiento PM</h1>
        <p className="text-sm text-slate-500">Estado de planes de mantenimiento preventivo</p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500 mb-1">Cumplimiento</p>
          <p className={`text-3xl font-bold ${resumen.cumplimiento >= 80 ? 'text-green-600' : resumen.cumplimiento >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
            {resumen.cumplimiento}%
          </p>
        </div>
        {(['al_dia', 'proximo', 'vencido', 'sin_programar'] as const).map(key => {
          const cfg = STATUS_CONFIG[key];
          const count = key === 'al_dia' ? resumen.al_dia : key === 'proximo' ? resumen.proximos : key === 'vencido' ? resumen.vencidos : resumen.sin_programar;
          const Icon = cfg.icon;
          return (
            <button key={key} onClick={() => setFilterStatus(filterStatus === key ? '' : key)}
              className={`rounded-xl border p-5 shadow-sm text-left transition-all ${filterStatus === key ? 'ring-2 ring-blue-500 bg-blue-50' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
              <div className="flex items-center gap-2 mb-1">
                <Icon size={16} style={{ color: cfg.color }} />
                <span className="text-sm text-slate-500">{cfg.label}</span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{count}</p>
            </button>
          );
        })}
      </div>

      {pieData.length > 0 && (
        <div className="mb-6 grid gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Distribución por Estado</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value"
                    label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                    {pieData.map((_, i) => <Cell key={i} fill={pieColors[i % pieColors.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Costo Estimado PM por Estado</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Al día', value: data.detalle.filter((d: any) => d.status === 'al_dia').reduce((s: number, d: any) => s + d.costo_estimado, 0) },
                  { name: 'Próximo', value: data.detalle.filter((d: any) => d.status === 'proximo').reduce((s: number, d: any) => s + d.costo_estimado, 0) },
                  { name: 'Vencido', value: data.detalle.filter((d: any) => d.status === 'vencido').reduce((s: number, d: any) => s + d.costo_estimado, 0) },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="value" name="Costo" fill="#2563eb" radius={[4, 4, 0, 0]}>
                    {[0, 1, 2].map(i => <Cell key={i} fill={pieColors[i]} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[800px]">
          <thead>
            <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="p-3">Plan</th>
              <th className="p-3">Equipo</th>
              <th className="p-3">Cliente</th>
              <th className="p-3">Frecuencia</th>
              <th className="p-3">Próx. Ejecución</th>
              <th className="p-3 text-right">Días</th>
              <th className="p-3">{t('common.status', t('common.status', 'Estado'))}</th>
              <th className="p-3 text-right">OT Prev.</th>
              <th className="p-3 text-right">Costo Est.</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p: any) => {
              const cfg = STATUS_CONFIG[p.status] || STATUS_CONFIG.sin_programar;
              return (
                <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-800">{p.nombre}</td>
                  <td className="p-3">{p.activo} <span className="text-xs text-slate-400">({p.activo_codigo})</span></td>
                  <td className="p-3 text-slate-500">{p.cliente || '—'}</td>
                  <td className="p-3">{p.frecuencia}</td>
                  <td className="p-3">{p.proxima_ejecucion ? new Date(p.proxima_ejecucion).toLocaleDateString('es-CO') : '—'}</td>
                  <td className={`p-3 text-right font-medium ${p.dias_restantes !== null && p.dias_restantes < 0 ? 'text-red-600' : ''}`}>
                    {p.dias_restantes !== null ? p.dias_restantes : '—'}
                  </td>
                  <td className="p-3">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${cfg.bg}`}>
                      {cfg.label}
                    </span>
                  </td>
                  <td className="p-3 text-right">{p.ot_completadas}</td>
                  <td className="p-3 text-right font-mono">{COP(p.costo_estimado)}</td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr><td colSpan={9} className="p-8 text-center text-slate-400">
                {filterStatus ? 'No hay planes con ese estado' : 'No hay planes preventivos activos'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
