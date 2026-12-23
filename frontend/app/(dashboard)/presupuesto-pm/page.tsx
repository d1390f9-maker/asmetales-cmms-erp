'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

interface DetalleMes { plan_id: string; plan_nombre: string; activo_nombre: string; costo: number }
interface MesProyeccion { mes: string; total: number; detalle: DetalleMes[] }
interface Presupuesto { periodo_meses: number; total_proyectado: number; proyeccion_mensual: MesProyeccion[] }

const mesesNombre = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export default function PresupuestoPMPage() {
  const [data, setData] = useState<Presupuesto | null>(null);
  const [meses, setMeses] = useState(12);
  const [expandido, setExpandido] = useState<string | null>(null);

  useEffect(() => { load(); }, [meses]);

  const load = () => { api.get(`/planes-pm/presupuesto?meses=${meses}`).then(r => setData(r.data)).catch(() => {}); };

  const mesLabel = (mesStr: string) => {
    const [y, m] = mesStr.split('-');
    return `${mesesNombre[parseInt(m) - 1]} ${y}`;
  };

  const maxMensual = data ? Math.max(...data.proyeccion_mensual.map(m => m.total), 1) : 1;

  return (
    <PermisoGate permiso="presupuesto-pm:ver">
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Presupuesto Mantenimiento Preventivo</h1>

      <div className="mb-6 flex items-center gap-4">
        <label className="text-sm text-slate-600">Proyeccion:</label>
        {[6, 12, 24].map(m => (
          <button key={m} onClick={() => setMeses(m)} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${meses === m ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>{m} meses</button>
        ))}
      </div>

      {data && (
        <>
          <div className="mb-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Total Proyectado</div>
              <div className="mt-1 text-2xl font-bold text-green-700">{COP(data.total_proyectado)}</div>
              <div className="mt-1 text-xs text-slate-400">Proximos {data.periodo_meses} meses</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Promedio Mensual</div>
              <div className="mt-1 text-2xl font-bold text-blue-700">{COP(Math.round(data.total_proyectado / data.periodo_meses))}</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-xs font-medium uppercase text-slate-500">Meses con PM</div>
              <div className="mt-1 text-2xl font-bold text-slate-800">{data.proyeccion_mensual.filter(m => m.total > 0).length} / {data.periodo_meses}</div>
            </div>
          </div>

          <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-lg font-semibold text-slate-800">Proyeccion Mensual</h3>
            <div className="space-y-2">
              {data.proyeccion_mensual.map(m => (
                <div key={m.mes}>
                  <div className="flex cursor-pointer items-center gap-3" onClick={() => setExpandido(expandido === m.mes ? null : m.mes)}>
                    <div className="w-16 text-xs font-medium text-slate-600">{mesLabel(m.mes)}</div>
                    <div className="flex-1">
                      <div className="h-6 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-blue-500 transition-all" style={{ width: `${(m.total / maxMensual) * 100}%` }} />
                      </div>
                    </div>
                    <div className="w-32 text-right text-sm font-bold text-slate-700">{COP(m.total)}</div>
                    <div className="w-6 text-slate-400">{m.detalle.length > 0 ? (expandido === m.mes ? '▼' : '▶') : ''}</div>
                  </div>
                  {expandido === m.mes && m.detalle.length > 0 && (
                    <div className="ml-20 mt-1 mb-2 rounded-lg bg-slate-50 p-3">
                      {m.detalle.map((d, i) => (
                        <div key={i} className="flex justify-between py-1 text-xs text-slate-600">
                          <span>{d.plan_nombre} — <span className="text-slate-400">{d.activo_nombre}</span></span>
                          <span className="font-medium">{COP(d.costo)}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
                <tr><th className="px-4 py-3">Mes</th><th className="px-4 py-3 text-right">PM Programados</th><th className="px-4 py-3 text-right">Costo Estimado</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.proyeccion_mensual.map(m => (
                  <tr key={m.mes} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{mesLabel(m.mes)}</td>
                    <td className="px-4 py-3 text-right">{m.detalle.length}</td>
                    <td className="px-4 py-3 text-right font-bold">{COP(m.total)}</td>
                  </tr>
                ))}
                <tr className="bg-slate-50 font-bold">
                  <td className="px-4 py-3">TOTAL</td>
                  <td className="px-4 py-3 text-right">{data.proyeccion_mensual.reduce((s, m) => s + m.detalle.length, 0)}</td>
                  <td className="px-4 py-3 text-right text-green-700">{COP(data.total_proyectado)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      )}

      {!data && <div className="py-12 text-center text-slate-400">Cargando proyeccion...</div>}
    </div>
    </PermisoGate>
  );
}
