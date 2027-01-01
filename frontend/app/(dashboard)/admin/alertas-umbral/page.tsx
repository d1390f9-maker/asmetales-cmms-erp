'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, Plus, Trash2, X, Bell } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

const METRICAS = [
  { value: 'ordenes_vencidas', label: 'OTs Vencidas' },
  { value: 'cartera_vencida', label: 'Cartera Vencida (%)' },
  { value: 'inventario_bajo', label: 'Productos bajo stock mínimo' },
  { value: 'facturas_pendientes', label: 'Facturas sin pagar (días)' },
  { value: 'uso_almacenamiento', label: 'Almacenamiento usado (%)' },
  { value: 'usuarios_activos', label: 'Usuarios activos' },
  { value: 'tasa_fallas', label: 'Tasa de fallas (%)' },
  { value: 'costo_mantenimiento', label: 'Costo mantenimiento mensual' },
];

const OPERADORES = [
  { value: '>', label: 'Mayor que' },
  { value: '>=', label: 'Mayor o igual' },
  { value: '<', label: 'Menor que' },
  { value: '<=', label: 'Menor o igual' },
  { value: '==', label: 'Igual a' },
];

const SEVERIDADES = [
  { value: 'baja', label: 'Baja', color: 'bg-blue-100 text-blue-700' },
  { value: 'media', label: 'Media', color: 'bg-amber-100 text-amber-700' },
  { value: 'alta', label: 'Alta', color: 'bg-orange-100 text-orange-700' },
  { value: 'critica', label: 'Crítica', color: 'bg-red-100 text-red-700' },
];

export default function AlertasUmbralPage() {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ nombre: '', metrica: 'ordenes_vencidas', operador: '>', valor_umbral: 0, severidad: 'media', notificar_a: [] as string[] });

  const { t } = useTranslation();
  const load = () => {
    api.get('/threshold-alerts').then(r => setAlerts(r.data)).catch(() => {});
    api.get('/threshold-alerts/dashboard').then(r => setDashboard(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/threshold-alerts', form);
    setShowModal(false);
    load();
  };

  const remove = async (id: number) => {
    await api.delete(`/threshold-alerts/${id}`);
    load();
  };

  const getSeveridadStyle = (s: string) => SEVERIDADES.find(sv => sv.value === s)?.color || 'bg-slate-100 text-slate-500';

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{t('alertas_umbral.title', 'Alertas por Umbral')}</h1>
          <p className="text-sm text-slate-500">{t('alertas_umbral.subtitle', 'Monitorea métricas y recibe alertas al cruzar límites')}</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> {t('alertas_umbral.new_alert', 'Nueva Alerta')}
        </button>
      </div>

      {dashboard && (
        <div className="grid grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4 text-center">
            <p className="text-2xl font-bold text-slate-800">{dashboard.total_activas}</p>
            <p className="text-xs text-slate-500">{t('alertas_umbral.active_alerts', 'Alertas activas')}</p>
          </div>
          <div className="rounded-xl border border-red-100 bg-red-50 p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{dashboard.criticas}</p>
            <p className="text-xs text-red-500">{t('alertas_umbral.critical', 'Críticas')}</p>
          </div>
          <div className="rounded-xl border border-amber-100 bg-amber-50 p-4 text-center">
            <p className="text-2xl font-bold text-amber-600">{dashboard.disparadas_hoy}</p>
            <p className="text-xs text-amber-500">{t('alertas_umbral.triggered_today', 'Disparadas hoy')}</p>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white">
        {alerts.length === 0 ? (
          <div className="py-12 text-center">
            <Bell size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">{t('alertas_umbral.no_alerts', 'Sin alertas configuradas')}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {alerts.map(a => (
              <div key={a.id} className="flex items-center gap-4 px-5 py-4">
                <AlertTriangle size={18} className={a.severidad === 'critica' ? 'text-red-500' : a.severidad === 'alta' ? 'text-orange-500' : 'text-amber-500'} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700">{a.nombre}</p>
                  <p className="text-xs text-slate-400">
                    {METRICAS.find(m => m.value === a.metrica)?.label} {a.operador} {a.valor_umbral}
                    {a.veces_disparada > 0 && ` · ${a.veces_disparada} veces`}
                  </p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${getSeveridadStyle(a.severidad)}`}>
                  {a.severidad}
                </span>
                <button onClick={() => remove(a.id)} className="rounded p-1.5 text-slate-400 hover:text-red-500">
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
              <h2 className="text-lg font-semibold text-slate-800">{t('alertas_umbral.new_alert', 'Nueva Alerta')}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder={t('alertas_umbral.alert_name_placeholder', 'Nombre de la alerta')} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <select value={form.metrica} onChange={e => setForm({ ...form, metrica: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                {METRICAS.map(m => <option key={m.value} value={m.value}>{m.label}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.operador} onChange={e => setForm({ ...form, operador: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {OPERADORES.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <input type="number" value={form.valor_umbral} onChange={e => setForm({ ...form, valor_umbral: parseFloat(e.target.value) || 0 })} placeholder="Valor" className="rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              </div>
              <select value={form.severidad} onChange={e => setForm({ ...form, severidad: e.target.value })} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                {SEVERIDADES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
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
