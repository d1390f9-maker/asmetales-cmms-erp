'use client';

import { useEffect, useState, useMemo } from 'react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import PermisoGate from '@/components/permiso-gate';
import { Search, Download, Filter, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTranslation } from '@/lib/i18n-context';


interface Proyecto { id: string; codigo: string; nombre: string; descripcion: string; cliente_nombre: string; fecha_inicio: string; fecha_fin_estimada: string; fecha_fin_real: string; estado: string; presupuesto: number; costo_real: number; avance: number; responsable: string; tareas?: Tarea[] }
interface Tarea { id: string; nombre: string; descripcion: string; responsable: string; fecha_inicio: string; fecha_fin: string; estado: string; avance: number }
interface Resumen { total: number; totalPresupuesto: number; totalCostoReal: number; porEstado: Record<string, number> }

const estadosColor: Record<string, string> = { planificacion: 'bg-slate-100 text-slate-700', en_curso: 'bg-blue-100 text-blue-700', pausado: 'bg-amber-100 text-amber-700', completado: 'bg-green-100 text-green-700', cancelado: 'bg-red-100 text-red-700' };

export default function ProyectosPage() {
  const { fmt: COP } = useCurrency();
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [detalle, setDetalle] = useState<Proyecto | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ codigo: '', nombre: '', descripcion: '', cliente_nombre: '', fecha_inicio: '', fecha_fin_estimada: '', presupuesto: 0, responsable: '' });
  const [tareaForm, setTareaForm] = useState({ nombre: '', responsable: '', fecha_inicio: '', fecha_fin: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ search: '', estado: 'todos', responsable: '' });

  const { t } = useTranslation();
  const filtered = useMemo(() => proyectos.filter(p => {
    if (filters.search) {
      const s = filters.search.toLowerCase();
      if (!p.codigo?.toLowerCase().includes(s) && !p.nombre?.toLowerCase().includes(s) && !p.cliente_nombre?.toLowerCase().includes(s)) return false;
    }
    if (filters.estado !== 'todos' && p.estado !== filters.estado) return false;
    if (filters.responsable && !(p.responsable || '').toLowerCase().includes(filters.responsable.toLowerCase())) return false;
    return true;
  }), [proyectos, filters]);

  const filterCount = [filters.search, filters.estado !== 'todos' ? filters.estado : '', filters.responsable].filter(Boolean).length;
  const estadosList = useMemo(() => Array.from(new Set(proyectos.map(p => p.estado).filter(Boolean))).sort(), [proyectos]);

  function exportProyectoPDF(p: Proyecto) {
    const w = window.open('', '_blank');
    if (!w) return;
    const tareaRows = (p.tareas || []).map(t => `<tr><td>${t.nombre}</td><td>${t.responsable || '-'}</td><td class="c">${t.avance}%</td><td>${t.estado}</td><td>${t.fecha_inicio || '-'}</td><td>${t.fecha_fin || '-'}</td></tr>`).join('');
    w.document.write(`<!DOCTYPE html><html><head><title>${p.codigo} — ${p.nombre}</title><style>body{font-family:Arial,sans-serif;padding:20px;font-size:12px}h1{font-size:18px}h2{font-size:14px;margin-top:16px}table{width:100%;border-collapse:collapse;margin-top:8px}th,td{border:1px solid #ddd;padding:5px 8px;text-align:left}th{background:#f5f5f5;font-size:11px}.r{text-align:right}.c{text-align:center}.grid{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin:12px 0}.grid div{padding:6px;border:1px solid #eee;border-radius:4px}.grid span{font-size:11px;color:#666}.bar{height:12px;background:#e5e7eb;border-radius:6px;overflow:hidden;margin:4px 0}.bar div{height:100%;background:#2563eb;border-radius:6px}</style></head><body><h1>Apeiron — Proyecto ${p.codigo}</h1><h2>${p.nombre}</h2><div class="grid"><div><span>Cliente:</span> ${p.cliente_nombre || '-'}</div><div><span>Responsable:</span> ${p.responsable || '-'}</div><div><span>Estado:</span> ${p.estado}</div><div><span>Inicio:</span> ${p.fecha_inicio}</div><div><span>Fin Estimada:</span> ${p.fecha_fin_estimada || '-'}</div><div><span>Avance:</span> <strong>${p.avance}%</strong></div><div><span>Presupuesto:</span> ${COP(Number(p.presupuesto))}</div><div><span>Costo Real:</span> ${COP(Number(p.costo_real))}</div><div><span>Variación:</span> ${COP(Number(p.presupuesto) - Number(p.costo_real))}</div></div>${p.descripcion ? `<p>${p.descripcion}</p>` : ''}${tareaRows ? `<h2>Tareas</h2><table><thead><tr><th>{t('common.name', 'Nombre')}</th><th>{t('common.responsible', 'Responsable')}</th><th class="c">Avance</th><th>{t('common.status', 'Estado')}</th><th>Inicio</th><th>Fin</th></tr></thead><tbody>${tareaRows}</tbody></table>` : ''}</body></html>`);
    w.document.close();
    w.print();
  }

  useEffect(() => { load(); }, []);

  const load = () => {
    api.get('/proyectos').then(r => setProyectos(r.data)).catch(() => {});
    api.get('/proyectos/resumen').then(r => setResumen(r.data)).catch(() => {});
  };

  const crear = async () => {
    setLoading(true);
    try { await api.post('/proyectos', form); setShowForm(false); setForm({ codigo: '', nombre: '', descripcion: '', cliente_nombre: '', fecha_inicio: '', fecha_fin_estimada: '', presupuesto: 0, responsable: '' }); load(); } catch { /* */ }
    setLoading(false);
  };

  const verDetalle = async (id: string) => {
    const r = await api.get(`/proyectos/${id}`);
    setDetalle(r.data);
  };

  const actualizarAvance = async (avance: number) => {
    if (!detalle) return;
    await api.put(`/proyectos/${detalle.id}/avance`, { avance });
    verDetalle(detalle.id); load();
  };

  const agregarTarea = async () => {
    if (!detalle || !tareaForm.nombre) return;
    await api.post(`/proyectos/${detalle.id}/tareas`, tareaForm);
    setTareaForm({ nombre: '', responsable: '', fecha_inicio: '', fecha_fin: '' });
    verDetalle(detalle.id);
  };

  const actualizarTarea = async (tareaId: string, avance: number) => {
    const estado = avance >= 100 ? 'completada' : avance > 0 ? 'en_curso' : 'pendiente';
    await api.put(`/proyectos/tareas/${tareaId}`, { avance, estado });
    if (detalle) verDetalle(detalle.id);
    load();
  };

  if (detalle) return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <button onClick={() => { setDetalle(null); load(); }} className="text-sm text-blue-600 hover:underline">&larr; {t('common.back', 'Volver')}</button>
        <button onClick={() => exportProyectoPDF(detalle)} className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-100"><Download size={16} />{t('proyectos.export_pdf', 'Exportar PDF')}</button>
      </div>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{detalle.codigo} — {detalle.nombre}</h2>
            <p className="text-sm text-slate-500">{detalle.cliente_nombre}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${estadosColor[detalle.estado] || ''}`}>{detalle.estado}</span>
        </div>

        <div className="mb-4">
          <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{t('proyectos.progress', 'Avance')}</span><span className="font-bold">{detalle.avance}%</span></div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${Math.min(detalle.avance, 100)}%` }} />
          </div>
        </div>

        <div className="mb-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><span className="text-slate-500">{t('proyectos.start', 'Inicio')}:</span> {detalle.fecha_inicio}</div>
          <div><span className="text-slate-500">{t('proyectos.estimated_end', 'Fin Est.')}:</span> {detalle.fecha_fin_estimada || '-'}</div>
          <div><span className="text-slate-500">{t('common.responsible', 'Responsable')}:</span> {detalle.responsable || '-'}</div>
          <div><span className="text-slate-500">{t('proyectos.budget', 'Presupuesto')}:</span> {COP(Number(detalle.presupuesto))}</div>
          <div><span className="text-slate-500">{t('proyectos.actual_cost', 'Costo Real')}:</span> {COP(Number(detalle.costo_real))}</div>
          <div><span className="text-slate-500">{t('proyectos.variance', 'Variación')}:</span> <span className={Number(detalle.costo_real) > Number(detalle.presupuesto) ? 'text-red-600 font-bold' : 'text-green-600'}>{COP(Number(detalle.presupuesto) - Number(detalle.costo_real))}</span></div>
        </div>
        {detalle.descripcion && <p className="mb-4 text-sm text-slate-600">{detalle.descripcion}</p>}

        <PermisoGate modulo="proyectos" accion="editar">
          <div className="flex gap-2">
            <button onClick={() => actualizarAvance(25)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">25%</button>
            <button onClick={() => actualizarAvance(50)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">50%</button>
            <button onClick={() => actualizarAvance(75)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700">75%</button>
            <button onClick={() => actualizarAvance(100)} className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">100%</button>
          </div>
        </PermisoGate>
      </div>

      {/* Tareas */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">{t('proyectos.tasks', 'Tareas')}</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-5">
          <input placeholder={t('proyectos.task_name', 'Nombre tarea')} value={tareaForm.nombre} onChange={e => setTareaForm({ ...tareaForm, nombre: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input placeholder={t('common.responsible', 'Responsable')} value={tareaForm.responsable} onChange={e => setTareaForm({ ...tareaForm, responsable: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={tareaForm.fecha_inicio} onChange={e => setTareaForm({ ...tareaForm, fecha_inicio: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={tareaForm.fecha_fin} onChange={e => setTareaForm({ ...tareaForm, fecha_fin: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="proyectos" accion="crear"><button onClick={agregarTarea} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ {t('proyectos.task', 'Tarea')}</button></PermisoGate>
        </div>
        {detalle.tareas && detalle.tareas.length > 0 ? (
          <div className="space-y-2">
            {detalle.tareas.map((tarea: Tarea) => (
              <div key={tarea.id} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex-1">
                  <div className="font-medium text-sm text-slate-800">{tarea.nombre}</div>
                  <div className="text-xs text-slate-500">{tarea.responsable || '-'} · {tarea.fecha_inicio || '-'} → {tarea.fecha_fin || '-'}</div>
                </div>
                <div className="w-32">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${tarea.avance}%` }} />
                  </div>
                </div>
                <span className="w-12 text-right text-xs font-bold">{tarea.avance}%</span>
                <PermisoGate modulo="proyectos" accion="editar">
                  <div className="flex gap-1">
                    <button onClick={() => actualizarTarea(tarea.id, 50)} className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-600">50%</button>
                    <button onClick={() => actualizarTarea(tarea.id, 100)} className="rounded bg-green-50 px-2 py-0.5 text-xs text-green-600">100%</button>
                  </div>
                </PermisoGate>
              </div>
            ))}
          </div>
        ) : <p className="text-sm text-slate-400">{t('proyectos.no_tasks', 'No hay tareas creadas')}</p>}
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('proyectos.title', 'Proyectos')}</h1>
          <p className="text-sm text-slate-500">{filtered.length} {t('common.of', 'de')} {proyectos.length} {t('proyectos.projects', 'proyectos')}</p>
        </div>
        <div className="flex items-center gap-2">
          {filterCount > 0 && <button onClick={() => setFilters({ search: '', estado: 'todos', responsable: '' })} className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">Limpiar ({filterCount})</button>}
          <button onClick={() => setShowFilters(!showFilters)} className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${showFilters ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>
            <Filter size={14} />Filtros {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {filtered.length > 0 && (
            <button onClick={() => {
              const header = 'Código,Nombre,Cliente,Estado,Avance %,Presupuesto,Costo Real,Responsable,F.Inicio,F.Fin Est.\n';
              const rows = filtered.map(p => `"${p.codigo}","${p.nombre}","${p.cliente_nombre}","${p.estado}",${p.avance},${Number(p.presupuesto)},${Number(p.costo_real)},"${p.responsable}","${p.fecha_inicio?.slice(0, 10) || ''}","${p.fecha_fin_estimada?.slice(0, 10) || ''}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `proyectos-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-1.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="mb-4 rounded-xl border bg-slate-50/50 p-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.search', 'Buscar')}</label>
              <div className="relative">
                <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
                <input value={filters.search} onChange={e => setFilters({ ...filters, search: e.target.value })} placeholder={t('proyectos.search_placeholder', 'Código, nombre, cliente...')} className="w-full rounded-lg border border-slate-200 pl-9 pr-3 py-2 text-sm outline-none focus:border-blue-500" />
              </div>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.status', 'Estado')}</label>
              <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                <option value="todos">{t('common.all', 'Todos')}</option>
                {estadosList.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-medium text-slate-500 uppercase">{t('common.responsible', 'Responsable')}</label>
              <input value={filters.responsable} onChange={e => setFilters({ ...filters, responsable: e.target.value })} placeholder={t('proyectos.name_placeholder', 'Nombre...')} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500" />
            </div>
          </div>
        </div>
      )}

      {resumen && (
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-xs text-blue-600">{t('proyectos.total_projects', 'Total Proyectos')}</p><p className="text-2xl font-bold text-blue-700">{resumen.total}</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <p className="text-xs text-green-600">{t('proyectos.total_budget', 'Presupuesto Total')}</p><p className="text-xl font-bold text-green-700">{COP(resumen.totalPresupuesto)}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs text-amber-600">{t('proyectos.actual_cost', 'Costo Real')}</p><p className="text-xl font-bold text-amber-700">{COP(resumen.totalCostoReal)}</p>
          </div>
          <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
            <p className="text-xs text-purple-600">{t('proyectos.in_progress', 'En Curso')}</p><p className="text-2xl font-bold text-purple-700">{resumen.porEstado?.en_curso || 0}</p>
          </div>
        </div>
      )}

      {proyectos.length > 0 && (
        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {(() => {
            const statusData = Object.entries(proyectos.reduce((acc, p) => { acc[p.estado] = (acc[p.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
            const COLORS: Record<string, string> = { planificacion: '#94a3b8', en_curso: '#3b82f6', completado: '#10b981', pausado: '#f59e0b', cancelado: '#ef4444' };
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('proyectos.status_distribution', 'Distribución por Estado')}</h3>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={60} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                      {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">{t('proyectos.budget_vs_cost', 'Presupuesto vs Costo Real')}</h3>
            <div className="max-h-[160px] space-y-2 overflow-y-auto">
              {proyectos.filter(p => p.estado === 'en_curso' || p.estado === 'completado').slice(0, 5).map(p => {
                const pct = Number(p.presupuesto) > 0 ? (Number(p.costo_real) / Number(p.presupuesto)) * 100 : 0;
                const over = pct > 100;
                return (
                  <div key={p.id} className="text-xs">
                    <div className="flex items-center justify-between mb-0.5">
                      <span className="truncate pr-2 font-medium">{p.nombre}</span>
                      <span className={`font-bold ${over ? 'text-red-600' : 'text-green-600'}`}>{pct.toFixed(0)}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100">
                      <div className={`h-full rounded-full ${over ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <PermisoGate modulo="proyectos" accion="crear">
        <div className="mb-4 flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">{showForm ? t('common.cancel', 'Cancelar') : `+ ${t('proyectos.new_project', 'Nuevo Proyecto')}`}</button>
        </div>
      </PermisoGate>

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.code', 'Código')}</label><input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} placeholder="PROY-001" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.name', 'Nombre')}</label><input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proyectos.client', 'Cliente')}</label><input value={form.cliente_nombre} onChange={e => setForm({ ...form, cliente_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proyectos.start_date', 'Fecha Inicio')}</label><input type="date" value={form.fecha_inicio} onChange={e => setForm({ ...form, fecha_inicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proyectos.estimated_end_date', 'Fecha Fin Estimada')}</label><input type="date" value={form.fecha_fin_estimada} onChange={e => setForm({ ...form, fecha_fin_estimada: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proyectos.budget', 'Presupuesto')}</label><input type="number" value={form.presupuesto} onChange={e => setForm({ ...form, presupuesto: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.responsible', 'Responsable')}</label><input value={form.responsable} onChange={e => setForm({ ...form, responsable: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.description', 'Descripción')}</label><textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
          </div>
          <div className="mt-4 flex justify-end"><button onClick={crear} disabled={loading || !form.codigo || !form.nombre || !form.fecha_inicio} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">{t('proyectos.create_project', 'Crear Proyecto')}</button></div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
            <tr><th className="px-4 py-3">{t('common.code', 'Código')}</th><th className="px-4 py-3">{t('common.name', 'Nombre')}</th><th className="px-4 py-3">{t('proyectos.client', 'Cliente')}</th><th className="px-4 py-3">{t('proyectos.progress', 'Avance')}</th><th className="px-4 py-3 text-right">{t('proyectos.budget', 'Presupuesto')}</th><th className="px-4 py-3">{t('common.status', 'Estado')}</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(p => (
              <tr key={p.id} className="cursor-pointer hover:bg-slate-50" onClick={() => verDetalle(p.id)}>
                <td className="px-4 py-3 font-mono font-medium">{p.codigo}</td>
                <td className="px-4 py-3">{p.nombre}</td>
                <td className="px-4 py-3">{p.cliente_nombre || '-'}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-200"><div className="h-full rounded-full bg-blue-600" style={{ width: `${p.avance}%` }} /></div>
                    <span className="text-xs font-bold">{p.avance}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">{COP(Number(p.presupuesto))}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${estadosColor[p.estado] || ''}`}>{p.estado}</span></td>
              </tr>
            ))}
            {proyectos.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">{t('proyectos.no_projects', 'No hay proyectos')}</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
