'use client';

import { useEffect, useState, useMemo, Fragment, useCallback } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { Search, Filter, ChevronDown, ChevronUp, Plus, AlertTriangle, CheckCircle, Clock, Activity } from 'lucide-react';
import { useTranslation } from '@/lib/i18n-context';

interface Actividad {
  n: number;
  codigo: string;
  nombre: string;
  sistema: string;
  min: number;
  perfil: string;
  insumo?: string;
  cant?: number;
  und?: string;
}

interface PM {
  id: string;
  nombre: string;
  tipo: string;
  frecuencia_valor: number;
  frecuencia_unidad: string;
  frecuencia_horas: number | null;
  ultimo_horometro: number | null;
  proxima_ejecucion: string | null;
  ultima_ejecucion: string | null;
  costo_estimado: number;
  actividades: Actividad[] | null;
  estado: string;
  procedimiento: string | null;
  activo_id: string;
  activo?: {
    id: string;
    nombre: string;
    codigo: string;
    modelo?: string;
    marca?: string;
    horometro?: number;
    cliente?: { id: string; nombre: string };
  };
}

interface ActivoData {
  id: string;
  codigo: string;
  nombre: string;
  marca: string | null;
  modelo: string | null;
  horometro: number;
  estado: string;
  cliente_id: string | null;
  cliente?: { id: string; nombre: string };
}

interface ClienteData {
  id: string;
  nombre: string;
}

type EstadoPM = 'ok' | 'programar' | 'urgente';

interface EquipoMatriz {
  activo: ActivoData;
  clienteNombre: string;
  planUrgente: PM;
  horasRestantes: number;
  diasRestantes: number;
  promedioDia: number;
  proximaFecha: string | null;
  estadoPM: EstadoPM;
  tiempoEstimado: number;
  totalPlanes: number;
  allPlanes: PM[];
}

const HORIZONTE_DIAS: Record<string, number> = {
  '1 semana': 7,
  '2 semanas': 14,
  '1 mes': 30,
  'Trimestre': 90,
  'Semestre': 180,
  '1 año': 365,
};

const estadoBadge: Record<EstadoPM, { label: string; cls: string }> = {
  urgente: { label: 'Parada Urgente', cls: 'bg-red-100 text-red-700 border-red-200' },
  programar: { label: 'Programar', cls: 'bg-amber-100 text-amber-700 border-amber-200' },
  ok: { label: 'OK', cls: 'bg-green-100 text-green-700 border-green-200' },
};

function estimarPromedioDia(horometro: number): number {
  if (horometro > 0) return Math.round((horometro / 365) * 10) / 10;
  return 0;
}

function fmtDate(iso: string | null): string {
  if (!iso) return '-';
  return new Date(iso).toLocaleDateString('es-CO');
}

