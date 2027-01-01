'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { AlertCircle, TrendingUp, Gauge, CheckCircle2 } from 'lucide-react';

export default function PredictivoPage() {
  const { t } = useTranslation();
  const [dashboard, setDashboard] = useState<any>(null);
  const [alertas, setAlertas] = useState<any[]>([]);
  const [tab, setTab] = useState<'alertas' | 'mediciones'>('alertas');
  const [loading, setLoading] = useState(true);

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [d, a] = await Promise.all([api.get('/predictivo/dashboard'), api.get('/predictivo/alertas')]);
      setDashboard(d.data);
      setAlertas(a.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  const resolverAlerta = async (id: string) => {
    try { await api.put(`/predictivo/alertas/${id}/resolver`); cargar(); }
    catch (e) { console.error(e); }
  };

  if (loading) return <div className="p-6 text-center">{t('common.loading', 'Cargando...')}</div>;

  const alertasActivas = alertas.filter((a: any) => a.estado === 'activa');
  const ultimasMediciones = dashboard?.ultimas_mediciones || [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{t('predictivo.title', 'Mantenimiento Predictivo')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><AlertCircle className="h-4 w-4 text-red-500" />{t('predictivo.activeAlerts', 'Alertas Activas')}</p>
          <p className="text-2xl font-bold text-red-600">{alertasActivas.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><Gauge className="h-4 w-4" />{t('predictivo.measurementTypes', 'Tipos Medición')}</p>
          <p className="text-2xl font-bold">{dashboard?.tipos_medicion?.length || 0}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><TrendingUp className="h-4 w-4" />{t('predictivo.totalMeasurements', 'Mediciones')}</p>
          <p className="text-2xl font-bold">{ultimasMediciones.length}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-green-500" />{t('predictivo.resolved', 'Resueltas')}</p>
          <p className="text-2xl font-bold text-green-600">{alertas.filter((a: any) => a.estado === 'resuelta').length}</p>
        </div>
      </div>

      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setTab('alertas')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'alertas' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('predictivo.alertsTab', 'Alertas')}</button>
        <button onClick={() => setTab('mediciones')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'mediciones' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('predictivo.measurementsTab', 'Mediciones')}</button>
      </div>

      {tab === 'alertas' && (
        <div className="space-y-3">
          {alertasActivas.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 rounded-lg p-8 text-center text-slate-400">{t('predictivo.noAlerts', 'Sin alertas activas')}</div>
          ) : alertasActivas.map((a: any) => (
            <div key={a.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border-l-4 flex items-center justify-between" style={{ borderLeftColor: a.severidad === 'critica' ? '#ef4444' : a.severidad === 'alta' ? '#f97316' : '#eab308' }}>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge color={a.severidad === 'critica' ? 'red' : a.severidad === 'alta' ? 'red' : 'yellow'}>{a.severidad}</Badge>
                  <span className="font-medium">{a.tipo_alerta}</span>
                </div>
                <p className="text-sm text-slate-500">{a.mensaje}</p>
                {a.dias_estimados_falla && <p className="text-xs text-red-500 mt-1">{t('predictivo.estimatedDays', 'Días estimados para falla')}: {a.dias_estimados_falla}</p>}
              </div>
              <button onClick={() => resolverAlerta(a.id)} className="px-3 py-1.5 border rounded text-sm hover:bg-slate-50 dark:hover:bg-slate-700">{t('predictivo.resolve', 'Resolver')}</button>
            </div>
          ))}
        </div>
      )}

      {tab === 'mediciones' && (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('predictivo.recentMeasurements', 'Mediciones Recientes')}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b">
                <th className="text-left p-2">{t('predictivo.type', 'Tipo')}</th>
                <th className="text-left p-2">{t('predictivo.parameter', 'Parámetro')}</th>
                <th className="text-center p-2">{t('predictivo.value', 'Valor')}</th>
                <th className="text-center p-2">{t('predictivo.unit', 'Unidad')}</th>
                <th className="text-center p-2">{t('predictivo.limits', 'Límites')}</th>
                <th className="text-left p-2">{t('predictivo.date', 'Fecha')}</th>
              </tr></thead>
              <tbody>
                {ultimasMediciones.map((m: any) => {
                  const pct = m.limite_superior ? (m.valor / m.limite_superior) * 100 : 0;
                  return (
                    <tr key={m.id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-700">
                      <td className="p-2">{m.tipo}</td>
                      <td className="p-2">{m.parametro}</td>
                      <td className="p-2 text-center font-mono" style={{ color: pct >= 90 ? '#ef4444' : pct >= 70 ? '#f97316' : undefined }}>{m.valor}</td>
                      <td className="p-2 text-center">{m.unidad}</td>
                      <td className="p-2 text-center text-xs">{m.limite_inferior ?? '-'} / {m.limite_superior ?? '-'}</td>
                      <td className="p-2 text-xs">{new Date(m.fecha).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
