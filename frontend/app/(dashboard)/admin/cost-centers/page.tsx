'use client';

import { useState, useEffect } from 'react';
import { DollarSign, Plus, Trash2, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function CostCentersPage() {
  const [centers, setCenters] = useState<any[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ codigo: '', nombre: '', descripcion: '', presupuesto: 0 });

  const { t } = useTranslation();
  const load = () => {
    api.get('/cost-centers').then(r => setCenters(r.data)).catch(() => {});
    api.get('/cost-centers/summary').then(r => setSummary(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/cost-centers', form);
    setShowModal(false);
    setForm({ codigo: '', nombre: '', descripcion: '', presupuesto: 0 });
    load();
  };

  const remove = async (id: number) => { await api.delete(`/cost-centers/${id}`); load(); };

  const fmt = (n: number) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n);

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('cost_centers.title', 'Centros de Costo')}</h1>
          <p className="text-sm text-slate-500">{t('cost_centers.subtitle', 'Presupuesto y ejecución por centro')}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> {t('cost_centers.new_center', 'Nuevo Centro')}
        </button>
      </div>

      {summary && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-400">{t('cost_centers.active_centers', 'Centros Activos')}</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{summary.total_centros}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-400">{t('cost_centers.total_budget', 'Presupuesto Total')}</p>
            <p className="mt-1 text-2xl font-bold text-blue-600">{fmt(summary.total_presupuesto)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-400">{t('cost_centers.executed', 'Ejecutado')}</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">{fmt(summary.total_ejecutado)}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-400">{t('cost_centers.execution_pct', '% Ejecución')}</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{summary.porcentaje_ejecucion}%</p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white">
        <table className="w-full text-sm">
          <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3 text-left">{t('common.code', 'Código')}</th>
              <th className="px-4 py-3 text-left">{t('common.name', 'Nombre')}</th>
              <th className="px-4 py-3 text-right">{t('cost_centers.budget', 'Presupuesto')}</th>
              <th className="px-4 py-3 text-right">{t('cost_centers.executed', 'Ejecutado')}</th>
              <th className="px-4 py-3 text-center">%</th>
              <th className="px-4 py-3 text-center">{t('common.actions', 'Acción')}</th>
            </tr>
          </thead>
          <tbody>
            {centers.length === 0 ? (
              <tr><td colSpan={6} className="py-12 text-center text-slate-400"><DollarSign size={32} className="mx-auto mb-2 text-slate-300" />{t('cost_centers.no_centers', 'Sin centros de costo')}</td></tr>
            ) : centers.map(c => {
              const pct = Number(c.presupuesto) ? Math.round((Number(c.ejecutado) / Number(c.presupuesto)) * 100) : 0;
              return (
                <tr key={c.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs text-slate-600">{c.codigo}</td>
                  <td className="px-4 py-3 font-medium text-slate-700">{c.nombre}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{fmt(Number(c.presupuesto))}</td>
                  <td className="px-4 py-3 text-right text-slate-600">{fmt(Number(c.ejecutado))}</td>
                  <td className="px-4 py-3">
                    <div className="mx-auto w-16">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : 'bg-green-500'}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                      </div>
                      <p className="mt-0.5 text-center text-[10px] text-slate-400">{pct}%</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center"><button onClick={() => remove(c.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={14} /></button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">{t('cost_centers.new_cost_center', 'Nuevo Centro de Costo')}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} placeholder="Código (ej: CC-001)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre" className="col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <input value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción (opcional)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input type="number" value={form.presupuesto} onChange={e => setForm({ ...form, presupuesto: parseFloat(e.target.value) })} placeholder="Presupuesto" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={create} disabled={!form.codigo || !form.nombre} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('cost_centers.create_center', 'Crear Centro')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
