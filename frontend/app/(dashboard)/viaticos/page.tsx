'use client';

import { useEffect, useState } from 'react';
import { Plane, Hotel, Car, Calendar, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


export default function ViaticosPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'clientes' | 'detalle'>('clientes');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/viaticos').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar datos de viáticos</p>;

  const { resumen, por_cliente, tendencia, detalle } = data;

  return (
    <div>
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Viáticos y Hospedaje</h1>
          <p className="text-sm text-slate-500">Control de gastos de desplazamiento y hospedaje por OS</p>
        </div>
        <button onClick={() => { const token = localStorage.getItem('token'); window.open(`${api.defaults.baseURL}/dashboard/viaticos/excel?token=${token}`, '_blank'); }}
          className="flex items-center gap-2 rounded-lg border border-green-300 bg-green-50 px-4 py-2 text-sm font-medium text-green-700 hover:bg-green-100 self-start">
          <Download size={16} /> Exportar Excel
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Hotel, color: 'bg-amber-100 text-amber-600', label: 'Hospedaje Total', value: COP(resumen.total_hospedaje) },
          { icon: Car, color: 'bg-blue-100 text-blue-600', label: 'Transporte Total', value: COP(resumen.total_transporte) },
          { icon: Plane, color: 'bg-purple-100 text-purple-600', label: 'Viáticos Total', value: COP(resumen.total_viaticos) },
          { icon: Calendar, color: 'bg-green-100 text-green-600', label: 'Días Hospedaje', value: `${resumen.total_dias} días / ${resumen.total_os} OS` },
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
        {por_cliente.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Gasto por Cliente</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={por_cliente.slice(0, 8)} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <YAxis type="category" dataKey="cliente_nombre" stroke="#94a3b8" fontSize={10} width={100} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Legend />
                  <Bar dataKey="hospedaje" name="Hospedaje" stackId="a" fill="#f59e0b" />
                  <Bar dataKey="transporte" name="Transporte" stackId="a" fill="#3b82f6" />
                  <Bar dataKey="viaticos" name="Viáticos" stackId="a" fill="#8b5cf6" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
        {tendencia.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-slate-700">Tendencia Mensual (12 meses)</h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tendencia}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mes" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
                  <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
                  <Legend />
                  <Bar dataKey="hospedaje" name="Hospedaje" fill="#f59e0b" />
                  <Bar dataKey="transporte" name="Transporte" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b px-6 py-3">
          {(['clientes', 'detalle'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${tab === t ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'}`}>
              {t === 'clientes' ? 'Por Cliente' : 'Detalle OS'}
            </button>
          ))}
        </div>
        <div className="overflow-x-auto">
          {tab === 'clientes' ? (
            <table className="w-full text-sm min-w-[600px]">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-3">Cliente</th>
                  <th className="p-3 text-right">OS</th>
                  <th className="p-3 text-right">Días</th>
                  <th className="p-3 text-right">Hospedaje</th>
                  <th className="p-3 text-right">Transporte</th>
                  <th className="p-3 text-right">Viáticos</th>
                  <th className="p-3 text-right">{t('common.total', t('common.total', 'Total'))}</th>
                </tr>
              </thead>
              <tbody>
                {por_cliente.map((c: any, i: number) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-medium text-slate-800">{c.cliente_nombre}</td>
                    <td className="p-3 text-right">{c.total_os}</td>
                    <td className="p-3 text-right">{c.dias_total}</td>
                    <td className="p-3 text-right text-amber-700">{COP(c.hospedaje)}</td>
                    <td className="p-3 text-right text-blue-700">{COP(c.transporte)}</td>
                    <td className="p-3 text-right text-purple-700">{COP(c.viaticos)}</td>
                    <td className="p-3 text-right font-bold">{COP(c.hospedaje + c.transporte + c.viaticos)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-sm min-w-[700px]">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="p-3">OS</th>
                  <th className="p-3">Cliente</th>
                  <th className="p-3">Hotel</th>
                  <th className="p-3 text-right">Días</th>
                  <th className="p-3 text-right">Hospedaje</th>
                  <th className="p-3 text-right">Transporte</th>
                  <th className="p-3">{t('common.status', t('common.status', 'Estado'))}</th>
                </tr>
              </thead>
              <tbody>
                {detalle.map((d: any, i: number) => (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-3 font-mono text-xs">{d.consecutivo}</td>
                    <td className="p-3 font-medium text-slate-800">{d.cliente_nombre}</td>
                    <td className="p-3 text-slate-600">{d.hotel_nombre || '-'}</td>
                    <td className="p-3 text-right">{d.dias_hospedaje}</td>
                    <td className="p-3 text-right text-amber-700">{COP(d.costo_hospedaje)}</td>
                    <td className="p-3 text-right text-blue-700">{COP(d.costo_transporte)}</td>
                    <td className="p-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${d.estado === 'completada' || d.estado === 'facturada' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{d.estado}</span>
                      {d.servicio_todo_costo && <span className="ml-1 rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">TC</span>}
                    </td>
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
