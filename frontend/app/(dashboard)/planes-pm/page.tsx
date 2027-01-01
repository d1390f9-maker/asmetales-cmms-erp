'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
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
  frecuencia_horas: number;
  proxima_ejecucion: string;
  costo_estimado: number;
  procedimiento: string;
  actividades: Actividad[];
  estado: string;
  activo?: { id: string; nombre: string; codigo: string; modelo: string };
}


const frecColor: Record<string, string> = {
  'Diaria': 'bg-green-100 text-green-700 border-green-200',
  'Semanal': 'bg-blue-100 text-blue-700 border-blue-200',
  'PM1': 'bg-cyan-100 text-cyan-700 border-cyan-200',
  'PM2': 'bg-amber-100 text-amber-700 border-amber-200',
  'PM3': 'bg-orange-100 text-orange-700 border-orange-200',
  'PM4': 'bg-red-100 text-red-700 border-red-200',
  'PM5': 'bg-purple-100 text-purple-700 border-purple-200',
};

function getFrecLabel(pm: PM): string {
  if (pm.nombre.includes('Diaria')) return 'Diaria';
  if (pm.nombre.includes('Semanal')) return 'Semanal';
  const m = pm.nombre.match(/PM(\d)/);
  return m ? `PM${m[1]}` : pm.tipo;
}

const perfilDesc: Record<string, string> = {
  'OP': 'Operador certificado',
  'T1': 'Técnico lubricador',
  'T2': 'Mecánico diésel/maquinaria',
  'T3': 'Técnico hidráulico',
  'T4': 'Electromecánico/electrónico',
  'T5': 'Especialista fábrica',
};

