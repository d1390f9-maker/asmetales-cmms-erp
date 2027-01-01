'use client';

import { useEffect, useState, useMemo } from 'react';
import { Users2, Clock, DollarSign, ClipboardList, TrendingUp, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


export default function ProductividadTecnicosPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [sortKey, setSortKey] = useState('total_horas');
  const [sortAsc, setSortAsc] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/productividad-tecnicos').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const sorted = useMemo(() => {
    if (!data) return [];
    return [...data.tecnicos].sort((a: any, b: any) => sortAsc ? a[sortKey] - b[sortKey] : b[sortKey] - a[sortKey]);
  }, [data, sortKey, sortAsc]);

  function toggleSort(key: string) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(false); }
  }

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar la productividad</p>;

  const { resumen, tendencia } = data;
  const topChart = data.tecnicos.slice(0, 8);

  const exportExcel = () => {
    const token = localStorage.getItem('token');
    window.open(`${api.defaults.baseURL}/dashboard/productividad-tecnicos/excel?token=${token}`, '_blank');
  };

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Productividad Técnicos</h1>
          <p className="text-sm text-slate-500">Horas, órdenes de servicio e ingreso generado por técnico</p>
        </div>
        <button onClick={exportExcel} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">
          <Download size={16} /> Exportar Excel
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { icon: Users2, color: 'bg-blue-100 text-blue-600', label: 'Técnicos', value: resumen.total_tecnicos },
          { icon: Clock, color: 'bg-amber-100 text-amber-600', label: 'Total Horas', value: `${resumen.total_horas}h` },
          { icon: ClipboardList, color: 'bg-green-100 text-green-600', label: 'OS Atendidas', value: resumen.total_os },
          { icon: DollarSign, color: 'bg-purple-100 text-purple-600', label: 'Ingreso Generado', value: COP(resumen.total_ingreso) },
          { icon: TrendingUp, color: 'bg-cyan-100 text-cyan-600', label: 'Prom h/día', value: `${resumen.promedio_horas_dia}h` },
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
        {topChart.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Horas por Técnico</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topChart} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} />
                  <YAxis type="category" dataKey="nombre" stroke="#94a3b8" fontSize={10} width={100} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Bar dataKey="horas_normales" name="Normales" stackId="a" fill="#2563eb" />
                  <Bar dataKey="horas_extra" name="Extras" stackId="a" fill="#f59e0b" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {tendencia.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Tendencia Mensual (6 meses)</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={tendencia}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={11} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Line type="monotone" dataKey="horas" name="Horas" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="tecnicos" name="Técnicos activos" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <div className="border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">Detalle por Técnico</h2>
        </div>
        <table className="w-full text-sm min-w-[900px]">
          <thead>
            <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="p-3">Técnico</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('total_horas')}>Horas</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('horas_extra')}>Extras</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('dias_trabajados')}>Días</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('productividad')}>h/día</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('os_atendidas')}>OS</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('os_completadas')}>Compl.</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('promedio_horas_os')}>h/OS</th>
              <th className="p-3 text-right cursor-pointer select-none" onClick={() => toggleSort('ingreso_generado')}>Ingreso</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((t: any) => (
              <tr key={t.nombre} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-3 font-medium text-slate-800">{t.nombre}</td>
                <td className="p-3 text-right font-medium">{t.total_horas}h</td>
                <td className="p-3 text-right text-amber-600">{t.horas_extra}h</td>
                <td className="p-3 text-right">{t.dias_trabajados}</td>
                <td className="p-3 text-right">
                  <span className={`font-medium ${t.productividad >= 8 ? 'text-green-600' : t.productividad >= 6 ? 'text-blue-600' : 'text-slate-600'}`}>
                    {t.productividad}
                  </span>
                </td>
                <td className="p-3 text-right">{t.os_atendidas}</td>
                <td className="p-3 text-right text-green-600">{t.os_completadas}</td>
                <td className="p-3 text-right">{t.promedio_horas_os}</td>
                <td className="p-3 text-right font-medium text-purple-700">{COP(t.ingreso_generado)}</td>
              </tr>
            ))}
            {sorted.length === 0 && (
              <tr><td colSpan={9} className="p-8 text-center text-slate-400">No hay registros de horas de técnicos</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
