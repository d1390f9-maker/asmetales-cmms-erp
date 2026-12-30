'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { Wrench, Plus, X, Eye, Clock, AlertTriangle, CheckCircle, Filter, ChevronDown, ChevronUp, FileDown, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { exportOTPdf } from '@/lib/pdf-ot';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';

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

function formatCOP(n: number) {
  return new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);
}
function fdate(d: string | null) {
  if (!d) return '-';
  return new Date(d).toLocaleDateString('es-CO');
}

export default function OrdenesTrabajoPage() {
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
    } catch (err: any) { setError(err?.response?.data?.message || 'Error al crear'); }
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
    } catch (err: any) { alert(err?.response?.data?.message || 'Error'); }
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
    const header = 'Consecutivo,Equipo,Cliente,Tipo,Prioridad,Estado,Técnico,F.Programada,F.Inicio,F.Fin,Horas,Costo M.O.,Costo Repuestos,Costo Externo,Costo Total,Descripción\n';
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
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Órdenes de Trabajo</h1>
          <p className="text-sm text-slate-500">Gestión de mantenimiento correctivo y preventivo</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={exportCsv} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
            <FileDown size={14} /> CSV
          </button>
          <PermisoGate modulo="ot" accion="crear">
            <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
              <Plus size={16} /> Nueva OT
            </button>
          </PermisoGate>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: 'Abiertas', value: abiertas.toString(), color: 'text-blue-600', icon: <AlertTriangle size={18} className="text-blue-500" /> },
          { label: 'En Proceso', value: enProceso.toString(), color: 'text-yellow-600', icon: <Clock size={18} className="text-yellow-500" /> },
          { label: 'Cerradas', value: cerradas.toString(), color: 'text-green-600', icon: <CheckCircle size={18} className="text-green-500" /> },
          { label: 'Costo Total', value: formatCOP(costoTotal), color: 'text-slate-700', icon: <Wrench size={18} className="text-slate-400" /> },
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
            <h3 className="text-sm font-semibold text-slate-700 mb-2">Desglose de Costos</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-slate-500">Mano de obra</span><span className="font-medium">{formatCOP(Number(stats.costos?.mano_obra || 0))}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Repuestos</span><span className="font-medium">{formatCOP(Number(stats.costos?.repuestos || 0))}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">Externo</span><span className="font-medium">{formatCOP(Number(stats.costos?.externo || 0))}</span></div>
              <div className="flex justify-between border-t pt-2"><span className="text-slate-700 font-semibold">Horas totales</span><span className="font-bold text-blue-600">{Number(stats.costos?.horas_total || 0).toLocaleString()} h</span></div>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">Costo Mensual (12m)</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.costo_mensual.map(m => ({ mes: m.mes.slice(5), total: Number(m.total), cant: Number(m.cantidad) }))} margin={{ left: 0, right: 5, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="mes" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} tickFormatter={(v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(0)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : String(v)} />
                  <Tooltip formatter={(v) => [formatCOP(Number(v)), 'Costo']} />
                  <Bar dataKey="total" fill="#6366f1" radius={[3, 3, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 mb-2">Top Equipos con más OTs</h3>
            <div className="space-y-1.5 text-sm max-h-48 overflow-y-auto">
              {(stats.top_equipos || []).map((e, i) => (
                <div key={i} className="flex justify-between items-center py-1 border-b border-slate-50 last:border-0">
                  <span className="text-slate-600 truncate max-w-[55%]">{e.equipo || 'Sin equipo'}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-slate-400">{e.cantidad} OTs</span>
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
          <h2 className="font-semibold text-slate-900">Listado de OTs ({filtered.length})</h2>
          <div className="flex items-center gap-2">
            {activeFilterCount > 0 && (
              <button onClick={clearFilters} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors">
                Limpiar filtros ({activeFilterCount})
              </button>
            )}
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
              <Filter size={14} />
              Filtros
              {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="border-b bg-slate-50/50 px-6 py-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">No.</label>
                <input value={filters.consecutivo} onChange={e => setFilters({...filters, consecutivo: e.target.value})} placeholder="Buscar..." className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Activo</label>
                <input value={filters.activo} onChange={e => setFilters({...filters, activo: e.target.value})} placeholder="Nombre..." className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Tipo</label>
                <select value={filters.tipo} onChange={e => setFilters({...filters, tipo: e.target.value})} className={selectCls}>
                  <option value="todos">Todos</option>
                  {tipos.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Prioridad</label>
                <select value={filters.prioridad} onChange={e => setFilters({...filters, prioridad: e.target.value})} className={selectCls}>
                  <option value="todas">Todas</option>
                  {prioridades.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Estado</label>
                <select value={filters.estado} onChange={e => setFilters({...filters, estado: e.target.value})} className={selectCls}>
                  <option value="todos">Todos</option>
                  {estados.map(e => <option key={e} value={e}>{e.replace('_', ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Técnico</label>
                <input value={filters.tecnico} onChange={e => setFilters({...filters, tecnico: e.target.value})} placeholder="Nombre..." className={inputCls} />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">Programada</label>
                <input type="date" value={filters.programada} onChange={e => setFilters({...filters, programada: e.target.value})} className={inputCls} />
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="p-8 text-center">
            <Wrench size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">No hay órdenes de trabajo</p>
          </div>
        ) : (
          <div className="overflow-auto max-h-[70vh]">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-3">No.</th>
                  <th className="px-6 py-3">Activo</th>
                  <th className="px-6 py-3">Tipo</th>
                  <th className="px-6 py-3">Prioridad</th>
                  <th className="px-6 py-3">Estado</th>
                  <th className="px-6 py-3">Técnico</th>
                  <th className="px-6 py-3">Programada</th>
                  <th className="px-6 py-3 text-right">Horas</th>
                  <th className="px-6 py-3">Acciones</th>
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
                    <td className="px-6 py-3 text-xs text-slate-600">{o.tecnico_responsable || 'Sin asignar'}</td>
                    <td className="px-6 py-3 text-xs">{fdate(o.fecha_programada)}</td>
                    <td className="px-6 py-3 text-right font-mono text-xs">{Number(o.horas_trabajo)} h</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => verDetalle(o)} className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600" title="Ver detalle"><Eye size={14} /></button>
                        {o.estado === 'abierta' && (
                          <button onClick={() => cambiarEstado(o.id, 'en_proceso')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-yellow-700 bg-yellow-50 hover:bg-yellow-100">Iniciar</button>
                        )}
                        {o.estado === 'en_proceso' && (
                          <button onClick={() => cambiarEstado(o.id, 'cerrada')} className="rounded px-1.5 py-0.5 text-[10px] font-medium text-green-700 bg-green-50 hover:bg-green-100">Cerrar</button>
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

      {/* Modal crear OT */}
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">Nueva Orden de Trabajo</h2>
              <button onClick={() => setShowCreate(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <div className="max-h-[70vh] overflow-y-auto p-6 space-y-4">
              {error && <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Activo / Equipo *</label>
                  <select value={form.activo_id} onChange={e => setForm({...form, activo_id: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="">Seleccionar...</option>
                    {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} — {a.nombre}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Cliente</label>
                  <select value={form.cliente_id} onChange={e => setForm({...form, cliente_id: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="">Sin cliente</option>
                    {clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Tipo</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="correctivo">Correctivo</option>
                    <option value="preventivo">Preventivo</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Prioridad</label>
                  <select value={form.prioridad} onChange={e => setForm({...form, prioridad: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500">
                    <option value="baja">Baja</option>
                    <option value="media">Media</option>
                    <option value="alta">Alta</option>
                    <option value="urgente">Urgente</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Fecha Programada</label>
                  <input type="date" value={form.fecha_programada} onChange={e => setForm({...form, fecha_programada: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Descripción del trabajo *</label>
                <textarea value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="Describa el trabajo requerido..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Solicitante</label>
                  <input value={form.solicitante} onChange={e => setForm({...form, solicitante: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Técnico Responsable</label>
                  <input value={form.tecnico_responsable} onChange={e => setForm({...form, tecnico_responsable: e.target.value})}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Horómetro de apertura</label>
                <input type="number" min={0} value={form.horometro_apertura || ''} onChange={e => setForm({...form, horometro_apertura: Number(e.target.value)})}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500" placeholder="Horas del equipo" />
              </div>
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancelar</button>
              <button onClick={handleCreate} disabled={saving || !form.activo_id || !form.descripcion}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                {saving ? 'Creando...' : 'Crear OT'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal detalle OT */}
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
                <div><span className="text-xs text-slate-500">Prioridad</span><p className="font-medium capitalize">{showDetalle.prioridad}</p></div>
                <div><span className="text-xs text-slate-500">Técnico</span><p className="font-medium">{showDetalle.tecnico_responsable || 'Sin asignar'}</p></div>
                <div><span className="text-xs text-slate-500">Solicitante</span><p className="font-medium">{showDetalle.solicitante || '-'}</p></div>
                <div><span className="text-xs text-slate-500">Programada</span><p className="font-medium">{fdate(showDetalle.fecha_programada)}</p></div>
                <div><span className="text-xs text-slate-500">Inicio</span><p className="font-medium">{fdate(showDetalle.fecha_inicio)}</p></div>
                <div><span className="text-xs text-slate-500">Fin</span><p className="font-medium">{fdate(showDetalle.fecha_fin)}</p></div>
              </div>

              <div>
                <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">Descripción</h3>
                <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.descripcion}</p>
              </div>

              {showDetalle.diagnostico && (
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">Diagnóstico</h3>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.diagnostico}</p>
                </div>
              )}

              {showDetalle.trabajos_realizados && (
                <div>
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">Trabajos Realizados</h3>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{showDetalle.trabajos_realizados}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: 'Horas', value: `${Number(showDetalle.horas_trabajo)} h` },
                  { label: 'Mano de Obra', value: formatCOP(Number(showDetalle.costo_mano_obra)) },
                  { label: 'Repuestos', value: formatCOP(Number(showDetalle.costo_repuestos)) },
                  { label: 'Costo Total', value: formatCOP(Number(showDetalle.costo_mano_obra) + Number(showDetalle.costo_repuestos) + Number(showDetalle.costo_externo)) },
                ].map(c => (
                  <div key={c.label} className="rounded-lg bg-slate-50 p-3 text-center">
                    <p className="text-[10px] text-slate-500">{c.label}</p>
                    <p className="text-sm font-bold">{c.value}</p>
                  </div>
                ))}
              </div>

              {repuestos.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-semibold text-slate-500 uppercase">Repuestos utilizados</h3>
                  <table className="w-full text-sm min-w-[640px]">
                    <thead className="border-b text-xs text-slate-500">
                      <tr>
                        <th className="px-3 py-1.5 text-left">Descripción</th>
                        <th className="px-3 py-1.5 text-center">Cant.</th>
                        <th className="px-3 py-1.5 text-right">Costo Unit.</th>
                        <th className="px-3 py-1.5 text-right">Subtotal</th>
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
                  <h3 className="mb-1 text-xs font-semibold text-slate-500 uppercase">Observaciones</h3>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap">{showDetalle.observaciones}</p>
                </div>
              )}
            </div>
            <div className="flex justify-between border-t px-6 py-4">
              <div className="flex gap-2">
                {showDetalle.estado === 'abierta' && (
                  <button onClick={() => cambiarEstado(showDetalle.id, 'en_proceso')} className="rounded-lg bg-yellow-500 px-4 py-2 text-sm font-medium text-white hover:bg-yellow-600">Iniciar Trabajo</button>
                )}
                {showDetalle.estado === 'en_proceso' && (
                  <button onClick={() => cambiarEstado(showDetalle.id, 'cerrada')} className="rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700">Cerrar OT</button>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => exportOTPdf(showDetalle, repuestos)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100 transition-colors">
                  <FileDown size={16} />
                  Exportar PDF
                </button>
                <button onClick={() => setShowDetalle(null)} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cerrar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
