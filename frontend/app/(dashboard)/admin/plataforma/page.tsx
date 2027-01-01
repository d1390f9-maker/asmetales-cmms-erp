'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Activity, Building2, Users, Globe, CreditCard,
  TrendingUp, ArrowRight, Package,
} from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface PlatformStats {
  tenants: { total: number; activos: number; inactivos: number; paises: number; monedas: number };
  usuarios: { total: number; activos: number };
  distribuciones: {
    por_plan: { nombre: string; clave: string; cantidad: number }[];
    por_tamano: { tamano_clave: string; cantidad: number }[];
    por_estado: { estado_licencia: string; cantidad: number }[];
    por_pais: { pais_principal: string; cantidad: number }[];
  };
  recientes: { id: string; razon_social: string; slug: string; pais_principal: string; created_at: string; plan_nombre: string }[];
}

const PLAN_COLORS: Record<string, string> = {
  cmms_starter: 'bg-blue-500',
  erp_core: 'bg-green-500',
  industrial_pro: 'bg-indigo-500',
  enterprise_ia: 'bg-purple-500',
};

const ESTADO_COLORS: Record<string, string> = {
  trial: 'bg-amber-400',
  activa: 'bg-green-500',
  suspendida: 'bg-red-400',
  cancelada: 'bg-gray-400',
  gracia: 'bg-orange-400',
};

const TAMANO_LABELS: Record<string, string> = {
  micro: 'Micro',
  pyme: 'PYME',
  mediana: 'Mediana',
  grande: 'Grande',
};

export default function PlataformaPage() {
  const router = useRouter();
  const [data, setData] = useState<PlatformStats | null>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/empresas/plataforma/stats')
      .then(r => setData(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-400">Cargando estadísticas...</div>;
  if (!data) return <div className="text-center py-20 text-red-500">Error al cargar estadísticas</div>;

  const { tenants, usuarios, distribuciones, recientes } = data;
  const maxPlan = Math.max(...distribuciones.por_plan.map(p => p.cantidad), 1);
  const maxPais = Math.max(...distribuciones.por_pais.map(p => p.cantidad), 1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Activity className="text-indigo-600" /> Dashboard de Plataforma
          </h1>
          <p className="text-sm text-gray-500 mt-1">Vista general de Apeiron Suite</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              if (!confirm('¿Generar datos demo en TODOS los tenants sin datos?')) return;
              try {
                const { data: tenantsList } = await api.get('/empresas/tenants');
                let count = 0;
                for (const t of tenantsList) {
                  try { await api.post(`/empresas/tenants/${t.id}/datos-demo`); count++; } catch { /* skip existing */ }
                }
                alert(`Datos demo generados en ${count} tenants`);
              } catch { alert('Error'); }
            }}
            className="flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-100 transition"
          >
            <Package size={16} /> Seed Masivo
          </button>
          <button
            onClick={() => router.push('/admin/tenants')}
            className="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition"
          >
            <Building2 size={16} /> Gestionar Tenants <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: 'Tenants', value: tenants.total, sub: `${tenants.activos} activos`, icon: Building2, color: 'text-indigo-600' },
          { label: 'Usuarios', value: usuarios.total, sub: `${usuarios.activos} activos`, icon: Users, color: 'text-blue-600' },
          { label: 'Países', value: tenants.paises, sub: `${tenants.monedas} monedas`, icon: Globe, color: 'text-green-600' },
          { label: 'Trial', value: distribuciones.por_estado.find(e => e.estado_licencia === 'trial')?.cantidad || 0, sub: 'en periodo de prueba', icon: CreditCard, color: 'text-amber-600' },
          { label: 'Activos', value: distribuciones.por_estado.find(e => e.estado_licencia === 'activa')?.cantidad || 0, sub: 'licencia activa', icon: TrendingUp, color: 'text-emerald-600' },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-xl border p-4">
            <div className="flex items-center gap-2 mb-2">
              <k.icon size={16} className={k.color} />
              <span className="text-xs text-gray-500 uppercase tracking-wide">{k.label}</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{k.value}</div>
            <div className="text-xs text-gray-400 mt-0.5">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Plan distribution */}
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
            <Package size={16} className="text-indigo-600" /> Distribución por Plan
          </h3>
          <div className="space-y-3">
            {distribuciones.por_plan.map(p => (
              <div key={p.clave}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{p.nombre}</span>
                  <span className="text-gray-500">{p.cantidad}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${PLAN_COLORS[p.clave] || 'bg-gray-400'}`}
                    style={{ width: `${(p.cantidad / maxPlan) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Country distribution */}
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
            <Globe size={16} className="text-green-600" /> Distribución por País
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {distribuciones.por_pais.map(p => (
              <div key={p.pais_principal}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium">{p.pais_principal}</span>
                  <span className="text-gray-500">{p.cantidad}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{ width: `${(p.cantidad / maxPais) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Size distribution */}
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
            <Building2 size={16} className="text-blue-600" /> Distribución por Tamaño
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {distribuciones.por_tamano.map(t => (
              <div key={t.tamano_clave} className="text-center rounded-xl border p-4">
                <div className="text-2xl font-bold text-gray-900">{t.cantidad}</div>
                <div className="text-xs text-gray-500 mt-1 capitalize">{TAMANO_LABELS[t.tamano_clave] || t.tamano_clave}</div>
              </div>
            ))}
          </div>
        </div>

        {/* License status */}
        <div className="bg-white rounded-xl border p-5">
          <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
            <CreditCard size={16} className="text-amber-600" /> Estado de Licencias
          </h3>
          <div className="space-y-3">
            {distribuciones.por_estado.map(e => (
              <div key={e.estado_licencia} className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${ESTADO_COLORS[e.estado_licencia] || 'bg-gray-400'}`} />
                <span className="text-sm font-medium flex-1 capitalize">{e.estado_licencia}</span>
                <span className="text-sm text-gray-500 font-mono">{e.cantidad}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent tenants */}
      <div className="bg-white rounded-xl border p-5">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2 mb-4">
          <TrendingUp size={16} className="text-indigo-600" /> Tenants Recientes
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-gray-50/80">
                <th className="px-3 py-2 text-left font-semibold text-gray-600">Empresa</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">País</th>
                <th className="px-3 py-2 text-center font-semibold text-gray-600">Plan</th>
                <th className="px-3 py-2 text-right font-semibold text-gray-600">Creado</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {recientes.map(t => (
                <tr
                  key={t.id}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => router.push(`/admin/tenants/${t.id}`)}
                >
                  <td className="px-3 py-2">
                    <div className="font-medium">{t.razon_social}</div>
                    <div className="text-xs text-gray-400 font-mono">{t.slug}</div>
                  </td>
                  <td className="px-3 py-2 text-center text-xs">{t.pais_principal}</td>
                  <td className="px-3 py-2 text-center text-xs">{t.plan_nombre || '—'}</td>
                  <td className="px-3 py-2 text-right text-xs text-gray-500">
                    {new Date(t.created_at).toLocaleDateString('es')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
