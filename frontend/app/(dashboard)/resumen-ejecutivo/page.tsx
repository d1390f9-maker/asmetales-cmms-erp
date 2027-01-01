'use client';

import { useEffect, useState } from 'react';
import { DollarSign, Activity, Wrench, Server, Package, AlertTriangle, TrendingUp, Clock, CheckCircle, Download } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';

const pct = (n: number) => `${n}%`;

function Card({ icon: Icon, color, label, value, sub }: { icon: any; color: string; label: string; value: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3 mb-2">
        <div className={`rounded-lg p-2 ${color}`}><Icon size={20} /></div>
        <span className="text-sm font-medium text-slate-500">{label}</span>
      </div>
      <p className="text-xl font-bold text-slate-900">{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
    </div>
  );
}

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 w-full rounded-full bg-slate-100">
      <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.min(value, 100)}%` }} />
    </div>
  );
}

export default function ResumenEjecutivoPage() {
  const { fmt: COP } = useCurrency();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/dashboard/resumen-ejecutivo').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  if (!data) return <p className="text-slate-400 p-8">No se pudo cargar el resumen ejecutivo</p>;

  const { financiero, operaciones, mantenimiento, activos, inventario } = data;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Resumen Ejecutivo</h1>
          <p className="text-sm text-slate-500">Vista consolidada de indicadores clave — nivel gerencial</p>
        </div>
        <button onClick={() => { const a = document.createElement('a'); a.href = `${api.defaults.baseURL}/dashboard/resumen-ejecutivo/excel`; a.setAttribute('download', ''); document.body.appendChild(a); fetch(a.href, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }).then(r => r.blob()).then(b => { a.href = URL.createObjectURL(b); a.download = 'resumen-ejecutivo.xlsx'; a.click(); }); }} className="flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white hover:bg-green-700">
          <Download size={14} /> Excel
        </button>
      </div>

      <div className="mb-6 rounded-xl border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50 p-6 shadow-sm">
        <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-green-800">Financiero</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card icon={DollarSign} color="bg-green-100 text-green-600" label="Facturado" value={COP(financiero.ingresos_facturados)} sub={`${financiero.facturas_vencidas} facturas vencidas`} />
          <Card icon={CheckCircle} color="bg-emerald-100 text-emerald-600" label="Recaudado" value={COP(financiero.cobrado)} sub={`${pct(financiero.pct_recaudo)} de recaudo`} />
          <Card icon={Clock} color="bg-amber-100 text-amber-600" label="Cartera Pendiente" value={COP(financiero.por_cobrar)} />
          <Card icon={AlertTriangle} color="bg-red-100 text-red-600" label="Cartera Vencida" value={COP(financiero.cartera_vencida)} />
        </div>
        <div className="mt-4 flex items-center gap-3 text-sm text-green-700">
          <span>Recaudo:</span>
          <div className="flex-1"><ProgressBar value={financiero.pct_recaudo} color="bg-green-500" /></div>
          <span className="font-bold">{pct(financiero.pct_recaudo)}</span>
        </div>
      </div>

      <div className="mb-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border-2 border-blue-200 bg-gradient-to-r from-blue-50 to-sky-50 p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-blue-800">Operaciones (OS)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card icon={Activity} color="bg-blue-100 text-blue-600" label="Órdenes de Servicio" value={String(operaciones.os_total)} sub={`${operaciones.os_activas} activas · ${operaciones.os_completadas} completadas`} />
            <Card icon={DollarSign} color="bg-sky-100 text-sky-600" label="Ingreso Servicios" value={COP(operaciones.ingreso_servicios)} sub={`${operaciones.horas_totales.toLocaleString('es-CO')} horas registradas`} />
          </div>
          {operaciones.viaticos_total > 0 && (
            <p className="mt-3 text-xs text-blue-600">Viáticos acumulados: {COP(operaciones.viaticos_total)}</p>
          )}
        </div>

        <div className="rounded-xl border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-violet-50 p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-purple-800">Mantenimiento (OT)</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card icon={Wrench} color="bg-purple-100 text-purple-600" label="Órdenes de Trabajo" value={String(mantenimiento.ot_total)} sub={`${mantenimiento.ot_abiertas} abiertas`} />
            <Card icon={TrendingUp} color="bg-violet-100 text-violet-600" label="Ratio Prev/Corr" value={`${mantenimiento.ratio_prev_corr}:1`} sub={`${mantenimiento.preventivas} prev · ${mantenimiento.correctivas} corr`} />
          </div>
          {mantenimiento.mttr_horas > 0 && (
            <p className="mt-3 text-xs text-purple-600">MTTR promedio: {mantenimiento.mttr_horas}h</p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Activos</h3>
          <div className="flex items-center gap-4">
            <Server size={32} className="text-cyan-500" />
            <div>
              <p className="text-2xl font-bold text-slate-900">{activos.total}</p>
              <p className="text-xs text-slate-500">{activos.operativos} operativos</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-2xl font-bold text-cyan-600">{pct(activos.disponibilidad)}</p>
              <p className="text-xs text-slate-500">Disponibilidad</p>
            </div>
          </div>
          <div className="mt-3"><ProgressBar value={activos.disponibilidad} color="bg-cyan-500" /></div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Inventario</h3>
          <div className="flex items-center gap-4">
            <Package size={32} className="text-orange-500" />
            <div>
              <p className="text-2xl font-bold text-slate-900">{inventario.total_items}</p>
              <p className="text-xs text-slate-500">productos</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-lg font-bold text-orange-600">{COP(inventario.valor)}</p>
              <p className="text-xs text-slate-500">Valor total</p>
            </div>
          </div>
          {inventario.bajo_minimo > 0 && (
            <p className="mt-3 flex items-center gap-1 text-xs text-red-600">
              <AlertTriangle size={12} /> {inventario.bajo_minimo} items bajo stock mínimo
            </p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Indicadores Clave</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Recaudo</span>
              <span className={`font-bold ${financiero.pct_recaudo >= 80 ? 'text-green-600' : financiero.pct_recaudo >= 50 ? 'text-amber-600' : 'text-red-600'}`}>{pct(financiero.pct_recaudo)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Disponibilidad Activos</span>
              <span className={`font-bold ${activos.disponibilidad >= 90 ? 'text-green-600' : 'text-amber-600'}`}>{pct(activos.disponibilidad)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Ratio Prev/Corr</span>
              <span className={`font-bold ${mantenimiento.ratio_prev_corr >= 2 ? 'text-green-600' : mantenimiento.ratio_prev_corr >= 1 ? 'text-amber-600' : 'text-red-600'}`}>{mantenimiento.ratio_prev_corr}:1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">MTTR</span>
              <span className="font-bold text-slate-700">{mantenimiento.mttr_horas}h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
