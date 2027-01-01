'use client';

import { useState, useEffect } from 'react';
import { CalendarClock, Plus, Trash2, Play, Pause, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

const MODULOS = [
  { value: 'activos', label: 'Activos' },
  { value: 'ordenes_trabajo', label: 'Órdenes de Trabajo' },
  { value: 'inventario', label: 'Inventario' },
  { value: 'facturas', label: 'Facturación' },
  { value: 'clientes', label: 'Clientes' },
  { value: 'ordenes_servicio', label: 'Órdenes de Servicio' },
  { value: 'empleados', label: 'Empleados' },
  { value: 'planes_pm', label: 'Planes PM' },
];

const FRECUENCIAS = [
  { value: 'diario', label: 'Diario' },
  { value: 'semanal', label: 'Semanal' },
  { value: 'quincenal', label: 'Quincenal' },
  { value: 'mensual', label: 'Mensual' },
];

export default function ReportesProgramadosPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ nombre: '', modulo: 'activos', formato: 'csv', frecuencia: 'semanal', email_destino: '' });

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/scheduled-reports').then(r => setReports(r.data)).catch(() => {});
  }, []);

  const create = async () => {
    const r = await api.post('/scheduled-reports', form);
    setReports([r.data, ...reports]);
    setShowModal(false);
    setForm({ nombre: '', modulo: 'activos', formato: 'csv', frecuencia: 'semanal', email_destino: '' });
  };

  const toggle = async (id: number, activo: boolean) => {
    await api.put(`/scheduled-reports/${id}`, { activo: !activo });
    setReports(reports.map(r => r.id === id ? { ...r, activo: !activo } : r));
  };

  const remove = async (id: number) => {
    await api.delete(`/scheduled-reports/${id}`);
    setReports(reports.filter(r => r.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reportes Programados</h1>
          <p className="text-sm text-slate-500">Automatiza la generación de reportes periódicos</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo Reporte
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        {reports.length === 0 ? (
          <div className="py-12 text-center">
            <CalendarClock size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">Sin reportes programados</p>
            <p className="text-xs text-slate-400 mt-1">Crea uno para recibir informes automáticos</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {reports.map(r => (
              <div key={r.id} className="flex items-center gap-4 px-5 py-4">
                <div className={`h-2.5 w-2.5 rounded-full ${r.activo ? 'bg-green-500' : 'bg-slate-300'}`} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700">{r.nombre}</p>
                  <p className="text-xs text-slate-400">
                    {MODULOS.find(m => m.value === r.modulo)?.label} · {r.formato.toUpperCase()} · {r.frecuencia}
                    {r.email_destino && ` · ${r.email_destino}`}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  {r.ejecuciones_totales > 0 && <span>{r.ejecuciones_totales} ejecuciones</span>}
                </div>
                <button onClick={() => toggle(r.id, r.activo)} className="rounded p-1.5 text-slate-400 hover:bg-slate-100">
                  {r.activo ? <Pause size={14} /> : <Play size={14} />}
                </button>
                <button onClick={() => remove(r.id)} className="rounded p-1.5 text-slate-400 hover:text-red-500">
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
              <h2 className="text-lg font-semibold text-slate-800">Nuevo Reporte Programado</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre del reporte" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <select value={form.modulo} onChange={e => setForm({ ...form, modulo: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                {MODULOS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.formato} onChange={e => setForm({ ...form, formato: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option value="csv">CSV</option>
                  <option value="excel">Excel</option>
                  <option value="pdf">PDF</option>
                </select>
                <select value={form.frecuencia} onChange={e => setForm({ ...form, frecuencia: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {FRECUENCIAS.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
                </select>
              </div>
              <input value={form.email_destino} onChange={e => setForm({ ...form, email_destino: e.target.value })} placeholder="Email destino (opcional)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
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
