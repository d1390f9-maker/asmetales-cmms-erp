'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { Wrench, Plus, X, Eye, Clock, AlertTriangle, CheckCircle, Filter, ChevronDown, ChevronUp, FileDown, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { exportOTPdf } from '@/lib/pdf-ot';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useTranslation } from '@/lib/i18n-context';

interface OT {
  id: string;
  consecutivo: string;
  activo_id: string;
  activo?: { id: string; nombre: string; codigo?: string };
  cliente?: { id: string; nombre: string };
  tipo: string;
  prioridad: string;
  estado: string;
  descripcion: string;
  diagnostico: string | null;
  trabajos_realizados: string | null;
  solicitante: string | null;
  tecnico_responsable: string | null;
  fecha_programada: string | null;
  fecha_inicio: string | null;
  fecha_fin: string | null;
  horas_trabajo: number;
  costo_mano_obra: number;
  costo_repuestos: number;
  costo_externo: number;
  horometro_apertura: number | null;
  observaciones: string | null;
}

interface Activo { id: string; nombre: string; codigo: string }
interface Cliente { id: string; nombre: string }
interface Repuesto { id?: string; descripcion: string; cantidad: number; costo_unitario: number }

const estadoColor: Record<string, string> = {
  abierta: 'bg-blue-100 text-blue-700',
  en_proceso: 'bg-yellow-100 text-yellow-700',
  cerrada: 'bg-green-100 text-green-700',
  cancelada: 'bg-red-100 text-red-700',
};
const prioridadColor: Record<string, string> = {
  baja: 'bg-slate-100 text-slate-600',
  media: 'bg-blue-100 text-blue-600',
  alta: 'bg-orange-100 text-orange-700',
  urgente: 'bg-red-100 text-red-700',
};

function fdate(d: string | null) {
  if (!d) return '-';
  return new Date(d).toLocaleDateString('es-CO');
}

