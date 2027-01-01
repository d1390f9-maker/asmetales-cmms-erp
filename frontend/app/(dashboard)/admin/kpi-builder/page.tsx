'use client';

import { useState, useEffect } from 'react';
import { Gauge, Plus, Trash2, X, BarChart2, TrendingUp } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function KpiBuilderPage() {
  const [kpis, setKpis] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [tab, setTab] = useState<'dashboard' | 'definitions'>('dashboard');
  const [form, setForm] = useState({ nombre: '', descripcion: '', modulo: '', metrica: '', agregacion: 'sum', meta: 0, unidad: 'unidad', color: '#3b82f6' });

  const { t } = useTranslation();
  const load = () => {
    api.get('/kpis').then(r => setKpis(r.data)).catch(() => {});
    api.get('/kpis/dashboard').then(r => setDashboard(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/kpis', form);
    setShowModal(false);
    setForm({ nombre: '', descripcion: '', modulo: '', metrica: '', agregacion: 'sum', meta: 0, unidad: 'unidad', color: '#3b82f6' });
    load();
  };

  const remove = async (id: number) => {
    await api.delete(`/kpis/${id}`);
    load();
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('kpi_builder.title', 'Constructor de KPIs')}</h1>
          <p className="text-sm text-slate-500">{t('kpi_builder.subtitle', 'Define y monitorea indicadores clave de rendimiento')}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> {t('kpi_builder.new_kpi', 'Nuevo KPI')}
        </button>
      </div>

      <div className="flex gap-2">
        <button onClick={() => setTab('dashboard')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}>{t('kpi_builder.dashboard_tab', 'Dashboard')}</button>
        <button onClick={() => setTab('definitions')} className={`rounded-lg px-4 py-2 text-sm font-medium ${tab === 'definitions' ? 'bg-blue-50 text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}>{t('kpi_builder.definitions_tab', 'Definiciones')}</button>
      </div>

      {tab === 'dashboard' ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dashboard.length === 0 ? (
            <div className="col-span-3 rounded-xl border border-slate-200 bg-white py-12 text-center">
              <Gauge size={40} className="mx-auto mb-3 text-slate-300" />
              <p className="text-sm text-slate-500">{t('kpi_builder.no_active_kpis', 'Sin KPIs activos')}</p>
            </div>
          ) : dashboard.map(k => (
            <div key={k.id} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: k.color }} />
                  <h3 className="text-sm font-semibold text-slate-700">{k.nombre}</h3>
                </div>
                <span className="text-xs text-slate-400">{k.modulo}</span>
              </div>
              <div className="mt-4">
                <span className="text-3xl font-bold text-slate-800">{Number(k.valor_actual).toLocaleString()}</span>
                <span className="ml-1 text-sm text-slate-400">{k.unidad}</span>
              </div>
              {k.meta && (
                <div className="mt-3">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Meta: {Number(k.meta).toLocaleString()}</span>
                    <span>{k.cumplimiento}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(k.cumplimiento, 100)}%`, backgroundColor: k.color }} />
                  </div>
                </div>
              )}
              {k.ultimo_periodo && <p className="mt-2 text-xs text-slate-400">Último: {k.ultimo_periodo}</p>}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">{t('common.name', 'Nombre')}</th>
                <th className="px-4 py-3 text-left">{t('kpi_builder.module', 'Módulo')}</th>
                <th className="px-4 py-3 text-left">{t('kpi_builder.metric', 'Métrica')}</th>
                <th className="px-4 py-3 text-left">{t('kpi_builder.aggregation', 'Agregación')}</th>
                <th className="px-4 py-3 text-right">{t('kpi_builder.goal', 'Meta')}</th>
                <th className="px-4 py-3 text-center">{t('common.status', 'Estado')}</th>
                <th className="px-4 py-3 text-center">{t('common.actions', 'Acción')}</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map(k => (
                <tr key={k.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="flex items-center gap-2 px-4 py-3"><div className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: k.color }} />{k.nombre}</td>
                  <td className="px-4 py-3 text-slate-500">{k.modulo}</td>
                  <td className="px-4 py-3 text-slate-500">{k.metrica}</td>
                  <td className="px-4 py-3 text-slate-500">{k.agregacion}</td>
                  <td className="px-4 py-3 text-right">{k.meta ? Number(k.meta).toLocaleString() : '–'}</td>
                  <td className="px-4 py-3 text-center"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${k.activo ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{k.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}</span></td>
                  <td className="px-4 py-3 text-center"><button onClick={() => remove(k.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={14} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">{t('kpi_builder.new_kpi', 'Nuevo KPI')}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre del KPI" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <input value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input value={form.modulo} onChange={e => setForm({ ...form, modulo: e.target.value })} placeholder="Módulo (ej: ordenes_trabajo)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <input value={form.metrica} onChange={e => setForm({ ...form, metrica: e.target.value })} placeholder="Métrica (ej: completadas)" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <select value={form.agregacion} onChange={e => setForm({ ...form, agregacion: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option value="sum">Suma</option>
                  <option value="avg">Promedio</option>
                  <option value="count">Conteo</option>
                  <option value="max">Máximo</option>
                  <option value="min">Mínimo</option>
                </select>
                <input type="number" value={form.meta} onChange={e => setForm({ ...form, meta: parseFloat(e.target.value) })} placeholder="Meta" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
                <input value={form.unidad} onChange={e => setForm({ ...form, unidad: e.target.value })} placeholder="Unidad" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <div className="flex items-center gap-2">
                <label className="text-sm text-slate-600">Color:</label>
                <input type="color" value={form.color} onChange={e => setForm({ ...form, color: e.target.value })} className="h-8 w-10 rounded border border-slate-200" />
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
              <button onClick={create} disabled={!form.nombre || !form.modulo || !form.metrica} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('kpi_builder.create_kpi', 'Crear KPI')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
