'use client';

import { useEffect, useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


export default function FlujoCajaPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/flujo-caja').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar la proyección</p>;

  const minSaldo = Math.min(...data.proyeccion.map((s: any) => s.saldo_proyectado));
  const maxSaldo = Math.max(...data.proyeccion.map((s: any) => s.saldo_proyectado));
  const tendencia = data.proyeccion.length > 1
    ? data.proyeccion[data.proyeccion.length - 1].saldo_proyectado - data.proyeccion[0].saldo_proyectado
    : 0;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Flujo de Caja</h1>
        <p className="text-sm text-slate-500">Proyección a 12 semanas basada en CxC, CxP y promedio histórico</p>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-green-100 p-2"><Wallet size={20} className="text-green-600" /></div>
            <span className="text-sm font-medium text-slate-500">Saldo Actual</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{COP(data.saldo_actual)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className="rounded-lg bg-blue-100 p-2"><DollarSign size={20} className="text-blue-600" /></div>
            <span className="text-sm font-medium text-slate-500">Ingreso Prom/Mes</span>
          </div>
          <p className="text-2xl font-bold text-slate-900">{COP(data.promedio_ingreso_mensual)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className={`rounded-lg p-2 ${tendencia >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              {tendencia >= 0 ? <TrendingUp size={20} className="text-green-600" /> : <TrendingDown size={20} className="text-red-600" />}
            </div>
            <span className="text-sm font-medium text-slate-500">Tendencia 12 sem</span>
          </div>
          <p className={`text-2xl font-bold ${tendencia >= 0 ? 'text-green-700' : 'text-red-700'}`}>{tendencia >= 0 ? '+' : ''}{COP(tendencia)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <div className={`rounded-lg p-2 ${minSaldo >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
              <TrendingDown size={20} className={minSaldo >= 0 ? 'text-green-600' : 'text-red-600'} />
            </div>
            <span className="text-sm font-medium text-slate-500">Mínimo Proyectado</span>
          </div>
          <p className={`text-2xl font-bold ${minSaldo >= 0 ? 'text-slate-900' : 'text-red-700'}`}>{COP(minSaldo)}</p>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Saldo Proyectado</h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data.proyeccion}>
              <defs>
                <linearGradient id="colorSaldo" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="semana" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
              <Tooltip formatter={(v) => COP(Number(v))} labelFormatter={(l) => `Semana ${l}`} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="3 3" />
              <Area type="monotone" dataKey="saldo_proyectado" name="Saldo" stroke="#2563eb" strokeWidth={2} fill="url(#colorSaldo)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Entradas vs Salidas por Semana</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.proyeccion}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="semana" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `$${(v / 1e6).toFixed(0)}M`} />
              <Tooltip formatter={(v) => COP(Number(v))} contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <Bar dataKey="entradas_estimadas" name="Entradas" fill="#22c55e" radius={[4, 4, 0, 0]} />
              <Bar dataKey="salidas" name="Salidas" fill="#ef4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-slate-50 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              <th className="p-3">Semana</th>
              <th className="p-3">Período</th>
              <th className="p-3 text-right">CxC Vence</th>
              <th className="p-3 text-right">Entrada Est.</th>
              <th className="p-3 text-right">Salidas</th>
              <th className="p-3 text-right">Saldo Proyectado</th>
            </tr>
          </thead>
          <tbody>
            {data.proyeccion.map((s: any) => (
              <tr key={s.semana} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="p-3 font-medium text-slate-800">{s.semana}</td>
                <td className="p-3 text-slate-500">{s.inicio} → {s.fin}</td>
                <td className="p-3 text-right text-green-700">{COP(s.entradas)}</td>
                <td className="p-3 text-right text-green-600">{COP(s.entradas_estimadas)}</td>
                <td className="p-3 text-right text-red-600">{COP(s.salidas)}</td>
                <td className={`p-3 text-right font-bold ${s.saldo_proyectado >= 0 ? 'text-slate-900' : 'text-red-700'}`}>{COP(s.saldo_proyectado)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
