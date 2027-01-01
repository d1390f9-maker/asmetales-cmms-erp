'use client';

import { useState, useEffect } from 'react';
import { Workflow, Plus, Trash2, Play, Pause, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

const TRIGGER_EVENTS = [
  { value: 'crear', label: 'Al crear' },
  { value: 'actualizar', label: 'Al actualizar' },
  { value: 'cambiar_estado', label: 'Al cambiar estado' },
  { value: 'vencer', label: 'Al vencer' },
];

const ENTIDADES = [
  'ordenes_trabajo', 'activos_cmms', 'facturas', 'cotizaciones',
  'ordenes_servicio', 'clientes', 'planes_mantenimiento',
];

const ACCION_TIPOS = [
  { value: 'notificar', label: 'Enviar notificación' },
  { value: 'cambiar_estado', label: 'Cambiar estado' },
  { value: 'asignar', label: 'Asignar a usuario' },
  { value: 'crear_tarea', label: 'Crear tarea' },
  { value: 'enviar_email', label: 'Enviar email' },
];

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    nombre: '', descripcion: '', trigger_entidad: 'ordenes_trabajo',
    trigger_evento: 'crear', condiciones: [] as any[], acciones: [] as any[],
  });

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/workflows').then(r => setWorkflows(r.data)).catch(() => {});
  }, []);

  const create = async () => {
    const r = await api.post('/workflows', form);
    setWorkflows([r.data, ...workflows]);
    setShowModal(false);
  };

  const toggle = async (id: number, activo: boolean) => {
    await api.put(`/workflows/${id}`, { activo: !activo });
    setWorkflows(workflows.map(w => w.id === id ? { ...w, activo: !activo } : w));
  };

  const remove = async (id: number) => {
    await api.delete(`/workflows/${id}`);
    setWorkflows(workflows.filter(w => w.id !== id));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Automatizaciones</h1>
          <p className="text-sm text-slate-500">Flujos de trabajo automatizados por eventos</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo Workflow
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {workflows.length === 0 ? (
          <div className="col-span-2 rounded-xl border border-slate-200 bg-white py-12 text-center">
            <Workflow size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">Sin automatizaciones</p>
            <p className="text-xs text-slate-400 mt-1">Crea flujos que se ejecuten automáticamente</p>
          </div>
        ) : workflows.map(w => (
          <div key={w.id} className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <div className={`h-2.5 w-2.5 rounded-full ${w.activo ? 'bg-green-500' : 'bg-slate-300'}`} />
                  <h3 className="text-sm font-semibold text-slate-700">{w.nombre}</h3>
                </div>
                {w.descripcion && <p className="mt-1 text-xs text-slate-400">{w.descripcion}</p>}
              </div>
              <div className="flex gap-1">
                <button onClick={() => toggle(w.id, w.activo)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100">
                  {w.activo ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button onClick={() => remove(w.id)} className="rounded p-1.5 text-slate-400 hover:text-red-500">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-xs">
              <span className="rounded bg-blue-50 px-2 py-1 text-blue-600">{w.trigger_entidad}</span>
              <span className="rounded bg-amber-50 px-2 py-1 text-amber-600">{w.trigger_evento}</span>
              <span className="rounded bg-slate-100 px-2 py-1 text-slate-500">{w.ejecuciones || 0} ejecuciones</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nuevo Workflow</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción (opcional)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.trigger_entidad} onChange={e => setForm({ ...form, trigger_entidad: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {ENTIDADES.map(e => <option key={e} value={e}>{e.replace(/_/g, ' ')}</option>)}
                </select>
                <select value={form.trigger_evento} onChange={e => setForm({ ...form, trigger_evento: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {TRIGGER_EVENTS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                </select>
              </div>
              <p className="text-xs text-slate-400">Las condiciones y acciones detalladas se configuran después de crear</p>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={create} disabled={!form.nombre} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('common.create', 'Crear')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
