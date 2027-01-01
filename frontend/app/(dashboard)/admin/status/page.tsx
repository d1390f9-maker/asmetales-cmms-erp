'use client';

import { useEffect, useState, Suspense } from 'react';
import { Activity, Server, Database, HardDrive, Clock, Cpu, RefreshCw } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface HealthData {
  status: string; timestamp: string; uptime_seconds: number; uptime_human: string;
  node_version: string; platform: string;
  memory: { rss_mb: number; heap_used_mb: number; heap_total_mb: number; external_mb: number };
  database: { connected: boolean; size: string; active_connections: number; top_tables: { table: string; rows: number; size: string }[] };
}

function StatusContent() {
  const [data, setData] = useState<HealthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const { t } = useTranslation();
  const cargar = () => {
    setLoading(true);
    api.get('/health/detailed').then(r => { setData(r.data); setLastRefresh(new Date()); }).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  if (loading && !data) return <div className="text-center py-12 text-gray-400">Cargando estado del sistema...</div>;
  if (!data) return <div className="text-center py-12 text-red-500">No se pudo conectar al servidor</div>;

  const heapPct = data.memory.heap_total_mb > 0 ? Math.round((data.memory.heap_used_mb / data.memory.heap_total_mb) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Server className="text-indigo-600" /> Estado del Sistema</h1>
          <p className="text-sm text-gray-500 mt-1">Monitoreo en tiempo real de Apeiron Suite</p>
        </div>
        <button onClick={cargar} className="flex items-center gap-1 text-sm text-indigo-600 hover:underline"><RefreshCw size={14} /> Actualizar</button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <div className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${data.status === 'ok' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
            {data.status === 'ok' ? 'Operativo' : 'Degradado'}
          </div>
          <p className="text-xs text-gray-400 mt-2">Estado general</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Clock size={18} className="text-blue-500 mb-1" />
          <p className="text-lg font-bold text-gray-900">{data.uptime_human}</p>
          <p className="text-xs text-gray-400">Uptime</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Cpu size={18} className="text-purple-500 mb-1" />
          <p className="text-lg font-bold text-gray-900">{data.memory.rss_mb} MB</p>
          <p className="text-xs text-gray-400">Memoria RSS</p>
        </div>
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <Database size={18} className="text-emerald-500 mb-1" />
          <p className="text-lg font-bold text-gray-900">{data.database.size}</p>
          <p className="text-xs text-gray-400">Base de datos</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><HardDrive size={16} /> Memoria</h3>
          <div>
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Heap: {data.memory.heap_used_mb} / {data.memory.heap_total_mb} MB</span>
              <span>{heapPct}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full transition-all ${heapPct > 80 ? 'bg-red-500' : heapPct > 60 ? 'bg-yellow-500' : 'bg-green-500'}`} style={{ width: `${heapPct}%` }} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-gray-50 p-2"><span className="text-gray-400">External:</span> <span className="font-medium">{data.memory.external_mb} MB</span></div>
            <div className="rounded-lg bg-gray-50 p-2"><span className="text-gray-400">Node:</span> <span className="font-medium">{data.node_version}</span></div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-3">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><Database size={16} /> Base de Datos</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-gray-50 p-2">
              <span className="text-gray-400">Estado:</span>
              <span className={`ml-1 font-medium ${data.database.connected ? 'text-green-600' : 'text-red-600'}`}>{data.database.connected ? 'Conectada' : 'Desconectada'}</span>
            </div>
            <div className="rounded-lg bg-gray-50 p-2"><span className="text-gray-400">Conexiones:</span> <span className="font-medium">{data.database.active_connections}</span></div>
          </div>
        </div>
      </div>

      {data.database.top_tables?.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Top 20 Tablas por Registros</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
                <tr>
                  <th className="px-3 py-2 text-left">Tabla</th>
                  <th className="px-3 py-2 text-right">Registros</th>
                  <th className="px-3 py-2 text-right">Tamaño</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.database.top_tables.map(t => (
                  <tr key={t.table}>
                    <td className="px-3 py-1.5 font-mono text-xs text-gray-700">{t.table}</td>
                    <td className="px-3 py-1.5 text-right text-gray-600">{t.rows.toLocaleString()}</td>
                    <td className="px-3 py-1.5 text-right text-gray-400">{t.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-300 text-center">Última actualización: {lastRefresh.toLocaleTimeString()}</p>
    </div>
  );
}

export default function StatusPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><StatusContent /></Suspense>;
}
