'use client';

import { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function AnnouncementsPage() {
  const [items, setItems] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ titulo: '', contenido: '', tipo: 'info', es_global: false, expira: '' });

  const { t } = useTranslation();
  const load = () => api.get('/announcements').then(r => setItems(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/announcements', { ...form, expira: form.expira || undefined });
    setShowModal(false);
    setForm({ titulo: '', contenido: '', tipo: 'info', es_global: false, expira: '' });
    load();
  };

  const remove = async (id: number) => { await api.delete(`/announcements/${id}`); load(); };

  const badgeColor: Record<string, string> = {
    info: 'bg-blue-100 text-blue-700',
    warning: 'bg-amber-100 text-amber-700',
    critical: 'bg-red-100 text-red-700',
    success: 'bg-green-100 text-green-700',
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Comunicados</h1>
          <p className="text-sm text-slate-500">Avisos y notificaciones para la organización</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo Comunicado
        </button>
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
          <Bell size={40} className="mx-auto mb-3 text-slate-300" />
          <p className="text-sm text-slate-500">Sin comunicados</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(a => (
            <div key={a.id} className={`rounded-xl border bg-white p-5 ${a.tipo === 'critical' ? 'border-red-200' : 'border-slate-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColor[a.tipo] || badgeColor.info}`}>{a.tipo}</span>
                  <h3 className="text-sm font-semibold text-slate-700">{a.titulo}</h3>
                  {a.es_global && <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs font-medium text-purple-700">Global</span>}
                </div>
                <button onClick={() => remove(a.id)} className="text-slate-300 hover:text-red-500"><Trash2 size={14} /></button>
              </div>
              <p className="mt-2 text-sm text-slate-600">{a.contenido}</p>
              <div className="mt-3 flex gap-4 text-xs text-slate-400">
                <span>{a.autor}</span>
                <span>{new Date(a.created_at).toLocaleDateString()}</span>
                {a.expira && <span>Expira: {new Date(a.expira).toLocaleDateString()}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nuevo Comunicado</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} placeholder="Título" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <textarea value={form.contenido} onChange={e => setForm({ ...form, contenido: e.target.value })} placeholder="Contenido del comunicado..." rows={4} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option value="info">Informativo</option>
                  <option value="warning">Advertencia</option>
                  <option value="critical">Crítico</option>
                  <option value="success">Éxito</option>
                </select>
                <input type="date" value={form.expira} onChange={e => setForm({ ...form, expira: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={form.es_global} onChange={e => setForm({ ...form, es_global: e.target.checked })} className="rounded border-slate-300" />
                Comunicado global (todas las empresas)
              </label>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.titulo || !form.contenido} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">Publicar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
