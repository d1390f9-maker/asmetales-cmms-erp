'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import { TrendingUp, DollarSign, AlertTriangle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, AreaChart, Area } from 'recharts';

export default function ForecastingPage() {
  const { t } = useTranslation();
  const [costos, setCostos] = useState<any>(null);
  const [fallas, setFallas] = useState<any>(null);
  const [tab, setTab] = useState<'costos' | 'fallas'>('costos');
  const [loading, setLoading] = useState(true);

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [c, f] = await Promise.all([api.get('/forecasting/costos'), api.get('/forecasting/fallas')]);
      setCostos(c.data);
      setFallas(f.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  if (loading) return <div className="p-6 text-center">{t('common.loading', 'Cargando...')}</div>;

  const costosData = [...(costos?.historico || []), ...(costos?.forecast || [])];
  const fallasData = [...(fallas?.historico || []), ...(fallas?.forecast || [])];
  const resumen = costos?.resumen || {};

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><TrendingUp className="h-6 w-6" />{t('forecast.title', 'Forecasting — Proyecciones')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><DollarSign className="h-4 w-4" />{t('forecast.avgMonthlyCost', 'Costo Promedio Mensual')}</p>
          <p className="text-2xl font-bold">${resumen.costo_promedio_mensual?.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500">{t('forecast.projectedTotal', 'Costo Proyectado (6m)')}</p>
          <p className="text-2xl font-bold text-blue-600">${resumen.costo_proyectado_total?.toLocaleString()}</p>
        </div>
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500 flex items-center gap-1"><AlertTriangle className="h-4 w-4" />{t('forecast.trend', 'Tendencia')}</p>
          <p className={`text-2xl font-bold ${resumen.tendencia === 'creciente' ? 'text-red-500' : resumen.tendencia === 'decreciente' ? 'text-green-500' : 'text-yellow-500'}`}>
            {resumen.tendencia === 'creciente' ? '↗' : resumen.tendencia === 'decreciente' ? '↘' : '→'} {t(`forecast.${resumen.tendencia}`, resumen.tendencia)}
          </p>
        </div>
      </div>

      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setTab('costos')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'costos' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('forecast.costsTab', 'Costos de Mantenimiento')}</button>
        <button onClick={() => setTab('fallas')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'fallas' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('forecast.failuresTab', 'Fallas y Paradas')}</button>
      </div>

      {tab === 'costos' && (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('forecast.costProjection', 'Proyección de Costos')}</h2>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={costosData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: any) => `$${Number(v).toLocaleString()}`} />
              <Legend />
              <Area type="monotone" dataKey="costo_total" name={t('forecast.realCost', 'Costo Real')} stroke="#3b82f6" fill="#93c5fd" fillOpacity={0.3} connectNulls />
              <Area type="monotone" dataKey="costo_estimado" name={t('forecast.projected', 'Proyectado')} stroke="#f97316" fill="#fdba74" fillOpacity={0.3} strokeDasharray="5 5" connectNulls />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {tab === 'fallas' && (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('forecast.failureProjection', 'Proyección de Fallas')}</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={fallasData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
              <YAxis yAxisId="fallas" />
              <YAxis yAxisId="horas" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="fallas" type="monotone" dataKey="fallas" name={t('forecast.failures', 'Fallas')} stroke="#ef4444" dot connectNulls />
              <Line yAxisId="fallas" type="monotone" dataKey="fallas_estimadas" name={t('forecast.estimatedFailures', 'Fallas Est.')} stroke="#ef4444" strokeDasharray="5 5" connectNulls />
              <Line yAxisId="horas" type="monotone" dataKey="horas_parada" name={t('forecast.downtimeH', 'Parada (h)')} stroke="#8b5cf6" dot connectNulls />
              <Line yAxisId="horas" type="monotone" dataKey="horas_parada_estimadas" name={t('forecast.estDowntime', 'Parada Est. (h)')} stroke="#8b5cf6" strokeDasharray="5 5" connectNulls />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
