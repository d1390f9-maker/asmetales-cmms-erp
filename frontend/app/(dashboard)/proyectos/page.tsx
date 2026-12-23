'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

interface Proyecto { id: string; codigo: string; nombre: string; descripcion: string; cliente_nombre: string; fecha_inicio: string; fecha_fin_estimada: string; fecha_fin_real: string; estado: string; presupuesto: number; costo_real: number; avance: number; responsable: string; tareas?: Tarea[] }
interface Tarea { id: string; nombre: string; descripcion: string; responsable: string; fecha_inicio: string; fecha_fin: string; estado: string; avance: number }
interface Resumen { total: number; totalPresupuesto: number; totalCostoReal: number; porEstado: Record<string, number> }

const estadosColor: Record<string, string> = { planificacion: 'bg-slate-100 text-slate-700', en_curso: 'bg-blue-100 text-blue-700', pausado: 'bg-amber-100 text-amber-700', completado: 'bg-green-100 text-green-700', cancelado: 'bg-red-100 text-red-700' };

export default function ProyectosPage() {
  const [proyectos, setProyectos] = useState<Proyecto[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [detalle, setDetalle] = useState<Proyecto | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ codigo: '', nombre: '', descripcion: '', cliente_nombre: '', fecha_inicio: '', fecha_fin_estimada: '', presupuesto: 0, responsable: '' });
  const [tareaForm, setTareaForm] = useState({ nombre: '', responsable: '', fecha_inicio: '', fecha_fin: '' });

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
      <button onClick={() => { setDetalle(null); load(); }} className="mb-4 text-sm text-blue-600 hover:underline">&larr; Volver</button>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{detalle.codigo} — {detalle.nombre}</h2>
            <p className="text-sm text-slate-500">{detalle.cliente_nombre}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${estadosColor[detalle.estado] || ''}`}>{detalle.estado}</span>
        </div>

        <div className="mb-4">
          <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">Avance</span><span className="font-bold">{detalle.avance}%</span></div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-blue-600 transition-all" style={{ width: `${Math.min(detalle.avance, 100)}%` }} />
          </div>
        </div>

        <div className="mb-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><span className="text-slate-500">Inicio:</span> {detalle.fecha_inicio}</div>
          <div><span className="text-slate-500">Fin Est.:</span> {detalle.fecha_fin_estimada || '-'}</div>
          <div><span className="text-slate-500">Responsable:</span> {detalle.responsable || '-'}</div>
          <div><span className="text-slate-500">Presupuesto:</span> {COP(Number(detalle.presupuesto))}</div>
          <div><span className="text-slate-500">Costo Real:</span> {COP(Number(detalle.costo_real))}</div>
          <div><span className="text-slate-500">Variación:</span> <span className={Number(detalle.costo_real) > Number(detalle.presupuesto) ? 'text-red-600 font-bold' : 'text-green-600'}>{COP(Number(detalle.presupuesto) - Number(detalle.costo_real))}</span></div>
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
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Tareas</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-5">
          <input placeholder="Nombre tarea" value={tareaForm.nombre} onChange={e => setTareaForm({ ...tareaForm, nombre: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input placeholder="Responsable" value={tareaForm.responsable} onChange={e => setTareaForm({ ...tareaForm, responsable: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={tareaForm.fecha_inicio} onChange={e => setTareaForm({ ...tareaForm, fecha_inicio: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={tareaForm.fecha_fin} onChange={e => setTareaForm({ ...tareaForm, fecha_fin: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="proyectos" accion="crear"><button onClick={agregarTarea} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ Tarea</button></PermisoGate>
        </div>
        {detalle.tareas && detalle.tareas.length > 0 ? (
          <div className="space-y-2">
            {detalle.tareas.map((t: Tarea) => (
              <div key={t.id} className="flex items-center gap-3 rounded-lg border p-3">
                <div className="flex-1">
                  <div className="font-medium text-sm text-slate-800">{t.nombre}</div>
                  <div className="text-xs text-slate-500">{t.responsable || '-'} · {t.fecha_inicio || '-'} → {t.fecha_fin || '-'}</div>
                </div>
                <div className="w-32">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div className="h-full rounded-full bg-green-500 transition-all" style={{ width: `${t.avance}%` }} />
                  </div>
                </div>
                <span className="w-12 text-right text-xs font-bold">{t.avance}%</span>
                <PermisoGate modulo="proyectos" accion="editar">
                  <div className="flex gap-1">
                    <button onClick={() => actualizarTarea(t.id, 50)} className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-600">50%</button>
                    <button onClick={() => actualizarTarea(t.id, 100)} className="rounded bg-green-50 px-2 py-0.5 text-xs text-green-600">100%</button>
                  </div>
                </PermisoGate>
              </div>
            ))}
          </div>
        ) : <p className="text-sm text-slate-400">No hay tareas creadas</p>}
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Proyectos</h1>

      {resumen && (
        <div className="mb-6 grid gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-xs text-blue-600">Total Proyectos</p><p className="text-2xl font-bold text-blue-700">{resumen.total}</p>
          </div>
          <div className="rounded-xl border border-green-200 bg-green-50 p-4">
            <p className="text-xs text-green-600">Presupuesto Total</p><p className="text-xl font-bold text-green-700">{COP(resumen.totalPresupuesto)}</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs text-amber-600">Costo Real</p><p className="text-xl font-bold text-amber-700">{COP(resumen.totalCostoReal)}</p>
          </div>
          <div className="rounded-xl border border-purple-200 bg-purple-50 p-4">
            <p className="text-xs text-purple-600">En Curso</p><p className="text-2xl font-bold text-purple-700">{resumen.porEstado?.en_curso || 0}</p>
          </div>
        </div>
      )}

      <PermisoGate modulo="proyectos" accion="crear">
        <div className="mb-4 flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">{showForm ? 'Cancelar' : '+ Nuevo Proyecto'}</button>
        </div>
      </PermisoGate>

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Código</label><input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} placeholder="PROY-001" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium text-slate-600">Nombre</label><input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Cliente</label><input value={form.cliente_nombre} onChange={e => setForm({ ...form, cliente_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Fecha Inicio</label><input type="date" value={form.fecha_inicio} onChange={e => setForm({ ...form, fecha_inicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Fecha Fin Estimada</label><input type="date" value={form.fecha_fin_estimada} onChange={e => setForm({ ...form, fecha_fin_estimada: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Presupuesto</label><input type="number" value={form.presupuesto} onChange={e => setForm({ ...form, presupuesto: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Responsable</label><input value={form.responsable} onChange={e => setForm({ ...form, responsable: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">Descripción</label><textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
          </div>
          <div className="mt-4 flex justify-end"><button onClick={crear} disabled={loading || !form.codigo || !form.nombre || !form.fecha_inicio} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">Crear Proyecto</button></div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
            <tr><th className="px-4 py-3">Código</th><th className="px-4 py-3">Nombre</th><th className="px-4 py-3">Cliente</th><th className="px-4 py-3">Avance</th><th className="px-4 py-3 text-right">Presupuesto</th><th className="px-4 py-3">Estado</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {proyectos.map(p => (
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
            {proyectos.length === 0 && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">No hay proyectos</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
