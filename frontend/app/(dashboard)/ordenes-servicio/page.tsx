'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';

const COP = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

interface OS { id: string; consecutivo: string; cliente_nombre: string; activo_nombre: string; tipo_servicio: string; descripcion: string; fecha_inicio: string; fecha_fin: string; estado: string; prioridad: string; horas_estimadas: number; horas_reales: number; costo_total: number; responsable: string; horas?: any[]; repuestos?: any[] }

const estados = ['programada', 'en_ejecucion', 'completada', 'facturada', 'cancelada'];
const prioridades = ['baja', 'normal', 'alta', 'urgente'];
const tipos = ['mantenimiento', 'reparacion', 'inspeccion', 'instalacion'];

export default function OrdenesServicioPage() {
  const [ordenes, setOrdenes] = useState<OS[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [detalle, setDetalle] = useState<OS | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ cliente_nombre: '', activo_nombre: '', tipo_servicio: 'mantenimiento', descripcion: '', fecha_inicio: '', fecha_fin: '', prioridad: 'normal', responsable: '', horas_estimadas: 0, ubicacion: '' });
  const [horaForm, setHoraForm] = useState({ tecnico_nombre: '', fecha: '', horas: 0, tipo_hora: 'normal', valor_hora: 0, actividad: '' });
  const [repForm, setRepForm] = useState({ descripcion: '', cantidad: 1, costo_unitario: 0 });

  useEffect(() => { load(); }, []);

  const load = () => { api.get('/ordenes-servicio').then(r => setOrdenes(r.data)).catch(() => {}); };

  const crear = async () => {
    setLoading(true);
    try { await api.post('/ordenes-servicio', form); setShowForm(false); load(); } catch { /* */ }
    setLoading(false);
  };

  const verDetalle = async (id: string) => {
    const r = await api.get(`/ordenes-servicio/${id}`);
    setDetalle(r.data);
  };

  const cambiarEstado = async (id: string, estado: string) => {
    await api.post(`/ordenes-servicio/${id}/estado`, { estado });
    verDetalle(id); load();
  };

  const registrarHoras = async () => {
    if (!detalle) return;
    await api.post(`/ordenes-servicio/${detalle.id}/horas`, horaForm);
    setHoraForm({ tecnico_nombre: '', fecha: '', horas: 0, tipo_hora: 'normal', valor_hora: 0, actividad: '' });
    verDetalle(detalle.id); load();
  };

  const registrarRepuesto = async () => {
    if (!detalle) return;
    await api.post(`/ordenes-servicio/${detalle.id}/repuestos`, repForm);
    setRepForm({ descripcion: '', cantidad: 1, costo_unitario: 0 });
    verDetalle(detalle.id); load();
  };

  const colorEstado = (e: string) => {
    const c: Record<string, string> = { programada: 'bg-blue-100 text-blue-700', en_ejecucion: 'bg-amber-100 text-amber-700', completada: 'bg-green-100 text-green-700', facturada: 'bg-purple-100 text-purple-700', cancelada: 'bg-red-100 text-red-700' };
    return c[e] || 'bg-slate-100 text-slate-700';
  };

  const colorPrioridad = (p: string) => {
    const c: Record<string, string> = { baja: 'text-slate-500', normal: 'text-blue-600', alta: 'text-amber-600', urgente: 'text-red-600 font-bold' };
    return c[p] || '';
  };

  if (detalle) return (
    <div>
      <button onClick={() => setDetalle(null)} className="mb-4 text-sm text-blue-600 hover:underline">&larr; Volver</button>
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-slate-900">{detalle.consecutivo}</h2>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorEstado(detalle.estado)}`}>{detalle.estado}</span>
        </div>
        <div className="mb-4 grid gap-3 text-sm sm:grid-cols-3">
          <div><span className="text-slate-500">Cliente:</span> {detalle.cliente_nombre}</div>
          <div><span className="text-slate-500">Equipo:</span> {detalle.activo_nombre || '-'}</div>
          <div><span className="text-slate-500">Tipo:</span> <span className="capitalize">{detalle.tipo_servicio}</span></div>
          <div><span className="text-slate-500">Fecha Inicio:</span> {detalle.fecha_inicio}</div>
          <div><span className="text-slate-500">Fecha Fin:</span> {detalle.fecha_fin || '-'}</div>
          <div><span className="text-slate-500">Responsable:</span> {detalle.responsable || '-'}</div>
          <div><span className="text-slate-500">Horas Est.:</span> {detalle.horas_estimadas}h</div>
          <div><span className="text-slate-500">Horas Reales:</span> {detalle.horas_reales}h</div>
          <div><span className="text-slate-500">Costo Total:</span> <span className="font-bold text-green-700">{COP(Number(detalle.costo_total))}</span></div>
        </div>
        <p className="text-sm text-slate-600">{detalle.descripcion}</p>
        <PermisoGate modulo="ordenes-servicio" accion="editar">
          <div className="mt-4 flex gap-2">
            {detalle.estado === 'programada' && <button onClick={() => cambiarEstado(detalle.id, 'en_ejecucion')} className="rounded bg-amber-600 px-3 py-1 text-xs text-white">Iniciar</button>}
            {detalle.estado === 'en_ejecucion' && <button onClick={() => cambiarEstado(detalle.id, 'completada')} className="rounded bg-green-600 px-3 py-1 text-xs text-white">Completar</button>}
            {['programada', 'en_ejecucion'].includes(detalle.estado) && <button onClick={() => cambiarEstado(detalle.id, 'cancelada')} className="rounded bg-red-600 px-3 py-1 text-xs text-white">Cancelar</button>}
          </div>
        </PermisoGate>
      </div>

      {/* Horas */}
      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Control de Horas</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-6">
          <input placeholder="Técnico" value={horaForm.tecnico_nombre} onChange={e => setHoraForm({ ...horaForm, tecnico_nombre: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="date" value={horaForm.fecha} onChange={e => setHoraForm({ ...horaForm, fecha: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder="Horas" value={horaForm.horas} onChange={e => setHoraForm({ ...horaForm, horas: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <select value={horaForm.tipo_hora} onChange={e => setHoraForm({ ...horaForm, tipo_hora: e.target.value })} className="rounded border px-2 py-1 text-sm">
            <option value="normal">Normal</option><option value="extra_diurna">Extra Diurna</option><option value="extra_nocturna">Extra Nocturna</option><option value="dominical">Dominical</option>
          </select>
          <input type="number" placeholder="$/hora" value={horaForm.valor_hora} onChange={e => setHoraForm({ ...horaForm, valor_hora: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="ordenes-servicio" accion="editar"><button onClick={registrarHoras} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ Registrar</button></PermisoGate>
        </div>
        {detalle.horas && detalle.horas.length > 0 && (
          <table className="w-full text-sm min-w-[640px]">
            <thead className="text-left text-xs text-slate-500"><tr><th className="py-1">Técnico</th><th>Fecha</th><th className="text-right">Horas</th><th>Tipo</th><th className="text-right">Valor</th><th>Actividad</th></tr></thead>
            <tbody>{detalle.horas.map((h: any) => (
              <tr key={h.id}><td className="py-1">{h.tecnico_nombre}</td><td>{h.fecha}</td><td className="text-right">{h.horas}h</td><td className="capitalize">{h.tipo_hora}</td><td className="text-right">{COP(Number(h.horas) * Number(h.valor_hora))}</td><td>{h.actividad}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>

      {/* Repuestos */}
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="mb-3 text-lg font-semibold text-slate-800">Repuestos / Materiales</h3>
        <div className="mb-3 grid gap-2 sm:grid-cols-4">
          <input placeholder="Descripción" value={repForm.descripcion} onChange={e => setRepForm({ ...repForm, descripcion: e.target.value })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder="Cant." value={repForm.cantidad} onChange={e => setRepForm({ ...repForm, cantidad: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <input type="number" placeholder="Costo unit." value={repForm.costo_unitario} onChange={e => setRepForm({ ...repForm, costo_unitario: Number(e.target.value) })} className="rounded border px-2 py-1 text-sm" />
          <PermisoGate modulo="ordenes-servicio" accion="editar"><button onClick={registrarRepuesto} className="rounded bg-blue-600 px-3 py-1 text-sm text-white">+ Agregar</button></PermisoGate>
        </div>
        {detalle.repuestos && detalle.repuestos.length > 0 && (
          <table className="w-full text-sm min-w-[640px]">
            <thead className="text-left text-xs text-slate-500"><tr><th className="py-1">Descripción</th><th className="text-right">Cant.</th><th className="text-right">C. Unit.</th><th className="text-right">Subtotal</th></tr></thead>
            <tbody>{detalle.repuestos.map((r: any) => (
              <tr key={r.id}><td className="py-1">{r.descripcion}</td><td className="text-right">{r.cantidad}</td><td className="text-right">{COP(Number(r.costo_unitario))}</td><td className="text-right">{COP(Number(r.subtotal))}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Órdenes de Servicio</h1>

      <PermisoGate modulo="ordenes-servicio" accion="crear">
        <div className="mb-4 flex justify-end">
          <button onClick={() => setShowForm(!showForm)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            {showForm ? 'Cancelar' : '+ Nueva Orden'}
          </button>
        </div>
      </PermisoGate>

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Cliente</label><input value={form.cliente_nombre} onChange={e => setForm({ ...form, cliente_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Equipo</label><input value={form.activo_nombre} onChange={e => setForm({ ...form, activo_nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Tipo Servicio</label><select value={form.tipo_servicio} onChange={e => setForm({ ...form, tipo_servicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">{tipos.map(t => <option key={t} value={t}>{t}</option>)}</select></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">Descripción</label><textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Fecha Inicio</label><input type="date" value={form.fecha_inicio} onChange={e => setForm({ ...form, fecha_inicio: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Fecha Fin Estimada</label><input type="date" value={form.fecha_fin} onChange={e => setForm({ ...form, fecha_fin: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Prioridad</label><select value={form.prioridad} onChange={e => setForm({ ...form, prioridad: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm">{prioridades.map(p => <option key={p} value={p}>{p}</option>)}</select></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Responsable</label><input value={form.responsable} onChange={e => setForm({ ...form, responsable: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Ubicación</label><input value={form.ubicacion} onChange={e => setForm({ ...form, ubicacion: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Horas Estimadas</label><input type="number" value={form.horas_estimadas} onChange={e => setForm({ ...form, horas_estimadas: Number(e.target.value) })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
          </div>
          <div className="mt-4 flex justify-end"><button onClick={crear} disabled={loading || !form.descripcion || !form.fecha_inicio} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">Crear Orden</button></div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500 sticky top-0 z-10">
            <tr><th className="px-4 py-3">Consec.</th><th className="px-4 py-3">Cliente</th><th className="px-4 py-3">Tipo</th><th className="px-4 py-3">Inicio</th><th className="px-4 py-3">Prioridad</th><th className="px-4 py-3 text-right">Horas</th><th className="px-4 py-3 text-right">Costo</th><th className="px-4 py-3">Estado</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ordenes.map(o => (
              <tr key={o.id} className="cursor-pointer hover:bg-slate-50" onClick={() => verDetalle(o.id)}>
                <td className="px-4 py-3 font-mono font-medium">{o.consecutivo}</td>
                <td className="px-4 py-3">{o.cliente_nombre || '-'}</td>
                <td className="px-4 py-3 capitalize">{o.tipo_servicio}</td>
                <td className="px-4 py-3">{o.fecha_inicio}</td>
                <td className={`px-4 py-3 capitalize ${colorPrioridad(o.prioridad)}`}>{o.prioridad}</td>
                <td className="px-4 py-3 text-right">{o.horas_reales}/{o.horas_estimadas}h</td>
                <td className="px-4 py-3 text-right font-bold">{COP(Number(o.costo_total))}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${colorEstado(o.estado)}`}>{o.estado}</span></td>
              </tr>
            ))}
            {ordenes.length === 0 && <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400">No hay órdenes de servicio</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
