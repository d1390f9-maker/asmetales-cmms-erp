'use client';

import { useState, useEffect } from 'react';
import { Timer, Plus, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function SlaPage() {
  const [slas, setSlas] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ nombre: '', tipo_servicio: '', tiempo_respuesta_horas: 4, tiempo_resolucion_horas: 24, objetivo_cumplimiento: 95 });

  const { t } = useTranslation();
  const load = () => {
    api.get('/sla').then(r => setSlas(r.data)).catch(() => {});
    api.get('/sla/dashboard').then(r => setDashboard(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/sla', form);
    setShowModal(false);
    setForm({ nombre: '', tipo_servicio: '', tiempo_respuesta_horas: 4, tiempo_resolucion_horas: 24, objetivo_cumplimiento: 95 });
    load();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Acuerdos de Nivel de Servicio</h1>
          <p className="text-sm text-slate-500">Define y monitorea los SLAs con tus clientes</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo SLA
        </button>
      </div>

      {dashboard?.slas && dashboard.slas.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {dashboard.slas.map((s: any) => {
            const respColor = s.cumplimiento_respuesta >= s.objetivo ? 'text-green-600' : 'text-red-600';
            const resColor = s.cumplimiento_resolucion >= s.objetivo ? 'text-green-600' : 'text-red-600';
            return (
              <div key={s.sla_id} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-semibold text-slate-700">{s.nombre}</h3>
                <p className="mb-3 text-xs text-slate-400">Objetivo: {s.objetivo}% · {s.total_incidentes} incidentes</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Respuesta</span>
                    <span className={`font-bold ${respColor}`}>{s.cumplimiento_respuesta}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${s.cumplimiento_respuesta >= s.objetivo ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${Math.min(s.cumplimiento_respuesta, 100)}%` }} />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Resolución</span>
                    <span className={`font-bold ${resColor}`}>{s.cumplimiento_resolucion}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div className={`h-full rounded-full ${s.cumplimiento_resolucion >= s.objetivo ? 'bg-green-500' : 'bg-red-500'}`} style={{ width: `${Math.min(s.cumplimiento_resolucion, 100)}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-700">Definiciones SLA</h2>
        </div>
        {slas.length === 0 ? (
          <div className="py-12 text-center">
            <Timer size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">Sin SLAs configurados</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                  <th className="px-5 py-3">{t('common.name', t('common.name', 'Nombre'))}</th>
                  <th className="px-3 py-3">Tipo Servicio</th>
                  <th className="px-3 py-3 text-right">Respuesta (h)</th>
                  <th className="px-3 py-3 text-right">Resolución (h)</th>
                  <th className="px-3 py-3 text-right">Objetivo</th>
                  <th className="px-3 py-3">{t('common.status', t('common.status', 'Estado'))}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {slas.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-700">{s.nombre}</td>
                    <td className="px-3 py-3 text-slate-600">{s.tipo_servicio || '-'}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{s.tiempo_respuesta_horas}h</td>
                    <td className="px-3 py-3 text-right text-slate-600">{s.tiempo_resolucion_horas}h</td>
                    <td className="px-3 py-3 text-right text-slate-600">{s.objetivo_cumplimiento}%</td>
                    <td className="px-3 py-3">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${s.estado === 'activo' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                        {s.estado}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nuevo SLA</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre del SLA" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input value={form.tipo_servicio} onChange={e => setForm({ ...form, tipo_servicio: e.target.value })} placeholder="Tipo de servicio (ej: mantenimiento)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-500">Respuesta (h)</label>
                  <input type="number" value={form.tiempo_respuesta_horas} onChange={e => setForm({ ...form, tiempo_respuesta_horas: parseInt(e.target.value) || 4 })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Resolución (h)</label>
                  <input type="number" value={form.tiempo_resolucion_horas} onChange={e => setForm({ ...form, tiempo_resolucion_horas: parseInt(e.target.value) || 24 })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-slate-500">Objetivo (%)</label>
                  <input type="number" value={form.objetivo_cumplimiento} onChange={e => setForm({ ...form, objetivo_cumplimiento: parseInt(e.target.value) || 95 })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                </div>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.nombre} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('common.create', t('common.create', 'Crear'))}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
