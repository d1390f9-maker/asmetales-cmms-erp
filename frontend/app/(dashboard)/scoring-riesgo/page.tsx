'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { ShieldAlert, Activity, TrendingDown, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis } from 'recharts';

const RISK_COLORS: Record<string, string> = { critico: '#ef4444', alto: '#f97316', medio: '#eab308', bajo: '#22c55e' };
const RISK_BADGE: Record<string, string> = { critico: 'red', alto: 'red', medio: 'yellow', bajo: 'green' };

export default function ScoringRiesgoPage() {
  const { t } = useTranslation();
  const [flota, setFlota] = useState<any>(null);
  const [matriz, setMatriz] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const cargar = useCallback(async () => {
    setLoading(true);
    try {
      const [f, m] = await Promise.all([api.get('/scoring-riesgo/flota'), api.get('/scoring-riesgo/matriz')]);
      setFlota(f.data);
      setMatriz(m.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { cargar(); }, [cargar]);

  if (loading) return <div className="p-6 text-center">{t('common.loading', 'Cargando...')}</div>;

  const dist = flota?.distribucion || {};
  const activos = flota?.activos || [];
  const matrizData = matriz?.matriz || [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">{t('scoring.title', 'Scoring de Riesgo')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <p className="text-sm text-slate-500">{t('scoring.total', 'Total Activos')}</p>
          <p className="text-2xl font-bold">{activos.length}</p>
        </div>
        {(['critico', 'alto', 'medio', 'bajo'] as const).map(nivel => (
          <div key={nivel} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
            <p className="text-sm text-slate-500">{t(`scoring.${nivel}`, nivel)}</p>
            <p className="text-2xl font-bold" style={{ color: RISK_COLORS[nivel] }}>{dist[nivel] || 0}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('scoring.healthChart', 'Score de Salud por Activo')}</h2>
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={activos.slice(0, 20)} layout="vertical" margin={{ left: 80 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="codigo" type="category" width={75} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="score_salud" name="Score">
                {activos.slice(0, 20).map((a: any, i: number) => (
                  <Cell key={i} fill={RISK_COLORS[a.nivel_riesgo] || '#888'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('scoring.riskMatrix', 'Matriz de Riesgo')}</h2>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" dataKey="probabilidad" name="Probabilidad" domain={[0, 5]} />
              <YAxis type="number" dataKey="impacto" name="Impacto" domain={[0, 5]} />
              <ZAxis type="number" dataKey="count" range={[50, 400]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={matrizData} fill="#8884d8">
                {matrizData.map((d: any, i: number) => (
                  <Cell key={i} fill={d.probabilidad * d.impacto >= 16 ? '#ef4444' : d.probabilidad * d.impacto >= 9 ? '#f97316' : d.probabilidad * d.impacto >= 4 ? '#eab308' : '#22c55e'} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
        <h2 className="font-semibold mb-4">{t('scoring.detailTable', 'Detalle por Activo')}</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left p-2">{t('scoring.code', 'Código')}</th>
                <th className="text-left p-2">{t('scoring.name', 'Nombre')}</th>
                <th className="text-center p-2">{t('scoring.score', 'Score')}</th>
                <th className="text-center p-2">{t('scoring.risk', 'Riesgo')}</th>
                <th className="text-left p-2">{t('scoring.recommendation', 'Recomendación')}</th>
              </tr>
            </thead>
            <tbody>
              {activos.map((a: any) => (
                <tr key={a.activo_id} className="border-b hover:bg-slate-50 dark:hover:bg-slate-700">
                  <td className="p-2 font-mono">{a.codigo}</td>
                  <td className="p-2">{a.nombre}</td>
                  <td className="p-2 text-center font-bold" style={{ color: RISK_COLORS[a.nivel_riesgo] }}>{a.score_salud}</td>
                  <td className="p-2 text-center"><Badge color={RISK_BADGE[a.nivel_riesgo]}>{a.nivel_riesgo}</Badge></td>
                  <td className="p-2 text-xs">{a.recomendacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
