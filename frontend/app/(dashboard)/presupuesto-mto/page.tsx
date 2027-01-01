'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Wrench, Shield, TrendingUp, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


export default function PresupuestoMtoPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/presupuesto-mantenimiento').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar la proyección</p>;

  const { resumen, proyeccion } = data;
  const pieData = [
    { name: 'Preventivo', value: resumen.preventivo_12_meses },
    { name: 'Correctivo', value: resumen.correctivo_12_meses },
  ].filter(d => d.value > 0);

  const exportExcel = () => {
    const token = localStorage.getItem('token');
    window.open(`${api.defaults.baseURL}/dashboard/presupuesto-mantenimiento/excel?token=${token}`, '_blank');
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Presupuesto de Mantenimiento</h1>
          <p className="text-sm text-slate-500">Proyección 12 meses — preventivo (planes activos) + correctivo (promedio histórico)</p>
        </div>
        <button onClick={exportExcel} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
          <Download size={16} /> Exportar Excel
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-blue-100 p-2"><DollarSign size={20} className="text-blue-600" /></div>
            <span className="text-sm font-medium text-slate-500">Total 12 Meses</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{COP(resumen.total_12_meses)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-green-100 p-2"><Shield size={20} className="text-green-600" /></div>
            <span className="text-sm font-medium text-slate-500">Preventivo</span>
          </div>
          <p className="text-2xl font-bold text-green-700">{COP(resumen.preventivo_12_meses)}</p>
          <p className="mt-1 text-xs text-slate-500">{resumen.planes_activos} planes activos</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-red-100 p-2"><Wrench size={20} className="text-red-600" /></div>
            <span className="text-sm font-medium text-slate-500">Correctivo</span>
          </div>
          <p className="text-2xl font-bold text-red-700">{COP(resumen.correctivo_12_meses)}</p>
          <p className="mt-1 text-xs text-slate-500">{resumen.equipos_correctivo} equipos con historial</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-amber-100 p-2"><TrendingUp size={20} className="text-amber-600" /></div>
            <span className="text-sm font-medium text-slate-500">Ratio Prev/Corr</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{resumen.ratio_prev_corr}:1</p>
          <p className="mt-1 text-xs text-slate-500">{resumen.ratio_prev_corr >= 3 ? 'Clase mundial (≥3:1)' : resumen.ratio_prev_corr >= 1 ? 'Bueno' : 'Reactivo — aumentar PM'}</p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-slate-700">Proyección Mensual</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={proyeccion}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                <Legend />
                <Bar dataKey="preventivo" name="Preventivo" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="correctivo" name="Correctivo" stackId="a" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        {pieData.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Distribución</h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} dataKey="value"
                    label={({ name, percent }) => `${name}: ${((percent ?? 0) * 100).toFixed(0)}%`} labelLine={false}>
                    <Cell fill="#10b981" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip formatter={(v) => COP(Number(v))} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="p-3">Mes</th>
              <th className="p-3 text-right">Preventivo</th>
              <th className="p-3 text-right">Correctivo</th>
              <th className="p-3 text-right">{t('common.total', t('common.total', 'Total'))}</th>
              <th className="p-3 text-right">% Preventivo</th>
            </tr>
          </thead>
          <tbody>
            {proyeccion.map((m: any) => {
              const pct = m.total > 0 ? Math.round((m.preventivo / m.total) * 100) : 0;
              return (
                <tr key={m.mes_iso} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-800">{m.mes}</td>
                  <td className="p-3 text-right text-green-700">{COP(m.preventivo)}</td>
                  <td className="p-3 text-right text-red-600">{COP(m.correctivo)}</td>
                  <td className="p-3 text-right font-bold text-slate-900">{COP(m.total)}</td>
                  <td className="p-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="h-2 w-16 rounded-full bg-slate-100">
                        <div className="h-2 rounded-full bg-green-500" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs">{pct}%</span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold">
              <td className="p-3 text-slate-900">TOTAL</td>
              <td className="p-3 text-right text-green-700">{COP(resumen.preventivo_12_meses)}</td>
              <td className="p-3 text-right text-red-600">{COP(resumen.correctivo_12_meses)}</td>
              <td className="p-3 text-right text-slate-900">{COP(resumen.total_12_meses)}</td>
              <td className="p-3 text-right text-xs">
                {resumen.total_12_meses > 0 ? Math.round((resumen.preventivo_12_meses / resumen.total_12_meses) * 100) : 0}%
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
}