export default function MatrizPMPage() {
  const [planes, setPlanes] = useState<PM[]>([]);
  const [activos, setActivos] = useState<ActivoData[]>([]);
  const [clientes, setClientes] = useState<ClienteData[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ search: '', cliente: '', estado: '' as '' | EstadoPM, horizonte: '' });
  const [activeHorizon, setActiveHorizon] = useState('');
  const [nowMs, setNowMs] = useState(0);

  const { t } = useTranslation();
  useEffect(() => {
    setNowMs(Date.now());
    Promise.all([
      api.get('/planes-pm').catch(() => ({ data: [] })),
      api.get('/activos').catch(() => ({ data: [] })),
      api.get('/clientes').catch(() => ({ data: [] })),
    ]).then(([pRes, aRes, cRes]) => {
      setPlanes(pRes.data);
      setActivos(aRes.data);
      setClientes(cRes.data);
    }).finally(() => setLoading(false));
  }, []);

  const equiposMatriz = useMemo(() => {
    if (!nowMs) return [];
    const activoMap = new Map<string, ActivoData>();
    activos.forEach(a => activoMap.set(a.id, a));

    const planesPorActivo = new Map<string, PM[]>();
    planes.filter(p => p.estado === 'activo').forEach(p => {
      const arr = planesPorActivo.get(p.activo_id) || [];
      arr.push(p);
      planesPorActivo.set(p.activo_id, arr);
    });

    const result: EquipoMatriz[] = [];

    planesPorActivo.forEach((pmList, activoId) => {
      const activo = activoMap.get(activoId);
      if (!activo) return;

      let bestPlan: PM | null = null;
      let bestHorasRestantes = Infinity;
      let bestDiasRestantes = Infinity;
      const promedioDia = estimarPromedioDia(activo.horometro);

      for (const pm of pmList) {
        let horasRest: number;
        if (pm.frecuencia_horas && pm.frecuencia_horas > 0) {
          const ultimoH = pm.ultimo_horometro ?? 0;
          const nextH = ultimoH + pm.frecuencia_horas;
          horasRest = nextH - activo.horometro;
        } else if (pm.proxima_ejecucion) {
          const proxDate = new Date(pm.proxima_ejecucion);
          const diffDays = (proxDate.getTime() - nowMs) / (1000 * 60 * 60 * 24);
          horasRest = diffDays * (promedioDia > 0 ? promedioDia : 8);
        } else {
          continue;
        }
        const diasRest = promedioDia > 0 ? horasRest / promedioDia : horasRest / 8;
        if (horasRest < bestHorasRestantes) {
          bestHorasRestantes = horasRest;
          bestDiasRestantes = diasRest;
          bestPlan = pm;
        }
      }

      if (!bestPlan) return;

      let estadoPM: EstadoPM;
      if (bestHorasRestantes <= 0) estadoPM = 'urgente';
      else if (bestHorasRestantes <= 250 || bestDiasRestantes <= 30) estadoPM = 'programar';
      else estadoPM = 'ok';

      const totalMin = (bestPlan.actividades || []).reduce((s, a) => s + (a.min || 0), 0);
      const tiempoEstimado = totalMin > 0 ? Math.round(totalMin / 60 * 10) / 10 : 0;

      let proximaFecha: string | null = null;
      if (promedioDia > 0 && bestDiasRestantes > 0) {
        proximaFecha = new Date(nowMs + bestDiasRestantes * 86400000).toISOString();
      } else if (bestPlan.proxima_ejecucion) {
        proximaFecha = bestPlan.proxima_ejecucion;
      }

      result.push({
        activo,
        clienteNombre: activo.cliente?.nombre || '-',
        planUrgente: bestPlan,
        horasRestantes: Math.round(bestHorasRestantes),
        diasRestantes: Math.round(bestDiasRestantes),
        promedioDia: Math.round(promedioDia * 10) / 10,
        proximaFecha,
        estadoPM,
        tiempoEstimado,
        totalPlanes: pmList.length,
        allPlanes: pmList,
      });
    });

    result.sort((a, b) => a.horasRestantes - b.horasRestantes);
    return result;
  }, [planes, activos, nowMs]);

  const filtered = useMemo(() => {
    let list = equiposMatriz;
    if (filters.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(e =>
        e.activo.codigo.toLowerCase().includes(q) ||
        e.activo.nombre.toLowerCase().includes(q) ||
        (e.activo.marca || '').toLowerCase().includes(q)
      );
    }
    if (filters.cliente) list = list.filter(e => e.activo.cliente_id === filters.cliente);
    if (filters.estado) list = list.filter(e => e.estadoPM === filters.estado);
    const horizonKey = filters.horizonte || activeHorizon;
    if (horizonKey && HORIZONTE_DIAS[horizonKey]) {
      list = list.filter(e => e.diasRestantes <= HORIZONTE_DIAS[horizonKey]);
    }
    return list;
  }, [equiposMatriz, filters, activeHorizon]);

  const kpis = useMemo(() => {
    const eq = equiposMatriz;
    const ok = eq.filter(e => e.estadoPM === 'ok').length;
    const programar = eq.filter(e => e.estadoPM === 'programar').length;
    const urgente = eq.filter(e => e.estadoPM === 'urgente').length;
    const conProm = eq.filter(e => e.promedioDia > 0);
    const promFlota = conProm.length > 0 ? conProm.reduce((s, e) => s + e.promedioDia, 0) / conProm.length : 0;
    const horasHombre = eq.reduce((s, e) => s + e.tiempoEstimado, 0);
    return { totalEquipos: eq.length, ok, programar, urgente, promFlota, horasHombre };
  }, [equiposMatriz]);

  const horizonCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.entries(HORIZONTE_DIAS).forEach(([label, dias]) => {
      counts[label] = equiposMatriz.filter(e => e.diasRestantes <= dias).length;
    });
    return counts;
  }, [equiposMatriz]);

  const activeFilterCount = [filters.search, filters.cliente, filters.estado, filters.horizonte].filter(Boolean).length + (activeHorizon ? 1 : 0);

  const clearAll = useCallback(() => {
    setFilters({ search: '', cliente: '', estado: '', horizonte: '' });
    setActiveHorizon('');
  }, []);

  const handleCrearOT = useCallback(async (equipo: EquipoMatriz) => {
    try {
      const payload = {
        activo_id: equipo.activo.id,
        cliente_id: equipo.activo.cliente_id || undefined,
        tipo: 'preventivo',
        prioridad: equipo.estadoPM === 'urgente' ? 'urgente' : equipo.estadoPM === 'programar' ? 'alta' : 'media',
        descripcion: `Mantenimiento Preventivo — ${equipo.planUrgente.nombre}\n${(equipo.planUrgente.actividades || []).length} actividades · Cada ${equipo.planUrgente.frecuencia_horas || equipo.planUrgente.frecuencia_valor}${equipo.planUrgente.frecuencia_horas ? 'h' : ' ' + equipo.planUrgente.frecuencia_unidad}`,
        horometro_apertura: equipo.activo.horometro,
        fecha_programada: equipo.proximaFecha ? equipo.proximaFecha.slice(0, 10) : new Date().toISOString().slice(0, 10),
      };
      await api.post('/ordenes-trabajo', payload);
      alert(`OT creada para ${equipo.activo.codigo} — ${equipo.activo.nombre}`);
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error al crear OT');
    }
  }, []);

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <PermisoGate permiso="planes-pm:ver">
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Matriz Programación PM</h1>
          <p className="text-sm text-slate-500">Proyección de mantenimiento preventivo por equipo</p>
        </div>
        <button onClick={() => setShowFilters(!showFilters)}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
          <Filter size={14} />
          Filtros
          {activeFilterCount > 0 && <span className="ml-1 rounded-full bg-blue-500 px-1.5 py-0.5 text-[10px] text-white">{activeFilterCount}</span>}
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {[
          { label: 'Equipos', value: kpis.totalEquipos, color: 'text-blue-700', icon: <Activity size={16} className="text-blue-500" /> },
          { label: 'Estado OK', value: kpis.ok, color: 'text-green-700', icon: <CheckCircle size={16} className="text-green-500" /> },
          { label: 'Programar', value: kpis.programar, color: 'text-amber-700', icon: <Clock size={16} className="text-amber-500" /> },
          { label: 'Parada Urgente', value: kpis.urgente, color: 'text-red-700', icon: <AlertTriangle size={16} className="text-red-500" /> },
          { label: 'Prom/Día Flota', value: `${kpis.promFlota.toFixed(1)}h`, color: 'text-indigo-700', icon: <Activity size={16} className="text-indigo-500" /> },
          { label: 'Horas-Hombre', value: `${kpis.horasHombre.toFixed(1)}h`, color: 'text-purple-700', icon: <Clock size={16} className="text-purple-500" /> },
        ].map(k => (
          <div key={k.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-2">{k.icon}<span className="text-xs font-medium uppercase text-slate-500">{k.label}</span></div>
            <div className={`mt-1 text-2xl font-bold ${k.color}`}>{k.value}</div>
          </div>
        ))}
      </div>

      {/* Horizon tabs */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 uppercase">Vencen en:</span>
        {Object.entries(HORIZONTE_DIAS).map(([label]) => {
          const count = horizonCounts[label] || 0;
          const isActive = activeHorizon === label;
          return (
            <button key={label}
              onClick={() => { setActiveHorizon(isActive ? '' : label); setFilters(f => ({ ...f, horizonte: '' })); }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${isActive ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              {label} <span className="ml-1 font-bold">{count}</span>
            </button>
          );
        })}
        {activeHorizon && <button onClick={() => setActiveHorizon('')} className="text-xs text-red-500 hover:underline">{t('common.clear', t('common.clear', 'Limpiar'))}</button>}
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">Filtros avanzados</span>
            {activeFilterCount > 0 && <button onClick={clearAll} className="text-xs text-blue-600 hover:underline">Limpiar todo</button>}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Buscar equipo</label>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })}
                  placeholder="Código, nombre, marca..." className="w-full rounded-lg border border-slate-300 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Cliente</label>
              <select value={filters.cliente} onChange={e => setFilters({ ...filters, cliente: e.target.value })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Todos los clientes</option>
                {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', t('common.status', 'Estado'))}</label>
              <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value as '' | EstadoPM })}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Todos los estados</option>
                <option value="ok">OK</option>
                <option value="programar">Programar</option>
                <option value="urgente">Parada Urgente</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Horizonte</label>
              <select value={filters.horizonte} onChange={e => { setFilters({ ...filters, horizonte: e.target.value }); setActiveHorizon(''); }}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="">Todo el horizonte</option>
                {Object.keys(HORIZONTE_DIAS).map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Main table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b px-4 py-3 sm:px-6">
          <h2 className="text-sm font-semibold text-slate-900">Equipos con PM ({filtered.length})</h2>
        </div>

        {filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            {equiposMatriz.length === 0 ? 'No hay planes de mantenimiento asignados a equipos.' : 'No se encontraron equipos con los filtros aplicados.'}
          </div>
        ) : (
          <div className="overflow-auto max-h-[70vh]">
            <table className="w-full text-sm min-w-[900px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 sm:px-6">Equipo</th>
                  <th className="px-4 py-3">Cliente</th>
                  <th className="px-4 py-3">Próximo Mtto</th>
                  <th className="px-4 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-4 py-3 text-right">Prom/Día</th>
                  <th className="px-4 py-3">Próxima Rutina</th>
                  <th className="px-4 py-3 text-right">Tiempo Est.</th>
                  <th className="px-4 py-3 text-center">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map(equipo => {
                  const est = estadoBadge[equipo.estadoPM];
                  const isExp = expanded === equipo.activo.id;
                  const numActs = (equipo.planUrgente.actividades || []).length;
                  const freqLabel = equipo.planUrgente.frecuencia_horas
                    ? `cada ${equipo.planUrgente.frecuencia_horas}h`
                    : `cada ${equipo.planUrgente.frecuencia_valor} ${equipo.planUrgente.frecuencia_unidad}`;

                  return (
                    <Fragment key={equipo.activo.id}>
                      <tr className="cursor-pointer hover:bg-slate-50 transition-colors"
                          onClick={() => setExpanded(isExp ? null : equipo.activo.id)}>
                        <td className="px-4 py-3 sm:px-6">
                          <div className="font-semibold text-slate-800">{equipo.activo.codigo}</div>
                          <div className="text-xs text-slate-500 truncate max-w-[180px]">{equipo.activo.nombre}</div>
                          {(equipo.activo.marca || equipo.activo.modelo) && (
                            <div className="text-[10px] text-slate-400">{[equipo.activo.marca, equipo.activo.modelo].filter(Boolean).join(' · ')}</div>
                          )}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-600">{equipo.clienteNombre}</td>
                        <td className="px-4 py-3">
                          {equipo.horasRestantes <= 0 ? (
                            <span className="text-xs font-bold text-red-600">Vencido {Math.abs(equipo.diasRestantes)}d</span>
                          ) : (
                            <div>
                              <div className="text-xs font-medium text-slate-700">{fmtDate(equipo.proximaFecha)}</div>
                              <div className="text-[10px] text-slate-400">{equipo.horasRestantes}h · {equipo.diasRestantes}d</div>
                            </div>
                          )}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${est.cls}`}>
                            {equipo.estadoPM === 'urgente' && <AlertTriangle size={12} />}
                            {equipo.estadoPM === 'programar' && <Clock size={12} />}
                            {equipo.estadoPM === 'ok' && <CheckCircle size={12} />}
                            {est.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                            equipo.promedioDia >= 16 ? 'bg-red-100 text-red-700' :
                            equipo.promedioDia >= 10 ? 'bg-amber-100 text-amber-700' :
                            equipo.promedioDia > 0 ? 'bg-green-100 text-green-700' :
                            'bg-slate-100 text-slate-500'
                          }`}>
                            {equipo.promedioDia > 0 ? `${equipo.promedioDia}h` : 'N/D'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs font-medium text-slate-700 truncate max-w-[200px]">{equipo.planUrgente.nombre}</div>
                          <div className="text-[10px] text-slate-400">{numActs} act. · {freqLabel}</div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-xs font-medium text-slate-700">{equipo.tiempoEstimado > 0 ? `${equipo.tiempoEstimado}h` : '-'}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <PermisoGate permiso="ordenes-trabajo:crear">
                              <button onClick={(e) => { e.stopPropagation(); handleCrearOT(equipo); }}
                                className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700 transition-colors">
                                <Plus size={12} /> OT
                              </button>
                            </PermisoGate>
                            {isExp ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                          </div>
                        </td>
                      </tr>

                      {isExp && (
                        <tr>
                          <td colSpan={8} className="bg-slate-50 px-4 py-4 sm:px-6">
                            <div className="mb-3 grid gap-4 sm:grid-cols-3">
                              <div>
                                <span className="text-[10px] font-medium uppercase text-slate-500">Horómetro actual</span>
                                <p className="text-sm font-bold text-slate-800">{equipo.activo.horometro.toLocaleString('es-CO')} h</p>
                              </div>
                              <div>
                                <span className="text-[10px] font-medium uppercase text-slate-500">Horas restantes</span>
                                <p className={`text-sm font-bold ${equipo.horasRestantes <= 0 ? 'text-red-600' : equipo.horasRestantes <= 250 ? 'text-amber-600' : 'text-green-600'}`}>
                                  {equipo.horasRestantes}h
                                </p>
                              </div>
                              <div>
                                <span className="text-[10px] font-medium uppercase text-slate-500">Planes PM asignados</span>
                                <p className="text-sm font-bold text-slate-800">{equipo.totalPlanes}</p>
                              </div>
                            </div>
                            {equipo.allPlanes.map(pm => {
                              const isMostUrgent = pm.id === equipo.planUrgente.id;
                              const acts = pm.actividades || [];
                              const totalMin = acts.reduce((s, a) => s + (a.min || 0), 0);
                              return (
                                <div key={pm.id} className={`mb-3 rounded-lg border ${isMostUrgent ? 'border-blue-200 bg-blue-50/50' : 'border-slate-200 bg-white'} p-3`}>
                                  <div className="flex flex-wrap items-center justify-between mb-2 gap-2">
                                    <div>
                                      <span className="text-xs font-semibold text-slate-800">{pm.nombre}</span>
                                      {isMostUrgent && <span className="ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-medium text-blue-700">Más urgente</span>}
                                    </div>
                                    <div className="text-right text-[10px] text-slate-500">
                                      <div>Última: {fmtDate(pm.ultima_ejecucion)}</div>
                                      <div>Frecuencia: {pm.frecuencia_horas ? `${pm.frecuencia_horas}h` : `${pm.frecuencia_valor} ${pm.frecuencia_unidad}`}</div>
                                    </div>
                                  </div>
                                  {acts.length > 0 && (
                                    <div className="overflow-x-auto">
                                      <table className="w-full text-[11px]">
                                        <thead className="bg-slate-100 text-left uppercase text-slate-500">
                                          <tr>
                                            <th className="px-2 py-1 w-8">#</th>
                                            <th className="px-2 py-1">{t('common.code', t('common.code', 'Código'))}</th>
                                            <th className="px-2 py-1">Actividad</th>
                                            <th className="px-2 py-1">Sistema</th>
                                            <th className="px-2 py-1 text-right">Min</th>
                                            <th className="px-2 py-1">Perfil</th>
                                          </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                          {acts.map((a, i) => (
                                            <tr key={i} className="hover:bg-white">
                                              <td className="px-2 py-1 text-slate-400">{a.n || i + 1}</td>
                                              <td className="px-2 py-1 font-mono text-blue-600">{a.codigo}</td>
                                              <td className="px-2 py-1">{a.nombre}</td>
                                              <td className="px-2 py-1 text-slate-500">{a.sistema}</td>
                                              <td className="px-2 py-1 text-right font-medium">{a.min}</td>
                                              <td className="px-2 py-1"><span className="rounded bg-slate-200 px-1 py-0.5 text-[10px] font-medium">{a.perfil}</span></td>
                                            </tr>
                                          ))}
                                        </tbody>
                                        <tfoot className="bg-slate-100 font-medium">
                                          <tr>
                                            <td className="px-2 py-1" colSpan={4}>{t('common.total', t('common.total', 'Total'))}</td>
                                            <td className="px-2 py-1 text-right">{totalMin} min</td>
                                            <td className="px-2 py-1"></td>
                                          </tr>
                                        </tfoot>
                                      </table>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
    </PermisoGate>
  );
}
