'use client';

import { useEffect, useState, useMemo } from 'react';
import { Wrench, DollarSign, Clock, ClipboardList, TrendingUp, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';

const PIE_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899'];

export default function CostoEquiposPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState<string>('costo_total');
  const [sortAsc, setSortAsc] = useState(false);
  const [search, setSearch] = useState('');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/costo-equipos').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const sorted = useMemo(() => {
    if (!data) return [];
    let list = [...data.equipos];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((e: any) => e.nombre?.toLowerCase().includes(q) || e.codigo?.toLowerCase().includes(q) || e.serie?.toLowerCase().includes(q));
    }
    list.sort((a: any, b: any) => sortAsc ? (a[sortKey] ?? 0) - (b[sortKey] ?? 0) : (b[sortKey] ?? 0) - (a[sortKey] ?? 0));
    return list;
  }, [data, sortKey, sortAsc, search]);

  function toggleSort(key: string) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  }

  const SortIcon = ({ k }: { k: string }) => sortKey === k ? (sortAsc ? <ChevronUp size={12} /> : <ChevronDown size={12} />) : null;

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar el análisis</p>;

  const top10 = data.equipos.slice(0, 10).filter((e: any) => e.costo_total > 0);
  const otVsOs = [
    { name: 'Órdenes de Trabajo', value: data.equipos.reduce((s: number, e: any) => s + e.costo_ot, 0) },
    { name: 'Órdenes de Servicio', value: data.equipos.reduce((s: number, e: any) => s + e.costo_os, 0) },
  ].filter(d => d.value > 0);

  const exportExcel = () => {
    const token = localStorage.getItem('token');
    window.open(`${api.defaults.baseURL}/dashboard/costo-equipos/excel?token=${token}`, '_blank');
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Costo por Equipo</h1>
          <p className="text-sm text-slate-500">Análisis de costos totales: OT + OS + repuestos por equipo</p>
        </div>
        <button onClick={exportExcel} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
          <Download size={16} /> Exportar Excel
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Wrench, color: 'bg-blue-100 text-blue-600', label: 'Equipos', value: data.resumen.total_equipos },
          { icon: DollarSign, color: 'bg-green-100 text-green-600', label: 'Costo Total Flota', value: COP(data.resumen.costo_total_flota) },
          { icon: ClipboardList, color: 'bg-amber-100 text-amber-600', label: 'Total OT + OS', value: `${data.resumen.total_ot} OT / ${data.resumen.total_os} OS` },
          { icon: Clock, color: 'bg-purple-100 text-purple-600', label: 'Horas Servicio', value: `${data.resumen.total_horas}h` },
        ].map(({ icon: Icon, color, label, value }) => (
          <div key={label} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className={`rounded-lg p-2 ${color}`}><Icon size={20} /></div>
              <span className="text-sm font-medium text-slate-500">{label}</span>
            </div>
            <p className="text-xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        {top10.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Top 10 Equipos por Costo</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={top10} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <YAxis type="category" dataKey="codigo" stroke="#94a3b8" fontSize={10} width={80} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="costo_ot" name="Costo OT" stackId="a" fill="#2563eb" />
                  <Bar dataKey="costo_os" name="Costo OS" stackId="a" fill="#10b981" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {otVsOs.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Distribución OT vs OS</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={otVsOs} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value" label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                    {otVsOs.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => COP(Number(v))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">Detalle por Equipo</h2>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar equipo..."
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none w-56" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead>
              <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="p-3">Equipo</th>
                <th className="p-3">{t('common.code', t('common.code', 'Código'))}</th>
                <th className="p-3">{t('common.location', t('common.location', 'Ubicación'))}</th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('cantidad_ot')}>OT <SortIcon k="cantidad_ot" /></th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('costo_ot')}>Costo OT <SortIcon k="costo_ot" /></th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('cantidad_os')}>OS <SortIcon k="cantidad_os" /></th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('costo_os')}>Costo OS <SortIcon k="costo_os" /></th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('horas_servicio')}>Horas <SortIcon k="horas_servicio" /></th>
                <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('costo_total')}>Total <SortIcon k="costo_total" /></th>
              </tr>
            </thead>
            <tbody>
              {sorted.map((e: any) => (
                <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-800">{e.nombre}</td>
                  <td className="p-3 font-mono text-xs text-slate-500">{e.codigo || '—'}</td>
                  <td className="p-3 text-slate-500">{e.ubicacion || '—'}</td>
                  <td className="p-3 text-right">{e.cantidad_ot}</td>
                  <td className="p-3 text-right text-blue-700">{COP(e.costo_ot)}</td>
                  <td className="p-3 text-right">{e.cantidad_os}</td>
                  <td className="p-3 text-right text-green-700">{COP(e.costo_os)}</td>
                  <td className="p-3 text-right">{e.horas_servicio}h</td>
                  <td className="p-3 text-right font-bold text-slate-900">{COP(e.costo_total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
