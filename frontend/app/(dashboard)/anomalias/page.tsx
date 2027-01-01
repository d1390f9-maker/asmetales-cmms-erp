'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { Zap, AlertOctagon, Activity } from 'lucide-react';

const SEV_COLORS: Record<string, string> = { critica: 'red', alta: 'red', media: 'yellow', baja: 'green' };

export default function AnomaliasPage() {
  const { t } = useTranslation();
  const [resumen, setResumen] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const cargar = useCallback(async () => {
    setLoading(true);
    try { const r = await api.get('/anomalias/resumen'); setResumen(r.data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  if (loading) return <div className="p-6 text-center">{t('common.loading', 'Cargando...')}</div>;

  const dist = resumen?.distribucion || {};
  const top = resumen?.top_10 || [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Zap className="h-6 w-6" />{t('anomalias.title', 'Detección de Anomalías')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500">{t('anomalias.total', 'Total Detectadas')}</p>
          <p className="text-2xl font-bold">{resumen?.total_anomalias || 0}</p>
        </div>
        {(['critica', 'alta', 'media', 'baja'] as const).map(sev => (
          <div key={sev} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
            <p className="text-sm text-slate-500">{t(`anomalias.${sev}`, sev)}</p>
            <p className="text-2xl font-bold" style={{ color: sev === 'critica' ? '#ef4444' : sev === 'alta' ? '#f97316' : sev === 'media' ? '#eab308' : '#22c55e' }}>{dist[sev] || 0}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><Activity className="h-5 w-5" />{t('anomalias.bySource', 'Por Fuente')}</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center"><span>{t('anomalias.predictiveMeas', 'Mediciones Predictivas')}</span><span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-sm">{resumen?.por_mediciones || 0}</span></div>
            <div className="flex justify-between items-center"><span>{t('anomalias.meterReadings', 'Lecturas de Medidores')}</span><span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-sm">{resumen?.por_lecturas || 0}</span></div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
        <h2 className="font-semibold mb-4 flex items-center gap-2"><AlertOctagon className="h-5 w-5" />{t('anomalias.topAnomalies', 'Top 10 Anomalías Detectadas')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="border-b">
              <th className="text-left p-2">{t('anomalias.asset', 'Activo')}</th>
              <th className="text-left p-2">{t('anomalias.parameter', 'Parámetro')}</th>
              <th className="text-center p-2">{t('anomalias.value', 'Valor')}</th>
              <th className="text-center p-2">{t('anomalias.mean', 'Media')}</th>
              <th className="text-center p-2">Z-Score</th>
              <th className="text-center p-2">{t('anomalias.severity', 'Severidad')}</th>
              <th className="text-left p-2">{t('anomalias.date', 'Fecha')}</th>
            </tr></thead>
            <tbody>
              {top.map((a: any, i: number) => (
                <tr key={i} className="border-b hover:bg-slate-50 dark:hover:bg-slate-700">
                  <td className="p-2"><span className="font-mono text-xs">{a.codigo}</span> {a.nombre}</td>
                  <td className="p-2">{a.parametro}</td>
                  <td className="p-2 text-center font-mono font-bold" style={{ color: a.severidad === 'critica' ? '#ef4444' : a.severidad === 'alta' ? '#f97316' : '#eab308' }}>{a.valor}</td>
                  <td className="p-2 text-center font-mono">{a.media}</td>
                  <td className="p-2 text-center font-mono">{a.z_score}</td>
                  <td className="p-2 text-center"><Badge color={SEV_COLORS[a.severidad]}>{a.severidad}</Badge></td>
                  <td className="p-2 text-xs">{new Date(a.fecha).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
