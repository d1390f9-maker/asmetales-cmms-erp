'use client';

import { useEffect, useState } from 'react';
import { Package, DollarSign, Wrench, Hash, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


export default function HistorialRepuestosPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'equipos' | 'repuestos'>('equipos');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/historial-repuestos').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar el historial</p>;

  const { resumen, tendencia, por_equipo, top_repuestos } = data;
  const top8 = por_equipo.slice(0, 8);

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Historial de Repuestos</h1>
          <p className="text-sm text-slate-500">Consumo de repuestos por equipo y tendencia de costos</p>
        </div>
        <button onClick={() => { const token = localStorage.getItem('token'); window.open(`${api.defaults.baseURL}/dashboard/historial-repuestos/excel?token=${token}`, '_blank'); }}
          className="flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100 self-start">
          <Download size={16} /> Exportar Excel
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Wrench, color: 'bg-blue-100 text-blue-600', label: 'Equipos con consumo', value: resumen.total_equipos },
          { icon: DollarSign, color: 'bg-green-100 text-green-600', label: 'Costo Total', value: COP(resumen.costo_total) },
          { icon: Hash, color: 'bg-amber-100 text-amber-600', label: 'Total Items', value: resumen.total_items.toLocaleString() },
          { icon: Package, color: 'bg-purple-100 text-purple-600', label: 'Repuestos Distintos', value: resumen.repuestos_distintos },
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
        {top8.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Top 8 Equipos por Costo de Repuestos</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={top8} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <YAxis type="category" dataKey="activo_codigo" stroke="#94a3b8" fontSize={10} width={80} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="costo_total" name="Costo" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {tendencia.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Tendencia de Costos (12 meses)</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={tendencia}>
                  <defs>
                    <linearGradient id="colorCosto" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Area type="monotone" dataKey="costo" name="Costo" stroke="#8b5cf6" strokeWidth={2} fill="url(#colorCosto)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b px-6 py-3">
          {(['equipos', 'repuestos'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {t === 'equipos' ? 'Por Equipo' : 'Top Repuestos'}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          {tab === 'equipos' ? (
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-3">Equipo</th>
                  <th className="p-3">{t('common.code', t('common.code', 'Código'))}</th>
                  <th className="p-3 text-right">Items</th>
                  <th className="p-3 text-right">{t('common.quantity', t('common.quantity', 'Cantidad'))}</th>
                  <th className="p-3 text-right">Costo Total</th>
                </tr>
              </thead>
              <tbody>
                {por_equipo.map((e: any) => (
                  <tr key={e.activo_id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-medium text-slate-800">{e.activo_nombre}</td>
                    <td className="p-3 font-mono text-xs text-slate-500">{e.activo_codigo}</td>
                    <td className="p-3 text-right">{e.total_items}</td>
                    <td className="p-3 text-right">{e.cantidad_total}</td>
                    <td className="p-3 text-right font-bold text-slate-900">{COP(e.costo_total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-3">Repuesto</th>
                  <th className="p-3 text-right">{t('common.quantity', 'Cantidad')}</th>
                  <th className="p-3 text-right">Costo Prom.</th>
                  <th className="p-3 text-right">Costo Total</th>
                  <th className="p-3 text-right">OS Usadas</th>
                </tr>
              </thead>
              <tbody>
                {top_repuestos.map((r: any, i: number) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-medium text-slate-800">{r.descripcion}</td>
                    <td className="p-3 text-right">{r.cantidad_total}</td>
                    <td className="p-3 text-right font-mono">{COP(r.costo_promedio)}</td>
                    <td className="p-3 text-right font-bold text-slate-900">{COP(r.costo_total)}</td>
                    <td className="p-3 text-right">{r.os_usada}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
