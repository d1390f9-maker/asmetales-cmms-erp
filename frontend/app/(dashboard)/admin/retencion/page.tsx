'use client';

import { useState, useEffect } from 'react';
import { Shield, Plus, Trash2, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

const ENTIDADES = [
  'audit_log', 'activity_timeline', 'comments', 'attachments',
  'user_sessions', 'ordenes_trabajo', 'ordenes_servicio', 'facturas',
  'cotizaciones', 'backups', 'notificaciones',
];

export default function RetencionPage() {
  const [policies, setPolicies] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ entidad: 'audit_log', dias_retencion: 365, auto_eliminar: false, archivar_antes: true });

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/data-retention').then(r => setPolicies(r.data)).catch(() => {});
  }, []);

  const create = async () => {
    const r = await api.post('/data-retention', form);
    setPolicies([...policies, r.data]);
    setShowModal(false);
  };

  const toggleActive = async (id: number, activa: boolean) => {
    await api.put(`/data-retention/${id}`, { activa: !activa });
    setPolicies(policies.map(p => p.id === id ? { ...p, activa: !activa } : p));
  };

  const remove = async (id: number) => {
    await api.delete(`/data-retention/${id}`);
    setPolicies(policies.filter(p => p.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Retención de Datos</h1>
          <p className="text-sm text-slate-500">Configura cuánto tiempo se conservan los datos por entidad</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nueva Política
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        {policies.length === 0 ? (
          <div className="py-12 text-center">
            <Shield size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">Sin políticas configuradas</p>
            <p className="text-xs text-slate-400 mt-1">Los datos se conservan indefinidamente</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {policies.map(p => (
              <div key={p.id} className="flex items-center gap-4 px-5 py-4">
                <div className={`h-2.5 w-2.5 rounded-full ${p.activa ? 'bg-green-500' : 'bg-slate-300'}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700">{p.entidad}</p>
                  <p className="text-xs text-slate-400">
                    {p.dias_retencion} días · {p.auto_eliminar ? 'Auto-eliminar' : 'Manual'} · {p.archivar_antes ? 'Con archivo' : 'Sin archivo'}
                    {p.registros_eliminados > 0 && ` · ${p.registros_eliminados} eliminados`}
                  </p>
                </div>
                <button onClick={() => toggleActive(p.id, p.activa)} className={`rounded px-2 py-1 text-xs font-medium ${p.activa ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                  {p.activa ? t('common.active_f', 'Activa') : 'Pausada'}
                </button>
                <button onClick={() => remove(p.id)} className="rounded p-1.5 text-slate-400 hover:text-red-500">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nueva Política de Retención</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <select value={form.entidad} onChange={e => setForm({ ...form, entidad: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                {ENTIDADES.map(e => <option key={e} value={e}>{e.replace(/_/g, ' ')}</option>)}
              </select>
              <div>
                <label className="text-xs text-slate-500">Días de retención</label>
                <input type="number" value={form.dias_retencion} onChange={e => setForm({ ...form, dias_retencion: parseInt(e.target.value) || 365 })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={form.auto_eliminar} onChange={e => setForm({ ...form, auto_eliminar: e.target.checked })} className="rounded" />
                Eliminar automáticamente
              </label>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={form.archivar_antes} onChange={e => setForm({ ...form, archivar_antes: e.target.checked })} className="rounded" />
                Archivar antes de eliminar
              </label>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">{t('common.create', t('common.create', 'Crear'))}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
