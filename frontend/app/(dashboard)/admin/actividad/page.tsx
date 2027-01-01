'use client';

import { useEffect, useState, Suspense } from 'react';
import { Activity, Clock, User, Filter } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface AuditEntry {
  id: number; entidad: string; operacion: string; entidad_id: string;
  usuario_nombre: string; detalles: any; created_at: string;
}

function ActividadContent() {
  const [logs, setLogs] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filtroEntidad, setFiltroEntidad] = useState('');
  const [filtroOperacion, setFiltroOperacion] = useState('');

  const { t } = useTranslation();
  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filtroEntidad) params.set('entidad', filtroEntidad);
    if (filtroOperacion) params.set('operacion', filtroOperacion);
    api.get(`/licencias/audit-log?${params.toString()}&limit=100`)
      .then(r => setLogs(Array.isArray(r.data) ? r.data : r.data.data || []))
      .catch(() => setLogs([]))
      .finally(() => setLoading(false));
  }, [filtroEntidad, filtroOperacion]);

  const operacionColor: Record<string, string> = {
    CREATE: 'bg-green-100 text-green-700',
    UPDATE: 'bg-blue-100 text-blue-700',
    DELETE: 'bg-red-100 text-red-700',
    LOGIN: 'bg-purple-100 text-purple-700',
  };

  const timeAgo = (d: string) => {
    const diff = Date.now() - new Date(d).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `hace ${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `hace ${hrs}h`;
    return `hace ${Math.floor(hrs / 24)}d`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Activity className="text-indigo-600" /> Registro de Actividad</h1>
        <p className="text-sm text-gray-500 mt-1">Historial de operaciones del sistema en tiempo real</p>
      </div>

      <div className="flex gap-3 items-center">
        <Filter size={14} className="text-gray-400" />
        <select value={filtroEntidad} onChange={e => setFiltroEntidad(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 bg-white">
          <option value="">Todas las entidades</option>
          {['OrdenTrabajo', t('common.active', 'Activo'), 'Factura', 'Usuario', 'Producto', 'Cliente'].map(e => <option key={e} value={e}>{e}</option>)}
        </select>
        <select value={filtroOperacion} onChange={e => setFiltroOperacion(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 bg-white">
          <option value="">Todas las operaciones</option>
          {['CREATE', 'UPDATE', 'DELETE', 'LOGIN'].map(o => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando actividad...</div>
      ) : logs.length === 0 ? (
        <div className="text-center py-12">
          <Clock size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay actividad registrada</p>
        </div>
      ) : (
        <div className="space-y-2">
          {logs.map(log => (
            <div key={log.id} className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-3 hover:border-gray-200 transition">
              <div className="mt-0.5 shrink-0">
                <div className="h-8 w-8 rounded-full bg-indigo-50 flex items-center justify-center">
                  <User size={14} className="text-indigo-500" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-gray-900">{log.usuario_nombre || 'Sistema'}</span>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${operacionColor[log.operacion] || 'bg-gray-100 text-gray-600'}`}>{log.operacion}</span>
                  <span className="text-sm text-gray-600">{log.entidad}</span>
                  {log.entidad_id && <span className="text-xs text-gray-400">#{log.entidad_id}</span>}
                </div>
                {log.detalles && typeof log.detalles === 'object' && (
                  <p className="text-xs text-gray-400 mt-0.5 truncate">{JSON.stringify(log.detalles).slice(0, 120)}</p>
                )}
              </div>
              <span className="shrink-0 text-xs text-gray-400">{timeAgo(log.created_at)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ActividadPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><ActividadContent /></Suspense>;
}
