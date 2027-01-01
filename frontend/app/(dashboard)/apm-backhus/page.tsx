'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTranslation } from '@/lib/i18n-context';
import api from '@/lib/api';
import Badge from '@/components/ui/badge';
import { Cog, Eye, ArrowLeft } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#3b82f6', '#ef4444', '#f97316', '#22c55e', '#8b5cf6', '#06b6d4', '#ec4899', '#eab308', '#14b8a6'];

export default function ApmBachhusPage() {
  const { t } = useTranslation();
  const [flota, setFlota] = useState<any>(null);
  const [perfil, setPerfil] = useState<any>(null);
  const [comparativa, setComparativa] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activoId, setActivoId] = useState<string | null>(null);
  const [tab, setTab] = useState<'flota' | 'comparativa'>('flota');

  const cargarFlota = useCallback(async () => {
    setLoading(true);
    try {
      const [f, c] = await Promise.all([api.get('/apm-backhus/flota'), api.get('/apm-backhus/comparativa')]);
      setFlota(f.data); setComparativa(c.data);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  }, []);

  const cargarPerfil = async (id: string) => {
    setLoading(true);
    try { const r = await api.get(`/apm-backhus/equipo/${id}`); setPerfil(r.data); setActivoId(id); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { cargarFlota(); }, [cargarFlota]);

  if (loading) return <div className="p-6 text-center">{t('common.loading', 'Cargando...')}</div>;

  if (activoId && perfil) {
    const eq = perfil.equipo;
    const r12 = perfil.resumen_12m;
    return (
      <div className="p-6 space-y-6">
        <button onClick={() => { setActivoId(null); setPerfil(null); }} className="flex items-center gap-1 text-sm text-blue-600 hover:underline"><ArrowLeft className="h-4 w-4" />{t('common.back', 'Volver')}</button>
        <h1 className="text-2xl font-bold">{eq.codigo} — {eq.nombre}</h1>
        <p className="text-slate-500">{eq.modelo} | Serie: {eq.serie} | {eq.marca}</p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('apm.hourmeter', 'Horómetro')}</p><p className="text-2xl font-bold">{eq.horometro?.toLocaleString()} h</p></div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('apm.failures12m', 'Fallas (12m)')}</p><p className="text-2xl font-bold text-red-500">{r12.fallas}</p></div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('apm.downtime12m', 'Parada (12m)')}</p><p className="text-2xl font-bold">{r12.horas_parada} h</p></div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('apm.totalCost', 'Costo Total')}</p><p className="text-2xl font-bold">${r12.costo_total?.toLocaleString()}</p></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold mb-4">{t('apm.failuresBySubsystem', 'Fallas por Subsistema')}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={perfil.fallas_por_subsistema} dataKey="count" nameKey="subsistema" cx="50%" cy="50%" outerRadius={100} label>
                  {perfil.fallas_por_subsistema.map((_: any, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
            <h2 className="font-semibold mb-4">{t('apm.recentFailures', 'Últimas Fallas')}</h2>
            <div className="space-y-2">
              {perfil.ultimas_fallas.map((f: any) => (
                <div key={f.id} className="flex items-center justify-between border-b py-2">
                  <div><p className="text-sm font-medium">{f.descripcion?.slice(0, 60)}</p><p className="text-xs text-slate-500">{f.componente} | {new Date(f.fecha).toLocaleDateString()}</p></div>
                  <Badge color={f.severidad === 'alta' || f.severidad === 'critica' ? 'red' : 'yellow'}>{f.severidad}</Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const equipos = flota?.equipos || [];
  const comp = comparativa?.comparativa || [];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Cog className="h-6 w-6" />{t('apm.title', 'APM — Backhus Volteadoras')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm"><p className="text-sm text-slate-500">{t('apm.totalEquipment', 'Equipos Backhus')}</p><p className="text-2xl font-bold">{flota?.total_equipos || 0}</p></div>
      </div>

      <div className="flex gap-2 border-b pb-2">
        <button onClick={() => setTab('flota')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'flota' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('apm.fleetTab', 'Flota')}</button>
        <button onClick={() => setTab('comparativa')} className={`px-4 py-2 rounded-t text-sm font-medium ${tab === 'comparativa' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-700'}`}>{t('apm.compareTab', 'Comparativa')}</button>
      </div>

      {tab === 'flota' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {equipos.map((eq: any) => (
            <div key={eq.id} className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all" onClick={() => cargarPerfil(eq.id)}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold">{eq.codigo}</span>
                <Badge color={eq.estado === 'operativo' ? 'green' : 'red'}>{eq.estado}</Badge>
              </div>
              <p className="font-medium">{eq.nombre}</p>
              <p className="text-sm text-slate-500">{eq.modelo}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div><span className="block text-lg font-bold">{eq.horometro?.toLocaleString()}</span>h</div>
                <div><span className="block text-lg font-bold text-red-500">{eq.total_fallas}</span>{t('apm.failures', 'Fallas')}</div>
                <div><span className="block text-lg font-bold">{eq.total_ots}</span>OTs</div>
              </div>
              {eq.porcentaje_vida !== null && (
                <div className="mt-2">
                  <div className="flex justify-between text-xs"><span>{t('apm.lifeUsed', 'Vida útil')}</span><span>{eq.porcentaje_vida}%</span></div>
                  <div className="w-full bg-slate-200 dark:bg-slate-600 rounded h-2 mt-1"><div className="h-2 rounded" style={{ width: `${Math.min(eq.porcentaje_vida, 100)}%`, backgroundColor: eq.porcentaje_vida > 80 ? '#ef4444' : eq.porcentaje_vida > 60 ? '#f97316' : '#22c55e' }} /></div>
                </div>
              )}
              <button className="mt-3 w-full border rounded py-1.5 text-sm flex items-center justify-center gap-1 hover:bg-slate-50 dark:hover:bg-slate-700" onClick={() => cargarPerfil(eq.id)}><Eye className="h-4 w-4" />{t('apm.viewProfile', 'Ver Perfil')}</button>
            </div>
          ))}
          {equipos.length === 0 && <p className="text-slate-400 col-span-3 text-center py-8">{t('apm.noEquipment', 'No se encontraron equipos Backhus')}</p>}
        </div>
      )}

      {tab === 'comparativa' && (
        <div className="bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold mb-4">{t('apm.compareTitle', 'Comparativa de Flota — Costo/Hora')}</h2>
          {comp.length > 0 ? (
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={comp}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="codigo" tick={{ fontSize: 11 }} />
                <YAxis tickFormatter={v => `$${v}`} />
                <Tooltip formatter={(v: any) => `$${Number(v).toLocaleString()}`} />
                <Bar dataKey="costo_por_hora" name={t('apm.costPerHour', '$/hora')} fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-center text-slate-400 py-8">{t('apm.noData', 'Sin datos de comparativa')}</p>}
        </div>
      )}
    </div>
  );
}