export default function OrdenesTrabajoPage() {
  const { t } = useTranslation();
  const { fmt: formatCOP } = useCurrency();
  const [ots, setOts] = useState<OT[]>([]);
  const [activos, setActivos] = useState<Activo[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    consecutivo: '', activo: '', tipo: 'todos', prioridad: 'todas', estado: 'todos', tecnico: '', programada: '',
  });
  const [showCreate, setShowCreate] = useState(false);
  const [showDetalle, setShowDetalle] = useState<OT | null>(null);
  const [repuestos, setRepuestos] = useState<Repuesto[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [stats, setStats] = useState<{ costos?: { mano_obra: number; repuestos: number; externo: number; horas_total: number }; costo_mensual?: { mes: string; total: number; cantidad: number }[]; top_equipos?: { equipo: string; cantidad: number; costo_total: number }[] } | null>(null);

  const [form, setForm] = useState({
    activo_id: '', cliente_id: '', tipo: 'correctivo', prioridad: 'media',
    descripcion: '', solicitante: '', tecnico_responsable: '', fecha_programada: '',
    horometro_apertura: 0,
  });

  const load = useCallback(async () => {
    try {
      const [oRes, aRes, cRes, sRes] = await Promise.all([
        api.get('/ordenes-trabajo'),
        api.get('/activos').catch(() => ({ data: [] })),
        api.get('/clientes').catch(() => ({ data: [] })),
        api.get('/ordenes-trabajo/estadisticas').catch(() => ({ data: null })),
      ]);
      setOts(oRes.data);
      setActivos(aRes.data);
      setClientes(cRes.data);
      if (sRes.data) setStats(sRes.data);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const tipos = useMemo(() => Array.from(new Set(ots.map(o => o.tipo).filter(Boolean))).sort(), [ots]);
  const prioridades = useMemo(() => Array.from(new Set(ots.map(o => o.prioridad).filter(Boolean))).sort(), [ots]);
  const estados = useMemo(() => Array.from(new Set(ots.map(o => o.estado).filter(Boolean))).sort(), [ots]);

  const filtered = useMemo(() => ots.filter(o => {
    if (filters.consecutivo && !o.consecutivo?.toLowerCase().includes(filters.consecutivo.toLowerCase())) return false;
    if (filters.activo && !(o.activo?.nombre || '').toLowerCase().includes(filters.activo.toLowerCase())) return false;
    if (filters.tipo !== 'todos' && o.tipo !== filters.tipo) return false;
    if (filters.prioridad !== 'todas' && o.prioridad !== filters.prioridad) return false;
    if (filters.estado !== 'todos' && o.estado !== filters.estado) return false;
    if (filters.tecnico && !(o.tecnico_responsable || '').toLowerCase().includes(filters.tecnico.toLowerCase())) return false;
    if (filters.programada && o.fecha_programada && !o.fecha_programada.startsWith(filters.programada)) return false;
    if (filters.programada && !o.fecha_programada) return false;
    return true;
  }), [ots, filters]);

  const activeFilterCount = [
    filters.consecutivo, filters.activo, filters.tecnico, filters.programada,
    filters.tipo !== 'todos' ? filters.tipo : '',
    filters.prioridad !== 'todas' ? filters.prioridad : '',
    filters.estado !== 'todos' ? filters.estado : '',
  ].filter(Boolean).length;

  const PAGE_SIZE = 25;
  const [currentPage, setCurrentPage] = useState(1);
  const paged = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  const clearFilters = () => setFilters({ consecutivo: '', activo: '', tipo: 'todos', prioridad: 'todas', estado: 'todos', tecnico: '', programada: '' });

  const openCreate = () => {
    setForm({ activo_id: '', cliente_id: '', tipo: 'correctivo', prioridad: 'media', descripcion: '', solicitante: '', tecnico_responsable: '', fecha_programada: new Date().toISOString().slice(0, 10), horometro_apertura: 0 });
    setError('');
    setShowCreate(true);
  };

  const handleCreate = async () => {
    if (!form.activo_id || !form.descripcion) return;
    setSaving(true); setError('');
    try {
      const payload: any = { ...form };
      if (!payload.cliente_id) delete payload.cliente_id;
      if (!payload.horometro_apertura) delete payload.horometro_apertura;
      await api.post('/ordenes-trabajo', payload);
      setShowCreate(false);
      await load();
    } catch (err: any) { setError(err?.response?.data?.message || t('work_orders.error_creating', 'Error al crear')); }
    setSaving(false);
  };

  const cambiarEstado = async (id: string, estado: string) => {
    try {
      await api.put(`/ordenes-trabajo/${id}`, { estado });
      await load();
      if (showDetalle?.id === id) {
        const res = await api.get(`/ordenes-trabajo/${id}`);
        setShowDetalle(res.data);
      }
    } catch (err: any) { alert(err?.response?.data?.message || t('common.error', 'Error')); }
  };

  const verDetalle = async (ot: OT) => {
    try {
      const [dRes, rRes] = await Promise.all([
        api.get(`/ordenes-trabajo/${ot.id}`),
        api.get(`/ordenes-trabajo/${ot.id}/repuestos`).catch(() => ({ data: [] })),
      ]);
      setShowDetalle(dRes.data);
      setRepuestos(rRes.data);
    } catch { setShowDetalle(ot); setRepuestos([]); }
  };

  const abiertas = ots.filter(o => o.estado === 'abierta').length;
  const enProceso = ots.filter(o => o.estado === 'en_proceso').length;
  const cerradas = ots.filter(o => o.estado === 'cerrada').length;
  const costoTotal = ots.reduce((s, o) => s + Number(o.costo_mano_obra) + Number(o.costo_repuestos) + Number(o.costo_externo), 0);

  const exportCsv = () => {
    const header = `${t('work_orders.wo_number', 'Consecutivo')},${t('work_orders.asset', 'Equipo')},${t('work_orders.client', 'Cliente')},${t('work_orders.wo_type', 'Tipo')},${t('common.priority', 'Prioridad')},${t('common.status', 'Estado')},${t('work_orders.technician', 'Técnico')},${t('work_orders.scheduled_date', 'F.Programada')},${t('work_orders.start_date', 'F.Inicio')},${t('work_orders.end_date', 'F.Fin')},${t('work_orders.labor_hours', 'Horas')},${t('work_orders.labor_cost', 'Costo M.O.')},${t('work_orders.spare_parts_cost', 'Costo Repuestos')},${t('work_orders.external_cost', 'Costo Externo')},${t('work_orders.total_cost', 'Costo Total')},${t('common.description', 'Descripción')}\n`;
    const rows = filtered.map(o => {
      const ct = Number(o.costo_mano_obra) + Number(o.costo_repuestos) + Number(o.costo_externo);
      return `"${o.consecutivo}","${o.activo?.nombre || ''}","${o.cliente?.nombre || ''}","${o.tipo}","${o.prioridad}","${o.estado}","${o.tecnico_responsable || ''}","${fdate(o.fecha_programada)}","${fdate(o.fecha_inicio)}","${fdate(o.fecha_fin)}",${Number(o.horas_trabajo)},${Number(o.costo_mano_obra)},${Number(o.costo_repuestos)},${Number(o.costo_externo)},${ct},"${(o.descripcion || '').replace(/"/g, '""')}"`;
    }).join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `ordenes-trabajo-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  const inputCls = 'w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500';
  const selectCls = 'w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white';

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('work_orders.title', 'Órdenes de Trabajo')}</h1>
          <p className="text-sm text-slate-500">{t('work_orders.subtitle', 'Gestión de mantenimiento correctivo y preventivo')}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> CSV
          </button>
          <PermisoGate modulo="ot" accion="crear">
            <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
              <Plus size={16} /> {t('work_orders.new_wo', 'Nueva OT')}
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: t('work_orders.status_open', 'Abiertas'), value: abiertas.toString(), color: 'text-blue-600', icon: <AlertTriangle size={18} className="text-blue-500" /> },
          { label: t('work_orders.status_in_progress', 'En Proceso'), value: enProceso.toString(), color: 'text-yellow-600', icon: <Clock size={18} className="text-yellow-500" /> },
          { label: t('work_orders.status_completed', 'Cerradas'), value: cerradas.toString(), color: 'text-green-600', icon: <CheckCircle size={18} className="text-green-500" /> },
          { label: t('work_orders.total_cost', 'Costo Total'), value: formatCOP(costoTotal), color: 'text-slate-700', icon: <Wrench size={18} className="text-slate-400" /> },
        ].map(s => (
          <div key={s.label} className="flex items-center gap-3 rounded-xl border bg-white p-4 shadow-sm">
            {s.icon}
            <div>
              <p className="text-xs text-slate-500">{s.label}</p>
              <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          </div>
        ))}
      </div>

      {stats?.costo_mensual && stats.costo_mensual.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">{t('work_orders.cost_breakdown', 'Desglose de Costos')}</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">{t('work_orders.labor_cost', 'Mano de obra')}</span><span className="font-medium">{formatCOP(Number(stats.costos?.mano_obra || 0))}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('work_orders.spare_parts_cost', 'Repuestos')}</span><span className="font-medium">{formatCOP(Number(stats.costos?.repuestos || 0))}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">{t('work_orders.external_cost', 'Externo')}</span><span className="font-medium">{formatCOP(Number(stats.costos?.externo || 0))}</span></div>
              <div className="flex justify-between border-t pt-2"><span className="text-slate-700 font-semibold">{t('work_orders.total_hours', 'Horas totales')}</span><span className="font-bold text-blue-600">{Number(stats.costos?.horas_total || 0).toLocaleString()} h</span></div>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">{t('work_orders.monthly_cost', 'Costo Mensual (12m)')}</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.costo_mensual.map(m => ({ mes: m.mes.slice(5), total: Number(m.total), cant: Number(m.cantidad) }))} margin={{ left: 0, right: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mes" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={(v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(0)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : String(v)} />
                  <Tooltip formatter={(v) => [formatCOP(Number(v)), t('work_orders.cost_label', 'Costo')]} />
                  <Bar dataKey="total" fill="#6366f1" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">{t('work_orders.top_equipment', 'Top Equipos con más OTs')}</h3>
            <div className="space-y-1.5 text-sm max-h-48 overflow-y-auto">
              {(stats.top_equipos || []).map((e, i) => (
                <div key={i} className="flex justify-between items-center py-1 border-b border-slate-50 last:border-0">
                  <span className="text-slate-600 truncate max-w-[55%]">{e.equipo || t('work_orders.no_equipment', 'Sin equipo')}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{e.cantidad} {t('work_orders.wo_abbr', 'OTs')}</span>
                    <span className="font-medium text-xs">{formatCOP(Number(e.costo_total))}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">{t('work_orders.wo_list', 'Listado de OTs')} ({filtered.length})</h2>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors">
                {t('work_orders.clear_filters', 'Limpiar filtros')} ({activeFilterCount})
              </button>
            )}
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              <Filter size={14} />
              {t('common.filter', 'Filtros')}
              {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-b bg-slate-50/50 px-6 py-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('work_orders.consecutive', 'No.')}</label>
                <input value={filters.consecutivo} onChange={e => setFilters({...filters, consecutivo: e.target.value})} placeholder={t('common.search', 'Buscar...')} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('work_orders.asset', 'Activo')}</label>
                <input value={filters.activo} onChange={e => setFilters({...filters, activo: e.target.value})} placeholder={t('common.name', 'Nombre...')} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('work_orders.wo_type', 'Tipo')}</label>
                <select value={filters.tipo} onChange={e => setFilters({...filters, tipo: e.target.value})} className={selectCls}>
                  <option value="todos">{t('common.all', 'Todos')}</option>
                  {tipos.map(tp => <option key={tp} value={tp}>{tp}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.priority', 'Prioridad')}</label>
                <select value={filters.prioridad} onChange={e => setFilters({...filters, prioridad: e.target.value})} className={selectCls}>
                  <option value="todas">{t('work_orders.all_priorities', 'Todas')}</option>
                  {prioridades.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', 'Estado')}</label>
                <select value={filters.estado} onChange={e => setFilters({...filters, estado: e.target.value})} className={selectCls}>
                  <option value="todos">{t('common.all', 'Todos')}</option>
                  {estados.map(es => <option key={es} value={es}>{es.replace('_', ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('work_orders.technician', 'Técnico')}</label>
                <input value={filters.tecnico} onChange={e => setFilters({...filters, tecnico: e.target.value})} placeholder={t('common.name', 'Nombre...')} className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('work_orders.scheduled_date', 'Programada')}</label>
                <input type="date" value={filters.programada} onChange={e => setFilters({...filters, programada: e.target.value})} className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="p-8 text-center">
            <Wrench size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('work_orders.no_work_orders', 'No hay órdenes de trabajo')}</p>
          </div>
        ) : (
          <div className="overflow-auto max-h-[70vh]">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3">{t('work_orders.consecutive', 'No.')}</th>
                  <th className="px-6 py-3">{t('work_orders.asset', 'Activo')}</th>
                  <th className="px-6 py-3">{t('work_orders.wo_type', 'Tipo')}</th>
                  <th className="px-6 py-3">{t('common.priority', 'Prioridad')}</th>
                  <th className="px-6 py-3">{t('common.status', 'Estado')}</th>
                  <th className="px-6 py-3">{t('work_orders.technician', 'Técnico')}</th>
                  <th className="px-6 py-3">{t('work_orders.scheduled_date', 'Programada')}</th>
                  <th className="px-6 py-3 text-right">{t('work_orders.labor_hours', 'Horas')}</th>
                  <th className="px-6 py-3">{t('common.actions', 'Acciones')}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {paged.map(o => (
                  <tr key={o.id} className="hover:bg-slate-50">
                    <td className="px-6 py-3 font-mono text-xs font-medium">{o.consecutivo}</td>
                    <td className="px-6 py-3">{o.activo?.nombre || '-'}</td>
                    <td className="px-6 py-3"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize">{o.tipo}</span></td>
                    <td className="px-6 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${prioridadColor[o.prioridad] || ''}`}>{o.prioridad}</span></td>
                    <td className="px-6 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadoColor[o.estado] || 'bg-slate-100'}`}>{o.estado.replace('_', ' ')}</span></td>
                    <td className="px-6 py-3 text-xs text-slate-600">{o.tecnico_responsable || t('work_orders.unassigned', 'Sin asignar')}</td>
                    <td className="px-6 py-3 text-xs">{fdate(o.fecha_programada)}</td>
                    <td className="px-6 py-3 text-right font-mono text-xs">{Number(o.horas_trabajo)} h</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => verDetalle(o)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600" title={t('common.details', 'Ver detalle')}><Eye size={14} /></button>
                        {o.estado === 'abierta' && (
                          <button onClick={() => cambiarEstado(o.id, 'en_proceso')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-yellow-700 bg-yellow-50 hover:bg-yellow-100">{t('work_orders.start_btn', 'Iniciar')}</button>
                        )}
                        {o.estado === 'en_proceso' && (
                          <button onClick={() => cambiarEstado(o.id, 'cerrada')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-green-700 bg-green-50 hover:bg-green-100">{t('work_orders.close_btn', 'Cerrar')}</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
      </div>

      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">{t('work_orders.new_wo', 'Nueva Orden de Trabajo')}</h2>
              <button onClick={() => setShowCreate(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.asset_equipment', 'Activo / Equipo')} *</label>
                  <select value={form.activo_id} onChange={e => setForm({...form, activo_id: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="">{t('common.select', 'Seleccionar...')}</option>
                    {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} — {a.nombre}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.client', 'Cliente')}</label>
                  <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="">{t('work_orders.no_client', 'Sin cliente')}</option>
                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.wo_type', 'Tipo')}</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="correctivo">{t('work_orders.corrective', 'Correctivo')}</option>
                    <option value="preventivo">{t('work_orders.preventive', 'Preventivo')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.priority', 'Prioridad')}</label>
                  <select value={form.prioridad} onChange={e => setForm({...form, prioridad: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="baja">{t('common.low', 'Baja')}</option>
                    <option value="media">{t('common.normal', 'Media')}</option>
                    <option value="alta">{t('common.high', 'Alta')}</option>
                    <option value="urgente">{t('common.urgent', 'Urgente')}</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.scheduled_date', 'Fecha Programada')}</label>
                  <input type="date" value={form.fecha_programada} onChange={e => setForm({...form, fecha_programada: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.work_description', 'Descripción del trabajo')} *</label>
                <textarea value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder={t('work_orders.describe_placeholder', 'Describa el trabajo requerido...')} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.requester', 'Solicitante')}</label>
                  <input value={form.solicitante} onChange={e => setForm({...form, solicitante: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.responsible_tech', 'Técnico Responsable')}</label>
                  <input value={form.tecnico_responsable} onChange={e => setForm({...form, tecnico_responsable: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('work_orders.opening_hourmeter', 'Horómetro de apertura')}</label>
                <input type="number" min={0} value={form.horometro_apertura || ''} onChange={e => setForm({...form, horometro_apertura: Number(e.target.value)})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" placeholder={t('work_orders.equipment_hours', 'Horas del equipo')} />
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={handleCreate} disabled={saving || !form.activo_id || !form.descripcion}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                {saving ? t('work_orders.creating', 'Creando...') : t('work_orders.create_wo', 'Crear OT')}
              </button>
            </div>
          </div>
        </div>
      )}

      {showDetalle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-3xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{showDetalle.consecutivo}</h2>
                <p className="text-xs text-slate-500">{showDetalle.activo?.nombre} — {showDetalle.tipo}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${estadoColor[showDetalle.estado] || ''}`}>{showDetalle.estado.replace('_', ' ')}</span>
                <button onClick={() => setShowDetalle(null)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
              </div>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-5">
              <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
                <div><span className="text-xs text-slate-500">{t('common.priority', 'Prioridad')}</span><p className="font-medium capitalize">{showDetalle.prioridad}</p></div>
                <div><span className="text-xs text-slate-500">{t('work_orders.technician', 'Técnico')}</span><p className="font-medium">{showDetalle.tecnico_responsable || t('work_orders.unassigned', 'Sin asignar')}</p></div>
                <div><span className="text-xs text-slate-500">{t('work_orders.requester', 'Solicitante')}</span><p className="font-medium">{showDetalle.solicitante || '-'}</p></div>
                <div><span className="text-xs text-slate-500">{t('work_orders.scheduled_date', 'Programada')}</span><p className="font-medium">{fdate(showDetalle.fecha_programada)}</p></div>
                <div><span className="text-xs text-slate-500">{t('work_orders.start_date', 'Inicio')}</span><p className="font-medium">{fdate(showDetalle.fecha_inicio)}</p></div>
                <div><span className="text-xs text-slate-500">{t('work_orders.end_date', 'Fin')}</span><p className="font-medium">{fdate(showDetalle.fecha_fin)}</p></div>
              </div>

              <div>
                <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">{t('common.description', 'Descripción')}</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.descripcion}</p>
              </div>

              {showDetalle.diagnostico && (
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">{t('work_orders.diagnosis', 'Diagnóstico')}</h3>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.diagnostico}</p>
                </div>
              )}

              {showDetalle.trabajos_realizados && (
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">{t('work_orders.work_performed', 'Trabajos Realizados')}</h3>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.trabajos_realizados}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: t('work_orders.labor_hours', 'Horas'), value: `${Number(showDetalle.horas_trabajo)} h` },
                  { label: t('work_orders.labor_cost', 'Mano de Obra'), value: formatCOP(Number(showDetalle.costo_mano_obra)) },
                  { label: t('work_orders.spare_parts_cost', 'Repuestos'), value: formatCOP(Number(showDetalle.costo_repuestos)) },
                  { label: t('work_orders.total_cost', 'Costo Total'), value: formatCOP(Number(showDetalle.costo_mano_obra) + Number(showDetalle.costo_repuestos) + Number(showDetalle.costo_externo)) },
                ].map(c => (
                  <div key={c.label} className="rounded-lg bg-slate-50 p-3 text-center">
                    <p className="text-[10px] text-slate-500">{c.label}</p>
                    <p className="text-sm font-bold">{c.value}</p>
                  </div>
                ))}
              </div>

              {repuestos.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-semibold text-slate-500 uppercase">{t('work_orders.spare_parts_used', 'Repuestos utilizados')}</h3>
                  <table className="w-full text-sm min-w-[640px]">
                    <thead className="border-b text-xs text-slate-500">
                      <tr>
                        <th className="px-3 py-1.5 text-left">{t('common.description', 'Descripción')}</th>
                        <th className="px-3 py-1.5 text-center">{t('common.quantity', 'Cant.')}</th>
                        <th className="px-3 py-1.5 text-right">{t('common.unit_price', 'Costo Unit.')}</th>
                        <th className="px-3 py-1.5 text-right">{t('common.subtotal', 'Subtotal')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {repuestos.map((r, i) => (
                        <tr key={i}>
                          <td className="px-3 py-1.5">{r.descripcion}</td>
                          <td className="px-3 py-1.5 text-center">{Number(r.cantidad)}</td>
                          <td className="px-3 py-1.5 text-right font-mono">{formatCOP(Number(r.costo_unitario))}</td>
                          <td className="px-3 py-1.5 text-right font-mono font-medium">{formatCOP(Number(r.cantidad) * Number(r.costo_unitario))}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {showDetalle.observaciones && (
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">{t('work_orders.observations', 'Observaciones')}</h3>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap">{showDetalle.observaciones}</p>
                </div>
              )}
            </div>
            <div className="flex justify-between border-t px-6 py-4">
              <div className="flex gap-2">
                {showDetalle.estado === 'abierta' && (
                  <button onClick={() => cambiarEstado(showDetalle.id, 'en_proceso')} className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600">{t('work_orders.start_work', 'Iniciar Trabajo')}</button>
                )}
                {showDetalle.estado === 'en_proceso' && (
                  <button onClick={() => cambiarEstado(showDetalle.id, 'cerrada')} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">{t('work_orders.close_wo', 'Cerrar OT')}</button>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => exportOTPdf(showDetalle, repuestos)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors">
                  <FileDown size={16} />
                  {t('work_orders.export_pdf', 'Exportar PDF')}
                </button>
                <button onClick={() => setShowDetalle(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">{t('common.close', 'Cerrar')}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