export default function PlanesPMPage() {
  const { t } = useTranslation();
  const { fmt: COP } = useCurrency();
  const [planes, setPlanes] = useState<PM[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ activo: '', frecuencia: 'todas', estado: 'todos' });

  const loadPlanes = () => {
    api.get('/planes-pm').then(r => setPlanes(r.data)).catch(() => {}).finally(() => setLoading(false));
  };
  useEffect(() => { loadPlanes(); }, []);

  const activos = useMemo(() =>
    [...new Set(planes.map(p => p.activo?.nombre).filter(Boolean))].sort() as string[], [planes]);

  const activeFilterCount = useMemo(() =>
    Object.entries(filters).filter(([k, v]) => k === 'frecuencia' ? v !== 'todas' : k === 'estado' ? v !== 'todos' : v !== '').length, [filters]);

  const filtered = useMemo(() => planes.filter(p => {
    if (filters.activo && p.activo?.nombre !== filters.activo) return false;
    if (filters.frecuencia !== 'todas') {
      const lbl = getFrecLabel(p);
      if (lbl !== filters.frecuencia) return false;
    }
    if (filters.estado !== 'todos' && p.estado !== filters.estado) return false;
    return true;
  }), [planes, filters]);

  const totals = useMemo(() => {
    const totalCosto = filtered.reduce((s, p) => s + Number(p.costo_estimado || 0), 0);
    const totalActs = filtered.reduce((s, p) => s + (p.actividades?.length || 0), 0);
    return { totalCosto, totalActs, totalPlanes: filtered.length };
  }, [filtered]);

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <PermisoGate permiso="planes-pm:ver">
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('pm_plans.title', 'Planes de Mantenimiento')}</h1>
          <p className="text-sm text-slate-500">{t('pm_plans.subtitle', 'Gestión de planes de mantenimiento preventivo')}</p>
        </div>
        <button onClick={() => setShowFilters(!showFilters)} className="relative rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
          {t('common.filter', 'Filtros')}
          {activeFilterCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{activeFilterCount}</span>}
        </button>
      </div>

      <div className="mb-4 grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">{t('pm_plans.active_plans', 'Planes Activos')}</div>
          <div className="mt-1 text-2xl font-bold text-blue-700">{totals.totalPlanes}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">{t('pm_plans.total_activities', 'Actividades Totales')}</div>
          <div className="mt-1 text-2xl font-bold text-slate-800">{totals.totalActs}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">{t('pm_plans.cost_per_cycle', 'Costo x Ciclo')}</div>
          <div className="mt-1 text-xl font-bold text-green-700">{COP(totals.totalCosto)}</div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="text-xs font-medium uppercase text-slate-500">{t('pm_plans.frequencies', 'Frecuencias')}</div>
          <div className="mt-1 flex flex-wrap gap-1">
            {['Diaria', 'Semanal', 'PM1', 'PM2', 'PM3', 'PM4', 'PM5'].map(f => {
              const count = filtered.filter(p => getFrecLabel(p) === f).length;
              return count > 0 ? <span key={f} className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${frecColor[f]}`}>{f}: {count}</span> : null;
            })}
          </div>
        </div>
      </div>

      {showFilters && (
        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">{t('common.filter', 'Filtros')}</span>
            {activeFilterCount > 0 && <button onClick={() => setFilters({ activo: '', frecuencia: 'todas', estado: 'todos' })} className="text-xs text-blue-600 hover:underline">{t('common.clear', 'Limpiar')}</button>}
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <select value={filters.activo} onChange={e => setFilters({ ...filters, activo: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="">{t('pm_plans.all_assets', 'Todos los activos')}</option>
              {activos.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select value={filters.frecuencia} onChange={e => setFilters({ ...filters, frecuencia: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="todas">{t('pm_plans.all_frequencies', 'Todas las frecuencias')}</option>
              {['Diaria', 'Semanal', 'PM1', 'PM2', 'PM3', 'PM4', 'PM5'].map(f => <option key={f} value={f}>{f}</option>)}
            </select>
            <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="todos">{t('pm_plans.all_statuses', 'Todos los estados')}</option>
              <option value="activo">{t('common.active', 'Activo')}</option>
              <option value="inactivo">{t('common.inactive', 'Inactivo')}</option>
            </select>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filtered.map(pm => {
          const frecLabel = getFrecLabel(pm);
          const colorClass = frecColor[frecLabel] || 'bg-slate-100 text-slate-700 border-slate-200';
          const isExpanded = expanded === pm.id;
          const totalMin = (pm.actividades || []).reduce((s: number, a: Actividad) => s + a.min, 0);

          return (
            <div key={pm.id} className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div
                className="flex cursor-pointer items-center gap-4 px-5 py-4 hover:bg-slate-50"
                onClick={() => setExpanded(isExpanded ? null : pm.id)}
              >
                <span className={`shrink-0 rounded-full border px-3 py-1 text-xs font-bold ${colorClass}`}>
                  {frecLabel}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-slate-800 truncate">{pm.nombre}</div>
                  <div className="text-xs text-slate-500">
                    {pm.activo?.nombre || '-'} · {t('pm_plans.every', 'Cada')} {pm.frecuencia_horas || pm.frecuencia_valor}
                    {pm.frecuencia_horas ? 'h' : ` ${pm.frecuencia_unidad}`} · {(pm.actividades || []).length} {t('pm_plans.activities', 'actividades')} · {totalMin} min
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-sm font-bold text-green-700">{COP(Number(pm.costo_estimado || 0))}</div>
                  <div className="text-xs text-slate-400">
                    {pm.proxima_ejecucion ? new Date(pm.proxima_ejecucion).toLocaleDateString('es-CO') : '-'}
                  </div>
                </div>
                <div className={`rounded-full px-2 py-0.5 text-xs font-medium ${pm.estado === 'activo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {pm.estado}
                </div>
                <svg className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>

              {isExpanded && (
                <div className="border-t border-slate-200 bg-slate-50 px-5 py-4">
                  {pm.procedimiento && (
                    <p className="mb-3 text-sm text-slate-600 italic">{pm.procedimiento}</p>
                  )}
                  {(pm.actividades || []).length > 0 && (
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs">
                        <thead className="sticky top-0 z-10 bg-slate-100 text-left uppercase text-slate-500">
                          <tr>
                            <th className="px-3 py-2 w-10">#</th>
                            <th className="px-3 py-2">{t('common.code', 'Código')}</th>
                            <th className="px-3 py-2">{t('pm_plans.activity', 'Actividad')}</th>
                            <th className="px-3 py-2">{t('pm_plans.system', 'Sistema')}</th>
                            <th className="px-3 py-2 text-right">Min</th>
                            <th className="px-3 py-2">{t('pm_plans.profile', 'Perfil')}</th>
                            <th className="px-3 py-2">{t('pm_plans.supply', 'Insumo')}</th>
                            <th className="px-3 py-2 text-right">{t('pm_plans.qty', 'Cant.')}</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {pm.actividades.map((a: Actividad) => (
                            <tr key={a.n} className="hover:bg-white">
                              <td className="px-3 py-2 text-slate-400">{a.n}</td>
                              <td className="px-3 py-2 font-mono font-medium text-blue-600">{a.codigo}</td>
                              <td className="px-3 py-2 font-medium">{a.nombre}</td>
                              <td className="px-3 py-2 text-slate-500">{a.sistema}</td>
                              <td className="px-3 py-2 text-right font-medium">{a.min}</td>
                              <td className="px-3 py-2">
                                <span title={perfilDesc[a.perfil] || a.perfil} className="cursor-help rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-medium">
                                  {a.perfil}
                                </span>
                              </td>
                              <td className="px-3 py-2 text-slate-500">{a.insumo || '-'}</td>
                              <td className="px-3 py-2 text-right">{a.cant ? `${a.cant} ${a.und || ''}` : '-'}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-slate-100 font-medium">
                          <tr>
                            <td className="px-3 py-2" colSpan={4}>{t('common.total', 'Total')}</td>
                            <td className="px-3 py-2 text-right">{totalMin}</td>
                            <td className="px-3 py-2" colSpan={3}></td>
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  )}
                  <div className="mt-3 flex items-center gap-4">
                    <button onClick={async () => {
                      if (!confirm(t('pm_plans.confirm_execute', `¿Ejecutar "${pm.nombre}" y generar OT preventiva?`))) return;
                      try {
                        const res = await api.post(`/planes-pm/${pm.id}/ejecutar`);
                        alert(`${t('pm_plans.wo_created', 'OT')} ${res.data.consecutivo} ${t('pm_plans.created', 'creada')}. ${t('pm_plans.next_execution', 'Próxima ejecución')}: ${new Date(res.data.proxima_ejecucion).toLocaleDateString('es-CO')}`);
                        loadPlanes();
                      } catch (err: any) { alert(err?.response?.data?.message || t('common.error', 'Error')); }
                    }} className="rounded bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">
                      {t('pm_plans.execute_to_wo', 'Ejecutar → OT')}
                    </button>
                    <span className="text-xs text-slate-500">{t('pm_plans.profiles_legend', 'Perfiles')}: <strong className="text-slate-700">OP</strong>={t('pm_plans.profile_op', 'Operador')}, <strong className="text-slate-700">T1</strong>={t('pm_plans.profile_t1', 'Lubricador')}, <strong className="text-slate-700">T2</strong>={t('pm_plans.profile_t2', 'Mecánico')}, <strong className="text-slate-700">T3</strong>={t('pm_plans.profile_t3', 'Hidráulico')}, <strong className="text-slate-700">T4</strong>={t('pm_plans.profile_t4', 'Electromecánico')}, <strong className="text-slate-700">T5</strong>={t('pm_plans.profile_t5', 'Especialista fábrica')}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-slate-400 shadow-sm">
            {planes.length === 0 ? t('pm_plans.no_plans', 'No hay planes de mantenimiento.') : t('pm_plans.no_plans_filtered', 'No se encontraron planes con los filtros aplicados.')}
          </div>
        )}
      </div>
    </div>
    </PermisoGate>
  );
}
