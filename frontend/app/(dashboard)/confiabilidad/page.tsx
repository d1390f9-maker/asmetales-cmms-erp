'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';
import { Activity, Shield, Clock, AlertTriangle, TrendingUp, Plus, X, ChevronDown, ChevronUp, BarChart3, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

interface Indicadores {
  activo_id: string; codigo?: string; nombre?: string; categoria?: string;
  num_fallas: number; num_reparaciones: number;
  mtbf: number; mttr: number; disponibilidad: number; tasa_fallas: number;
  horas_operacion: number; horas_reparacion: number; horas_parada: number;
}

interface FlotaData {
  total_activos: number; activos_con_fallas: number;
  mtbf_promedio: number; mttr_promedio: number; disponibilidad_promedio: number;
  detalle: Indicadores[];
}

interface ModoFalla {
  id: string; componente: string; funcion: string; modo_falla: string; efecto: string;
  causa: string | null; severidad: number; ocurrencia: number; deteccion: number; rpn: number;
  accion_recomendada: string | null; responsable_accion: string | null;
  fecha_limite: string | null; estado_accion: string;
  severidad_post: number | null; ocurrencia_post: number | null; deteccion_post: number | null; rpn_post: number | null;
}

interface AMEF {
  id: string; nombre: string; descripcion: string | null; estado: string;
  responsable: string | null; activo_id: string;
  activo?: { id: string; codigo: string; nombre: string };
}

interface Tendencia { mes: string; fallas: number; horas_parada: number; }
interface ModoDist { modo: string; total: number; }
interface Critico { activo_id: string; codigo: string; nombre: string; total_fallas: number; horas_parada: number; }

const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#06b6d4'];

function rpnColor(rpn: number) {
  if (rpn >= 200) return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
  if (rpn >= 100) return 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300';
  if (rpn >= 40) return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
  return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
}

function dispColor(disp: number) {
  if (disp >= 95) return 'text-green-600 dark:text-green-400';
  if (disp >= 85) return 'text-yellow-600 dark:text-yellow-400';
  return 'text-red-600 dark:text-red-400';
}

function ConfiabilidadContent() {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'dashboard' | 'amef'>('dashboard');
  const [flota, setFlota] = useState<FlotaData | null>(null);
  const [criticos, setCriticos] = useState<Critico[]>([]);
  const [modosDist, setModosDist] = useState<ModoDist[]>([]);
  const [amefList, setAmefList] = useState<AMEF[]>([]);
  const [selectedAmef, setSelectedAmef] = useState<AMEF | null>(null);
  const [modos, setModos] = useState<ModoFalla[]>([]);
  const [tendencia, setTendencia] = useState<Tendencia[]>([]);
  const [selectedActivo, setSelectedActivo] = useState<string>('');
  const [meses, setMeses] = useState(12);
  const [loading, setLoading] = useState(true);
  const [showNewAmef, setShowNewAmef] = useState(false);
  const [showNewModo, setShowNewModo] = useState(false);
  const [activos, setActivos] = useState<{ id: string; codigo: string; nombre: string }[]>([]);
  const [expandedRow, setExpandedRow] = useState<string>('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    try {
      const [f, c, m, a] = await Promise.all([
        api.get(`/confiabilidad/indicadores/flota?meses=${meses}`),
        api.get('/confiabilidad/top-criticos?limit=10'),
        api.get('/confiabilidad/distribucion-modos'),
        api.get('/activos'),
      ]);
      setFlota(f.data);
      setCriticos(c.data);
      setModosDist(m.data);
      setActivos(a.data?.data || a.data || []);
      if (f.data?.detalle?.length > 0 && !selectedActivo) {
        const first = f.data.detalle.find((d: Indicadores) => d.num_fallas > 0);
        if (first) {
          setSelectedActivo(first.activo_id);
          const tend = await api.get(`/confiabilidad/tendencia/${first.activo_id}?meses=${meses}`);
          setTendencia(tend.data);
        }
      }
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [meses, selectedActivo]);

  const loadAmef = useCallback(async () => {
    try {
      const res = await api.get('/confiabilidad/amef');
      setAmefList(res.data);
    } catch (e) { console.error(e); }
  }, []);

  const loadModos = useCallback(async (amefId: string) => {
    try {
      const res = await api.get(`/confiabilidad/amef/${amefId}/modos`);
      setModos(res.data);
    } catch (e) { console.error(e); }
  }, []);

  useEffect(() => {
    if (tab === 'dashboard') loadDashboard();
    else loadAmef();
  }, [tab, loadDashboard, loadAmef]);

  const handleSelectActivo = async (aid: string) => {
    setSelectedActivo(aid);
    if (aid) {
      const tend = await api.get(`/confiabilidad/tendencia/${aid}?meses=${meses}`);
      setTendencia(tend.data);
    }
  };

  const handleCreateAmef = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    await api.post('/confiabilidad/amef', {
      activo_id: fd.get('activo_id'),
      nombre: fd.get('nombre'),
      descripcion: fd.get('descripcion') || undefined,
      responsable: fd.get('responsable') || undefined,
    });
    setShowNewAmef(false);
    loadAmef();
  };

  const handleCreateModo = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedAmef) return;
    const fd = new FormData(e.currentTarget);
    await api.post('/confiabilidad/modos', {
      analisis_id: selectedAmef.id,
      componente: fd.get('componente'),
      funcion: fd.get('funcion'),
      modo_falla: fd.get('modo_falla'),
      efecto: fd.get('efecto'),
      causa: fd.get('causa') || undefined,
      severidad: parseInt(fd.get('severidad') as string),
      ocurrencia: parseInt(fd.get('ocurrencia') as string),
      deteccion: parseInt(fd.get('deteccion') as string),
      accion_recomendada: fd.get('accion_recomendada') || undefined,
      responsable_accion: fd.get('responsable_accion') || undefined,
    });
    setShowNewModo(false);
    loadModos(selectedAmef.id);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {t('confiabilidad.title', 'Confiabilidad & AMEF')}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {t('confiabilidad.subtitle', 'MTBF · MTTR · Disponibilidad · Análisis de modos de falla')}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select value={meses} onChange={e => setMeses(Number(e.target.value))}
            className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm">
            <option value={3}>3 {t('common.months', 'meses')}</option>
            <option value={6}>6 {t('common.months', 'meses')}</option>
            <option value={12}>12 {t('common.months', 'meses')}</option>
            <option value={24}>24 {t('common.months', 'meses')}</option>
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg w-fit">
        <button onClick={() => setTab('dashboard')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === 'dashboard' ? 'bg-white dark:bg-gray-700 shadow text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'}`}>
          <BarChart3 className="inline h-4 w-4 mr-1" /> {t('confiabilidad.tab_dashboard', 'Indicadores')}
        </button>
        <button onClick={() => setTab('amef')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === 'amef' ? 'bg-white dark:bg-gray-700 shadow text-blue-600 dark:text-blue-400' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900'}`}>
          <Target className="inline h-4 w-4 mr-1" /> AMEF
        </button>
      </div>

      {tab === 'dashboard' && (
        <>
          {loading ? (
            <div className="text-center py-12 text-gray-500">Cargando...</div>
          ) : flota && (
            <>
              {/* KPIs de flota */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t('confiabilidad.total_assets', 'Total Activos')}</div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{flota.total_activos}</div>
                  <div className="text-xs text-gray-400 mt-1">{flota.activos_con_fallas} {t('confiabilidad.with_failures', 'con fallas')}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <div className="text-sm text-gray-500 dark:text-gray-400">MTBF {t('confiabilidad.avg', 'Promedio')}</div>
                  <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mt-1">{flota.mtbf_promedio.toLocaleString()}h</div>
                  <div className="text-xs text-gray-400 mt-1">{t('confiabilidad.between_failures', 'Entre fallas')}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <div className="text-sm text-gray-500 dark:text-gray-400">MTTR {t('confiabilidad.avg', 'Promedio')}</div>
                  <div className="text-3xl font-bold text-orange-600 dark:text-orange-400 mt-1">{flota.mttr_promedio.toLocaleString()}h</div>
                  <div className="text-xs text-gray-400 mt-1">{t('confiabilidad.repair_time', 'Tiempo de reparación')}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t('confiabilidad.availability', 'Disponibilidad')}</div>
                  <div className={`text-3xl font-bold mt-1 ${dispColor(flota.disponibilidad_promedio)}`}>
                    {flota.disponibilidad_promedio}%
                  </div>
                  <div className="text-xs text-gray-400 mt-1">{t('confiabilidad.fleet_avg', 'Promedio flota')}</div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <div className="text-sm text-gray-500 dark:text-gray-400">{t('confiabilidad.analysis_period', 'Periodo')}</div>
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{meses}m</div>
                  <div className="text-xs text-gray-400 mt-1">{t('confiabilidad.months_analyzed', 'meses analizados')}</div>
                </div>
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Críticos */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {t('confiabilidad.top_critical', 'Top Activos Críticos')}
                  </h3>
                  {criticos.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={criticos.slice(0, 7)} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis type="number" />
                        <YAxis type="category" dataKey="codigo" width={80} tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="total_fallas" fill="#ef4444" name={t('confiabilidad.failures', 'Fallas')} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-12 text-gray-400">{t('common.no_data', 'Sin datos')}</div>
                  )}
                </div>

                {/* Distribución modos de falla */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {t('confiabilidad.failure_modes_dist', 'Distribución de Modos de Falla')}
                  </h3>
                  {modosDist.length > 0 ? (
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie data={modosDist} dataKey="total" nameKey="modo" cx="50%" cy="50%" outerRadius={100} label>
                          {modosDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="text-center py-12 text-gray-400">{t('common.no_data', 'Sin datos')}</div>
                  )}
                </div>
              </div>

              {/* Tendencia por activo */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t('confiabilidad.failure_trend', 'Tendencia de Fallas')}
                  </h3>
                  <select value={selectedActivo} onChange={e => handleSelectActivo(e.target.value)}
                    className="rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm">
                    <option value="">{t('confiabilidad.select_asset', 'Seleccionar activo')}</option>
                    {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} - {a.nombre}</option>)}
                  </select>
                </div>
                {tendencia.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={tendencia}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Line yAxisId="left" type="monotone" dataKey="fallas" stroke="#ef4444" name={t('confiabilidad.failures', 'Fallas')} strokeWidth={2} />
                      <Line yAxisId="right" type="monotone" dataKey="horas_parada" stroke="#f97316" name={t('confiabilidad.downtime_hours', 'Horas parada')} strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="text-center py-12 text-gray-400">{t('confiabilidad.select_asset_to_see', 'Seleccione un activo para ver tendencia')}</div>
                )}
              </div>

              {/* Tabla de detalle por activo */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
                <div className="p-5 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {t('confiabilidad.fleet_detail', 'Detalle por Activo')}
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-4 py-3 text-left font-medium text-gray-500">{t('common.code', 'Código')}</th>
                        <th className="px-4 py-3 text-left font-medium text-gray-500">{t('common.name', 'Nombre')}</th>
                        <th className="px-4 py-3 text-right font-medium text-gray-500">{t('confiabilidad.failures', 'Fallas')}</th>
                        <th className="px-4 py-3 text-right font-medium text-gray-500">MTBF (h)</th>
                        <th className="px-4 py-3 text-right font-medium text-gray-500">MTTR (h)</th>
                        <th className="px-4 py-3 text-right font-medium text-gray-500">{t('confiabilidad.availability', 'Disponibilidad')}</th>
                        <th className="px-4 py-3 text-right font-medium text-gray-500">{t('confiabilidad.downtime_hours', 'H. Parada')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {flota.detalle.map(row => (
                        <tr key={row.activo_id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer"
                            onClick={() => handleSelectActivo(row.activo_id)}>
                          <td className="px-4 py-3 font-mono text-xs">{row.codigo}</td>
                          <td className="px-4 py-3">{row.nombre}</td>
                          <td className="px-4 py-3 text-right font-semibold">{row.num_fallas}</td>
                          <td className="px-4 py-3 text-right">{row.mtbf.toLocaleString()}</td>
                          <td className="px-4 py-3 text-right">{row.mttr.toLocaleString()}</td>
                          <td className={`px-4 py-3 text-right font-semibold ${dispColor(row.disponibilidad)}`}>
                            {row.disponibilidad}%
                          </td>
                          <td className="px-4 py-3 text-right">{row.horas_parada}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </>
      )}

      {tab === 'amef' && (
        <>
          {/* AMEF header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {t('confiabilidad.amef_analyses', 'Análisis AMEF')}
            </h3>
            <button onClick={() => setShowNewAmef(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
              <Plus className="h-4 w-4" /> {t('confiabilidad.new_amef', 'Nuevo AMEF')}
            </button>
          </div>

          {/* AMEF list */}
          {!selectedAmef ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {amefList.map(amef => (
                <div key={amef.id}
                  onClick={() => { setSelectedAmef(amef); loadModos(amef.id); }}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 cursor-pointer hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      amef.estado === 'completado' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                      amef.estado === 'en_revision' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                      'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
                    }`}>{amef.estado}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">{amef.nombre}</h4>
                  <p className="text-sm text-gray-500 mt-1">{amef.activo?.codigo} - {amef.activo?.nombre}</p>
                  {amef.responsable && <p className="text-xs text-gray-400 mt-2">{amef.responsable}</p>}
                </div>
              ))}
              {amefList.length === 0 && (
                <div className="col-span-full text-center py-12 text-gray-400">
                  {t('confiabilidad.no_amef', 'No hay análisis AMEF. Cree uno para comenzar.')}
                </div>
              )}
            </div>
          ) : (
            /* AMEF detail with failure modes */
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <button onClick={() => { setSelectedAmef(null); setModos([]); }}
                  className="text-blue-600 hover:text-blue-800 text-sm">&larr; {t('common.back', 'Volver')}</button>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{selectedAmef.nombre}</h3>
                <span className="text-sm text-gray-500">{selectedAmef.activo?.codigo} - {selectedAmef.activo?.nombre}</span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{selectedAmef.descripcion || t('confiabilidad.no_description', 'Sin descripción')}</p>
                <button onClick={() => setShowNewModo(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                  <Plus className="h-4 w-4" /> {t('confiabilidad.add_failure_mode', 'Agregar Modo de Falla')}
                </button>
              </div>

              {/* Failure modes table */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-900/50">
                      <tr>
                        <th className="px-3 py-3 text-left font-medium text-gray-500">{t('confiabilidad.component', 'Componente')}</th>
                        <th className="px-3 py-3 text-left font-medium text-gray-500">{t('confiabilidad.failure_mode', 'Modo de Falla')}</th>
                        <th className="px-3 py-3 text-left font-medium text-gray-500">{t('confiabilidad.effect', 'Efecto')}</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">S</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">O</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">D</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">RPN</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">RPN Post</th>
                        <th className="px-3 py-3 text-center font-medium text-gray-500">{t('common.status', 'Estado')}</th>
                        <th className="px-3 py-3"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {modos.map(m => (
                        <>
                          <tr key={m.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                            <td className="px-3 py-3 font-medium">{m.componente}</td>
                            <td className="px-3 py-3">{m.modo_falla}</td>
                            <td className="px-3 py-3 text-xs text-gray-500 max-w-[200px] truncate">{m.efecto}</td>
                            <td className="px-3 py-3 text-center">{m.severidad}</td>
                            <td className="px-3 py-3 text-center">{m.ocurrencia}</td>
                            <td className="px-3 py-3 text-center">{m.deteccion}</td>
                            <td className="px-3 py-3 text-center">
                              <span className={`px-2 py-1 rounded text-xs font-bold ${rpnColor(m.rpn)}`}>{m.rpn}</span>
                            </td>
                            <td className="px-3 py-3 text-center">
                              {m.rpn_post !== null ? (
                                <span className={`px-2 py-1 rounded text-xs font-bold ${rpnColor(m.rpn_post)}`}>{m.rpn_post}</span>
                              ) : '—'}
                            </td>
                            <td className="px-3 py-3 text-center">
                              <span className={`px-2 py-1 rounded text-xs ${
                                m.estado_accion === 'completada' ? 'bg-green-100 text-green-800' :
                                m.estado_accion === 'en_proceso' ? 'bg-blue-100 text-blue-800' :
                                'bg-gray-100 text-gray-800'
                              }`}>{m.estado_accion}</span>
                            </td>
                            <td className="px-3 py-3">
                              <button onClick={() => setExpandedRow(expandedRow === m.id ? '' : m.id)}>
                                {expandedRow === m.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                              </button>
                            </td>
                          </tr>
                          {expandedRow === m.id && (
                            <tr key={`${m.id}-detail`} className="bg-gray-50 dark:bg-gray-900/30">
                              <td colSpan={10} className="px-6 py-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div><span className="font-medium text-gray-500">{t('confiabilidad.function', 'Función')}:</span> {m.funcion}</div>
                                  <div><span className="font-medium text-gray-500">{t('confiabilidad.cause', 'Causa')}:</span> {m.causa || '—'}</div>
                                  <div><span className="font-medium text-gray-500">{t('confiabilidad.recommended_action', 'Acción recomendada')}:</span> {m.accion_recomendada || '—'}</div>
                                  <div><span className="font-medium text-gray-500">{t('confiabilidad.responsible', 'Responsable')}:</span> {m.responsable_accion || '—'}</div>
                                  {m.fecha_limite && <div><span className="font-medium text-gray-500">{t('confiabilidad.deadline', 'Fecha límite')}:</span> {new Date(m.fecha_limite).toLocaleDateString()}</div>}
                                </div>
                              </td>
                            </tr>
                          )}
                        </>
                      ))}
                      {modos.length === 0 && (
                        <tr><td colSpan={10} className="text-center py-8 text-gray-400">
                          {t('confiabilidad.no_failure_modes', 'No hay modos de falla registrados')}
                        </td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Modal: Nuevo AMEF */}
      {showNewAmef && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{t('confiabilidad.new_amef', 'Nuevo AMEF')}</h3>
              <button onClick={() => setShowNewAmef(false)}><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleCreateAmef} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.asset', 'Activo')}</label>
                <select name="activo_id" required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm">
                  <option value="">{t('confiabilidad.select_asset', 'Seleccionar activo')}</option>
                  {activos.map(a => <option key={a.id} value={a.id}>{a.codigo} - {a.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('common.name', 'Nombre')}</label>
                <input name="nombre" required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                  placeholder={t('confiabilidad.amef_name_placeholder', 'Ej: AMEF Sistema Hidráulico A50')} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('common.description', 'Descripción')}</label>
                <textarea name="descripcion" rows={2} className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.responsible', 'Responsable')}</label>
                <input name="responsable" className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
              </div>
              <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                {t('common.create', 'Crear')}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Nuevo Modo de Falla */}
      {showNewModo && selectedAmef && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">{t('confiabilidad.add_failure_mode', 'Agregar Modo de Falla')}</h3>
              <button onClick={() => setShowNewModo(false)}><X className="h-5 w-5" /></button>
            </div>
            <form onSubmit={handleCreateModo} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t('confiabilidad.component', 'Componente')}</label>
                  <input name="componente" required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                    placeholder={t('confiabilidad.component_placeholder', 'Ej: Rotor hidráulico')} />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t('confiabilidad.function', 'Función')}</label>
                  <input name="funcion" required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                    placeholder={t('confiabilidad.function_placeholder', 'Ej: Volteo de material orgánico')} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.failure_mode', 'Modo de Falla')}</label>
                <input name="modo_falla" required className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                  placeholder={t('confiabilidad.failure_mode_placeholder', 'Ej: Rotura de sello hidráulico')} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.effect', 'Efecto')}</label>
                <textarea name="efecto" required rows={2} className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                  placeholder={t('confiabilidad.effect_placeholder', 'Ej: Pérdida de presión, parada de operación')} />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.cause', 'Causa potencial')}</label>
                <input name="causa" className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm"
                  placeholder={t('confiabilidad.cause_placeholder', 'Ej: Desgaste por contaminación del fluido')} />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">{t('confiabilidad.severity', 'Severidad')} (1-10)</label>
                  <input name="severidad" type="number" min="1" max="10" defaultValue="5" required
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t('confiabilidad.occurrence', 'Ocurrencia')} (1-10)</label>
                  <input name="ocurrencia" type="number" min="1" max="10" defaultValue="5" required
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">{t('confiabilidad.detection', 'Detección')} (1-10)</label>
                  <input name="deteccion" type="number" min="1" max="10" defaultValue="5" required
                    className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-900/30 rounded-lg p-3 text-center">
                <span className="text-sm text-gray-500">RPN = S × O × D</span>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.recommended_action', 'Acción recomendada')}</label>
                <textarea name="accion_recomendada" rows={2} className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('confiabilidad.responsible', 'Responsable')}</label>
                <input name="responsable_accion" className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 px-3 py-2 text-sm" />
              </div>
              <button type="submit" className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                {t('common.save', 'Guardar')}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ConfiabilidadPage() {
  return (
    <Suspense fallback={<div className="p-6 text-center">Cargando...</div>}>
      <ConfiabilidadContent />
    </Suspense>
  );
}
