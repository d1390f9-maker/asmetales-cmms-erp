'use client';

import { useState, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { Brain, FileText, BarChart3 } from 'lucide-react';

export default function NlpFallasPage() {
  const { t } = useTranslation();
  const [texto, setTexto] = useState('');
  const [resultado, setResultado] = useState<any>(null);
  const [historial, setHistorial] = useState<any[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [tab, setTab] = useState<'clasificar' | 'historial' | 'estadisticas'>('clasificar');
  const [loading, setLoading] = useState(false);

  const clasificar = async () => {
    if (!texto.trim()) return;
    setLoading(true);
    try { const r = await api.post('/nlp-fallas/clasificar', { texto }); setResultado(r.data); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const cargarHistorial = useCallback(async () => {
    try {
      const [h, s] = await Promise.all([api.get('/nlp-fallas/historial?limit=50'), api.get('/nlp-fallas/estadisticas')]);
      setHistorial(h.data);
      setStats(s.data);
    } catch (e) { console.error(e); }
  }, []);

  const confianzaColor = (c: number) => c >= 0.7 ? 'green' : c >= 0.4 ? 'yellow' : 'red';

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Brain className="h-6 w-6" />{t('nlp.title', 'Clasificación NLP de Fallas')}</h1>

      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setTab('clasificar')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'clasificar' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('nlp.classify', 'Clasificar Texto')}</button>
        <button onClick={() => { setTab('historial'); cargarHistorial(); }} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'historial' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('nlp.history', 'Historial')}</button>
        <button onClick={() => { setTab('estadisticas'); cargarHistorial(); }} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'estadisticas' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('nlp.stats', 'Estadísticas')}</button>
      </div>

      {tab === 'clasificar' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm space-y-4">
            <h2 className="font-semibold">{t('nlp.enterText', 'Ingrese descripción de falla')}</h2>
            <textarea className="w-full border rounded-lg p-3 min-h-[100px] bg-white dark:bg-slate-900" placeholder={t('nlp.placeholder', 'Ej: El motor no arranca, se escucha un ruido fuerte...')} value={texto} onChange={e => setTexto(e.target.value)} />
            <button onClick={clasificar} disabled={loading || !texto.trim()} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center gap-2">
              <Brain className="h-4 w-4" />{loading ? t('common.loading', 'Cargando...') : t('nlp.analyzeBtn', 'Analizar con NLP')}
            </button>
          </div>

          {resultado && (
            <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border-blue-200 border">
              <h2 className="font-semibold text-blue-600 mb-4">{t('nlp.result', 'Resultado de Clasificación')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div><label className="text-xs text-slate-500">{t('nlp.component', 'Componente')}</label><p className="font-medium">{resultado.componente_sugerido}</p></div>
                <div><label className="text-xs text-slate-500">{t('nlp.failureMode', 'Modo de Falla')}</label><p className="font-medium">{resultado.modo_falla_sugerido}</p></div>
                <div><label className="text-xs text-slate-500">{t('nlp.severity', 'Severidad')}</label><p><Badge color={resultado.severidad_sugerida === 'alta' ? 'red' : resultado.severidad_sugerida === 'media' ? 'yellow' : 'green'}>{resultado.severidad_sugerida}</Badge></p></div>
              </div>
              <div className="mt-4 flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500">{t('nlp.confidence', 'Confianza')}:</span>
                <Badge color={confianzaColor(resultado.confianza)}>{`${Math.round(resultado.confianza * 100)}%`}</Badge>
                {resultado.palabras_clave?.map((k: string, i: number) => <span key={i} className="text-xs border rounded-full px-2 py-0.5">{k}</span>)}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'historial' && (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4 flex items-center gap-2"><FileText className="h-5 w-5" />{t('nlp.historyTitle', 'Fallas Clasificadas')}</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead><tr className="border-b">
                <th className="text-left p-2">{t('nlp.description', 'Descripción')}</th>
                <th className="text-left p-2">{t('nlp.component', 'Componente')}</th>
                <th className="text-left p-2">{t('nlp.failureMode', 'Modo Falla')}</th>
                <th className="text-center p-2">{t('nlp.severity', 'Severidad')}</th>
                <th className="text-center p-2">{t('nlp.confidence', 'Confianza')}</th>
              </tr></thead>
              <tbody>
                {historial.map((h: any, i: number) => (
                  <tr key={i} className="border-b hover:bg-slate-50 dark:hover:bg-slate-700">
                    <td className="p-2 max-w-xs truncate">{h.texto_original}</td>
                    <td className="p-2">{h.componente_sugerido}</td>
                    <td className="p-2">{h.modo_falla_sugerido}</td>
                    <td className="p-2 text-center"><Badge>{h.severidad_sugerida}</Badge></td>
                    <td className="p-2 text-center"><Badge color={confianzaColor(h.confianza)}>{`${Math.round(h.confianza * 100)}%`}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'estadisticas' && stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('nlp.totalRecords', 'Total Registros')}</p><p className="text-2xl font-bold">{stats.total}</p></div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('nlp.classified', 'Clasificados')}</p><p className="text-2xl font-bold text-green-600">{stats.clasificados}</p></div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('nlp.coverage', 'Cobertura')}</p><p className="text-2xl font-bold">{stats.porcentaje_cobertura}%</p></div>
        </div>
      )}
    </div>
  );
}
