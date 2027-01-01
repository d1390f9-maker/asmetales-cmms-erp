'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';


interface ClienteRent {
  id: string;
  nombre: string;
  total_os: number;
  costo_servicios: number;
  total_facturado: number;
  total_pagado: number;
  saldo_pendiente: number;
  margen: number;
  margen_pct: number;
}

export default function RentabilidadPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<ClienteRent[]>([]);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/rentabilidad-clientes')
      .then(r => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;

  const chartData = data
    .filter(c => c.total_facturado > 0)
    .slice(0, 10)
    .map(c => ({ name: c.nombre.length > 15 ? c.nombre.slice(0, 15) + '...' : c.nombre, facturado: c.total_facturado, costo: c.costo_servicios, margen: c.margen }));

  const totales = data.reduce((acc, c) => ({
    facturado: acc.facturado + c.total_facturado,
    costo: acc.costo + c.costo_servicios,
    pagado: acc.pagado + c.total_pagado,
    pendiente: acc.pendiente + c.saldo_pendiente,
    os: acc.os + c.total_os,
  }), { facturado: 0, costo: 0, pagado: 0, pendiente: 0, os: 0 });

  const margenGlobal = totales.facturado > 0 ? Math.round(((totales.facturado - totales.costo) / totales.facturado) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Rentabilidad por Cliente</h1>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500">{data.length} clientes</span>
          <button onClick={async () => {
            try {
              const res = await api.get('/dashboard/rentabilidad-clientes/excel', { responseType: 'blob' });
              const url = URL.createObjectURL(res.data);
              const a = document.createElement('a'); a.href = url; a.download = 'rentabilidad-clientes.xlsx'; a.click(); URL.revokeObjectURL(url);
            } catch { alert('Error descargando Excel'); }
          }} className="flex items-center gap-1.5 rounded-lg border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700 hover:bg-green-100">
            <Download size={14} /> Excel
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Total Facturado</p>
          <p className="text-lg font-bold text-blue-700">{COP(totales.facturado)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Costo Servicios</p>
          <p className="text-lg font-bold text-red-600">{COP(totales.costo)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Margen Global</p>
          <p className={`text-lg font-bold ${margenGlobal >= 30 ? 'text-green-700' : margenGlobal >= 10 ? 'text-amber-600' : 'text-red-600'}`}>{margenGlobal}%</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Recaudado</p>
          <p className="text-lg font-bold text-green-700">{COP(totales.pagado)}</p>
        </div>
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Pendiente Cobro</p>
          <p className="text-lg font-bold text-amber-600">{COP(totales.pendiente)}</p>
        </div>
      </div>

      {chartData.length > 0 && (
        <div className="rounded-xl border bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-slate-900">Top 10 Clientes por Facturación</h2>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ left: 100 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" tickFormatter={v => COP(v)} />
                <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => COP(Number(v))} />
                <Bar dataKey="facturado" name="Facturado" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                <Bar dataKey="costo" name="Costo" fill="#ef4444" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="sticky top-0 z-10 border-b bg-slate-50 px-4 py-3">
          <div className="grid grid-cols-8 gap-2 text-xs font-semibold text-slate-600">
            <div className="col-span-2">Cliente</div>
            <div className="text-right">OS</div>
            <div className="text-right">Facturado</div>
            <div className="text-right">Costo</div>
            <div className="text-right">Margen</div>
            <div className="text-right">Pagado</div>
            <div className="text-right">{t('common.pending', t('common.pending', 'Pendiente'))}</div>
          </div>
        </div>
        <div className="divide-y divide-slate-100">
          {data.map(c => (
            <div key={c.id} className="grid grid-cols-8 gap-2 px-4 py-3 text-sm hover:bg-slate-50">
              <div className="col-span-2 font-medium text-slate-900 truncate">{c.nombre}</div>
              <div className="text-right text-slate-600">{c.total_os}</div>
              <div className="text-right font-medium text-blue-700">{COP(c.total_facturado)}</div>
              <div className="text-right text-red-600">{COP(c.costo_servicios)}</div>
              <div className={`text-right font-bold ${c.margen_pct >= 30 ? 'text-green-700' : c.margen_pct >= 10 ? 'text-amber-600' : 'text-red-600'}`}>
                {c.margen_pct}%
              </div>
              <div className="text-right text-green-700">{COP(c.total_pagado)}</div>
              <div className="text-right text-amber-600">{COP(c.saldo_pendiente)}</div>
            </div>
          ))}
          {data.length === 0 && <p className="p-8 text-center text-slate-400">Sin datos de clientes</p>}
        </div>
      </div>
    </div>
  );
}
