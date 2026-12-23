'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

interface Plan {
  id: string; nombre: string; tipo: string; frecuencia_valor: number; frecuencia_unidad: string;
  frecuencia_horas: number | null; ultimo_horometro: number | null;
  proxima_ejecucion: string | null; ultima_ejecucion: string | null;
  costo_estimado: number | null; estado: string;
  actividades: any[] | null; procedimiento: string | null;
  activo?: { id: string; codigo: string; nombre: string; horometro: number; marca: string; modelo: string; cliente_id: string; cliente?: { id: string; nombre: string } };
}

type HorizonKey = '1sem' | '2sem' | '1mes' | 'trim' | 'sem' | '1anio' | 'todos';

const HORIZONS: { key: HorizonKey; label: string; days: number }[] = [
  { key: '1sem', label: '1 Semana', days: 7 },
  { key: '2sem', label: '2 Semanas', days: 14 },
  { key: '1mes', label: '1 Mes', days: 30 },
  { key: 'trim', label: 'Trimestre', days: 90 },
  { key: 'sem', label: 'Semestre', days: 180 },
  { key: '1anio', label: '1 Año', days: 365 },
  { key: 'todos', label: 'Todos', days: 99999 },
];

function getEstadoPM(plan: Plan, hoy?: Date): { label: string; color: string; priority: number; diasText: string } {
  if (!plan.proxima_ejecucion) return { label: 'Sin programar', color: 'bg-slate-100 text-slate-600', priority: 4, diasText: '-' };
  const now = hoy || new Date();
  const prox = new Date(plan.proxima_ejecucion);
  const diff = Math.floor((prox.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  if (diff < 0) return { label: 'Vencido', color: 'bg-red-100 text-red-700', priority: 0, diasText: `${Math.abs(diff)}d vencido` };
  if (diff <= 7) return { label: 'Parada Urgente', color: 'bg-red-100 text-red-700', priority: 1, diasText: `${diff}d` };
  if (diff <= 30) return { label: 'Programar', color: 'bg-amber-100 text-amber-700', priority: 2, diasText: `${diff}d` };
  return { label: 'OK', color: 'bg-green-100 text-green-700', priority: 3, diasText: `${diff}d` };
}

function getPromedioDiario(plan: Plan): number | null {
  if (!plan.frecuencia_horas || !plan.activo?.horometro) return null;
  return plan.activo.horometro > 0 ? Math.round((plan.activo.horometro / 365) * 10) / 10 : null;
}

export default function MatrizPMPage() {
  const [planes, setPlanes] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [horizon, setHorizon] = useState<HorizonKey>('todos');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ buscar: '', estado: '', cliente: '' });
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [hoy, setHoy] = useState<Date | null>(null);

  useEffect(() => {
    setHoy(new Date());
    api.get('/planes-pm').then(r => setPlanes(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const enriched = useMemo(() => planes.filter(p => p.estado === 'activo').map(p => ({
    ...p,
    estadoPM: getEstadoPM(p, hoy || undefined),
    promDiario: getPromedioDiario(p),
  })), [planes, hoy]);

  const horizonFiltered = useMemo(() => {
    const days = HORIZONS.find(h => h.key === horizon)?.days || 99999;
    const ahora = hoy || new Date(0);
    return enriched.filter(p => {
      if (!p.proxima_ejecucion) return horizon === 'todos';
      const diff = Math.floor((new Date(p.proxima_ejecucion).getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24));
      return diff <= days;
    });
  }, [enriched, horizon, hoy]);

  const filtered = useMemo(() => horizonFiltered.filter(p => {
    if (filters.buscar) {
      const q = filters.buscar.toLowerCase();
      if (!(p.activo?.nombre || '').toLowerCase().includes(q) && !(p.activo?.codigo || '').toLowerCase().includes(q) && !p.nombre.toLowerCase().includes(q)) return false;
    }
    if (filters.estado) {
      if (p.estadoPM.label !== filters.estado) return false;
    }
    if (filters.cliente && !(p.activo?.cliente?.nombre || '').toLowerCase().includes(filters.cliente.toLowerCase())) return false;
    return true;
  }).sort((a, b) => a.estadoPM.priority - b.estadoPM.priority), [horizonFiltered, filters]);

  const horizonCounts = useMemo(() => {
    const ahora = hoy || new Date(0);
    const counts: Record<HorizonKey, number> = { '1sem': 0, '2sem': 0, '1mes': 0, 'trim': 0, 'sem': 0, '1anio': 0, 'todos': enriched.length };
    enriched.forEach(p => {
      if (!p.proxima_ejecucion) return;
      const diff = Math.floor((new Date(p.proxima_ejecucion).getTime() - ahora.getTime()) / (1000 * 60 * 60 * 24));
      if (diff <= 7) counts['1sem']++;
      if (diff <= 14) counts['2sem']++;
      if (diff <= 30) counts['1mes']++;
      if (diff <= 90) counts['trim']++;
      if (diff <= 180) counts['sem']++;
      if (diff <= 365) counts['1anio']++;
    });
    return counts;
  }, [enriched, hoy]);

  const kpis = useMemo(() => {
    const totalEquipos = new Set(enriched.map(p => p.activo?.id)).size;
    const ok = enriched.filter(p => p.estadoPM.label === 'OK').length;
    const programar = enriched.filter(p => p.estadoPM.label === 'Programar').length;
    const urgente = enriched.filter(p => p.estadoPM.label === 'Parada Urgente' || p.estadoPM.label === 'Vencido').length;
    const promFlota = enriched.length > 0 ? (enriched.reduce((s, p) => s + (p.promDiario || 0), 0) / enriched.length).toFixed(1) : '0';
    return { totalEquipos, ok, programar, urgente, promFlota, totalPlanes: enriched.length };
  }, [enriched, hoy]);

  return (
    <PermisoGate permiso="planes-pm:ver">
    <div>
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Matriz Programación PM</h1>
        <button onClick={() => setShowFilters(!showFilters)} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50">{showFilters ? 'Ocultar filtros' : 'Filtros'}</button>
      </div>

      <div className="mb-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Equipos</p><p className="text-2xl font-bold text-slate-900">{kpis.totalEquipos}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Estado OK</p><p className="text-2xl font-bold text-green-700">{kpis.ok}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Programar</p><p className="text-2xl font-bold text-amber-600">{kpis.programar}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Parada Urgente</p><p className="text-2xl font-bold text-red-600">{kpis.urgente}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Prom/día Flota</p><p className="text-2xl font-bold text-blue-700">{kpis.promFlota}</p></div>
        <div className="rounded-xl bg-white border border-slate-200 p-4"><p className="text-xs text-slate-500 uppercase">Total Planes</p><p className="text-2xl font-bold text-slate-900">{kpis.totalPlanes}</p></div>
      </div>

      <div className="mb-4 flex flex-wrap gap-2">
        <span className="text-sm text-slate-500 py-1">Vencen en:</span>
        {HORIZONS.map(h => (
          <button key={h.key} onClick={() => setHorizon(h.key)} className={`rounded-full px-3 py-1 text-sm font-medium ${horizon === h.key ? 'bg-blue-600 text-white' : 'bg-white border border-slate-300 text-slate-600 hover:bg-slate-50'}`}>
            {h.label} <span className="ml-1 text-xs opacity-75">({horizonCounts[h.key]})</span>
          </button>
        ))}
      </div>

      {showFilters && (
        <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
          <input placeholder="Buscar equipo o plan..." value={filters.buscar} onChange={e => setFilters({ ...filters, buscar: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
          <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm">
            <option value="">Todos los estados</option>
            <option value="OK">OK</option>
            <option value="Programar">Programar</option>
            <option value="Parada Urgente">Parada Urgente</option>
            <option value="Vencido">Vencido</option>
          </select>
          <input placeholder="Cliente..." value={filters.cliente} onChange={e => setFilters({ ...filters, cliente: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm" />
        </div>
      )}

      <div className="mb-2 text-sm text-slate-500">{filtered.length} planes mostrados</div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-[1100px] w-full text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 border-b border-slate-200">
            <tr className="text-left text-slate-500 text-xs uppercase">
              <th className="px-4 py-3">Equipo</th><th className="px-4 py-3">Cliente</th>
              <th className="px-4 py-3">Próximo Mtto</th><th className="px-4 py-3 text-center">Estado</th>
              <th className="px-4 py-3 text-center">Tiempo</th><th className="px-4 py-3">Rutina</th>
              <th className="px-4 py-3 text-center">Prom/día</th><th className="px-4 py-3 text-right">Frecuencia</th>
              <th className="px-4 py-3 text-right">Costo Est.</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan={9} className="px-4 py-8 text-center text-slate-400">Cargando...</td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-8 text-center text-slate-400">Sin planes en este horizonte</td></tr>
            ) : filtered.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => setSelectedPlan(selectedPlan?.id === p.id ? null : p)}>
                <td className="px-4 py-2">
                  <div className="font-medium">{p.activo?.codigo || '-'}</div>
                  <div className="text-xs text-slate-500">{p.activo?.nombre}</div>
                </td>
                <td className="px-4 py-2 text-xs">{p.activo?.cliente?.nombre || '-'}</td>
                <td className="px-4 py-2">{p.proxima_ejecucion ? new Date(p.proxima_ejecucion).toLocaleDateString('es-CO') : '-'}</td>
                <td className="px-4 py-2 text-center">
                  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${p.estadoPM.color}`}>{p.estadoPM.label}</span>
                </td>
                <td className="px-4 py-2 text-center text-xs font-medium">{p.estadoPM.diasText}</td>
                <td className="px-4 py-2">
                  <div className="text-xs font-medium">{p.nombre}</div>
                </td>
                <td className="px-4 py-2 text-center">
                  {p.promDiario != null ? (
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${p.promDiario > 16 ? 'bg-red-100 text-red-700' : p.promDiario > 10 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>{p.promDiario}h</span>
                  ) : <span className="text-slate-400 text-xs">-</span>}
                </td>
                <td className="px-4 py-2 text-right text-xs">
                  {p.frecuencia_horas ? `${p.frecuencia_horas}h` : `${p.frecuencia_valor} ${p.frecuencia_unidad}`}
                </td>
                <td className="px-4 py-2 text-right font-medium">
                  {p.costo_estimado ? `$${Number(p.costo_estimado).toLocaleString('es-CO')}` : '-'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedPlan && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-slate-900">{selectedPlan.nombre}</h3>
            <button onClick={() => setSelectedPlan(null)} className="text-slate-400 hover:text-slate-600 text-sm">Cerrar</button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 text-sm">
            <div><span className="text-slate-500">Equipo:</span> <span className="font-medium">{selectedPlan.activo?.codigo} — {selectedPlan.activo?.nombre}</span></div>
            <div><span className="text-slate-500">Frecuencia:</span> <span className="font-medium">{selectedPlan.frecuencia_horas ? `${selectedPlan.frecuencia_horas}h` : `${selectedPlan.frecuencia_valor} ${selectedPlan.frecuencia_unidad}`}</span></div>
            <div><span className="text-slate-500">Última Ejecución:</span> <span className="font-medium">{selectedPlan.ultima_ejecucion ? new Date(selectedPlan.ultima_ejecucion).toLocaleDateString('es-CO') : '-'}</span></div>
            <div><span className="text-slate-500">Horómetro:</span> <span className="font-medium">{selectedPlan.activo?.horometro || 0}h</span></div>
          </div>
          {selectedPlan.actividades && selectedPlan.actividades.length > 0 && (
            <div>
              <h4 className="text-sm font-bold text-slate-700 mb-2">Actividades del Plan</h4>
              <div className="space-y-1">
                {selectedPlan.actividades.map((a: any, i: number) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="text-slate-400 shrink-0">•</span>
                    <span>{typeof a === 'string' ? a : a.descripcion || a.nombre || JSON.stringify(a)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {selectedPlan.procedimiento && (
            <div className="mt-2 text-sm text-slate-600 whitespace-pre-wrap">{selectedPlan.procedimiento}</div>
          )}
        </div>
      )}
    </div>
    </PermisoGate>
  );
}
