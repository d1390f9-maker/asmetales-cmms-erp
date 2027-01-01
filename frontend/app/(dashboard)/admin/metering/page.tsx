'use client';

import { useState, useEffect } from 'react';
import { BarChart2, Users, HardDrive, Database, RefreshCw } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

function formatMB(mb: number): string {
  if (mb < 1) return `${Math.round(mb * 1024)} KB`;
  if (mb >= 1024) return `${(mb / 1024).toFixed(1)} GB`;
  return `${mb.toFixed(1)} MB`;
}

export default function MeteringPage() {
  const [tenants, setTenants] = useState<any[]>([]);
  const [myUsage, setMyUsage] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  const load = () => {
    setLoading(true);
    Promise.all([
      api.get('/metering/all-tenants').catch(() => ({ data: [] })),
      api.get('/metering/my-usage').catch(() => ({ data: null })),
    ]).then(([t, m]) => {
      setTenants(t.data);
      setMyUsage(m.data);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const totals = tenants.reduce((acc, t) => ({
    usuarios: acc.usuarios + t.usuarios,
    activos: acc.activos + t.activos,
    ordenes_trabajo: acc.ordenes_trabajo + t.ordenes_trabajo,
    facturas: acc.facturas + t.facturas,
    storage_mb: acc.storage_mb + t.storage_mb,
  }), { usuarios: 0, activos: 0, ordenes_trabajo: 0, facturas: 0, storage_mb: 0 });

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Uso de la Plataforma</h1>
          <p className="text-sm text-slate-500">Métricas de consumo por tenant</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Actualizar
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {[
          { label: 'Usuarios Totales', value: totals.usuarios, icon: Users, color: 'text-blue-600 bg-blue-100' },
          { label: 'Activos', value: totals.activos, icon: Database, color: 'text-emerald-600 bg-emerald-100' },
          { label: 'Órdenes de Trabajo', value: totals.ordenes_trabajo, icon: BarChart2, color: 'text-amber-600 bg-amber-100' },
          { label: 'Almacenamiento', value: formatMB(totals.storage_mb), icon: HardDrive, color: 'text-purple-600 bg-purple-100' },
        ].map(kpi => (
          <div key={kpi.label} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className={`mb-2 inline-flex rounded-lg p-2 ${kpi.color}`}>
              <kpi.icon size={18} />
            </div>
            <p className="text-2xl font-bold text-slate-800">{typeof kpi.value === 'number' ? kpi.value.toLocaleString() : kpi.value}</p>
            <p className="text-xs text-slate-500">{kpi.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-semibold text-slate-700">Uso por Tenant</h2>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                  <th className="px-5 py-3">Empresa</th>
                  <th className="px-3 py-3 text-right">Usuarios</th>
                  <th className="px-3 py-3 text-right">Activos</th>
                  <th className="px-3 py-3 text-right">OTs</th>
                  <th className="px-3 py-3 text-right">Facturas</th>
                  <th className="px-3 py-3 text-right">Productos</th>
                  <th className="px-3 py-3 text-right">Storage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tenants.map(t => (
                  <tr key={t.empresa_id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-medium text-slate-700">{t.empresa_nombre}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{t.usuarios}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{t.activos}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{t.ordenes_trabajo}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{t.facturas}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{t.productos}</td>
                    <td className="px-3 py-3 text-right text-slate-600">{formatMB(t.storage_mb)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
