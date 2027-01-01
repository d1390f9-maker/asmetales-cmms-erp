'use client';

import { useEffect, useState, Suspense } from 'react';
import { BarChart2, Users, Building2, Globe, TrendingUp } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface Analytics {
  tenants_total: number; usuarios_total: number;
  distribucion_planes: { plan_key: string; count: string }[];
  distribucion_tamanos: { tamano_key: string; count: string }[];
  distribucion_paises: { pais: string; count: string }[];
  tenants_recientes: { id: string; nombre_comercial: string; pais_principal: string; created_at: string }[];
  estado_suscripciones: { estado: string; count: string }[];
}

function AnalyticsContent() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/empresas/tenants/analytics').then(r => setData(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12 text-gray-400">Cargando analytics...</div>;
  if (!data) return <div className="text-center py-12 text-red-500">Error al cargar analytics</div>;

  const planColors: Record<string, string> = { cmms_starter: 'bg-blue-500', erp_core: 'bg-emerald-500', industrial_pro: 'bg-purple-500', enterprise_ia: 'bg-amber-500' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><BarChart2 className="text-indigo-600" /> Platform Analytics</h1>
        <p className="text-sm text-gray-500 mt-1">Métricas de uso de la plataforma Apeiron Suite</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Building2 size={20} className="text-indigo-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{data.tenants_total}</p>
          <p className="text-xs text-gray-500">Tenants totales</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Users size={20} className="text-blue-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{data.usuarios_total}</p>
          <p className="text-xs text-gray-500">Usuarios totales</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Globe size={20} className="text-emerald-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{data.distribucion_paises?.length || 0}</p>
          <p className="text-xs text-gray-500">Países activos</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <TrendingUp size={20} className="text-purple-500 mb-2" />
          <p className="text-2xl font-bold text-gray-900">{data.estado_suscripciones?.find(s => s.estado === 'activa')?.count || 0}</p>
          <p className="text-xs text-gray-500">Suscripciones activas</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Distribución por Plan</h3>
          <div className="space-y-2">
            {(data.distribucion_planes || []).map(p => {
              const pct = data.tenants_total > 0 ? (parseInt(p.count) / data.tenants_total) * 100 : 0;
              return (
                <div key={p.plan_key} className="flex items-center gap-3">
                  <span className="w-28 text-xs text-gray-600 capitalize">{(p.plan_key || 'sin plan').replace(/_/g, ' ')}</span>
                  <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${planColors[p.plan_key] || 'bg-gray-400'}`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs font-medium text-gray-700 w-8 text-right">{p.count}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Distribución por País</h3>
          <div className="space-y-1">
            {(data.distribucion_paises || []).slice(0, 10).map(p => (
              <div key={p.pais} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{p.pais}</span>
                <span className="text-xs font-medium bg-indigo-50 text-indigo-600 rounded-full px-2 py-0.5">{p.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Tenants Recientes</h3>
        <div className="space-y-2">
          {(data.tenants_recientes || []).map(t => (
            <div key={t.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div>
                <p className="text-sm font-medium text-gray-900">{t.nombre_comercial}</p>
                <p className="text-xs text-gray-400">{t.pais_principal}</p>
              </div>
              <span className="text-xs text-gray-400">{new Date(t.created_at).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Distribución por Tamaño</h3>
          <div className="space-y-2">
            {(data.distribucion_tamanos || []).map(t => (
              <div key={t.tamano_key} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700 capitalize">{(t.tamano_key || 'sin tamaño').replace(/_/g, ' ')}</span>
                <span className="text-xs font-medium bg-emerald-50 text-emerald-600 rounded-full px-2 py-0.5">{t.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Estado Suscripciones</h3>
          <div className="space-y-2">
            {(data.estado_suscripciones || []).map(s => {
              const colores: Record<string, string> = { activa: 'bg-green-100 text-green-700', trial: 'bg-blue-100 text-blue-700', vencida: 'bg-red-100 text-red-700', cancelada: 'bg-gray-100 text-gray-700' };
              return (
                <div key={s.estado} className="flex items-center justify-between py-1">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${colores[s.estado] || 'bg-gray-100 text-gray-600'}`}>{s.estado}</span>
                  <span className="text-sm font-bold text-gray-900">{s.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><AnalyticsContent /></Suspense>;
}
