'use client';

import { useEffect, useState, useMemo } from 'react';
import { Shield, Search, RefreshCcw, User, Calendar, Activity, Filter } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface AuditEntry {
  id: number;
  usuario_id: string;
  accion: string;
  entidad: string;
  entidad_id: string;
  datos_nuevos: Record<string, unknown> | null;
  ip: string;
  user_agent: string;
  created_at: string;
  usuario?: { nombre: string; email: string };
}

const ACCION_COLORS: Record<string, string> = {
  crear: 'bg-green-100 text-green-700',
  actualizar: 'bg-blue-100 text-blue-700',
  eliminar: 'bg-red-100 text-red-700',
};

const ACCION_LABEL: Record<string, string> = {
  crear: 'Creó',
  actualizar: 'Actualizó',
  eliminar: 'Eliminó',
};

export default function AuditLogPage() {
  const [entries, setEntries] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterEntity, setFilterEntity] = useState('');
  const [filterAction, setFilterAction] = useState('');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(100);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { t } = useTranslation();
  const load = () => {
    setLoading(true);
    api.get(`/licencias/audit?limit=${limit}`)
      .then(({ data }) => setEntries(data))
      .catch(() => setEntries([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [limit]);

  const entities = useMemo(() => [...new Set(entries.map(e => e.entidad))].sort(), [entries]);

  const filtered = useMemo(() => {
    let list = entries;
    if (filterEntity) list = list.filter(e => e.entidad === filterEntity);
    if (filterAction) list = list.filter(e => e.accion === filterAction);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(e =>
        e.entidad.toLowerCase().includes(q) ||
        e.entidad_id?.toLowerCase().includes(q) ||
        e.usuario?.nombre?.toLowerCase().includes(q) ||
        e.usuario?.email?.toLowerCase().includes(q) ||
        e.ip?.includes(q)
      );
    }
    return list;
  }, [entries, filterEntity, filterAction, search]);

  const fmtDate = (d: string) => {
    const dt = new Date(d);
    return dt.toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }) +
      ' ' + dt.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="h-7 w-7 text-purple-600" /> Registro de Auditoría
          </h1>
          <p className="text-sm text-slate-500 mt-1">{filtered.length} registros</p>
        </div>
        <button onClick={load} disabled={loading}
          className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-medium hover:bg-slate-200 disabled:opacity-50">
          <RefreshCcw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Actualizar
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por usuario, entidad, IP..."
            className="w-full rounded-lg border py-2 pl-10 pr-3 text-sm focus:border-purple-500 focus:outline-none" />
        </div>
        <select value={filterEntity} onChange={e => setFilterEntity(e.target.value)}
          className="rounded-lg border px-3 py-2 text-sm">
          <option value="">Todas las entidades</option>
          {entities.map(e => <option key={e} value={e}>{e}</option>)}
        </select>
        <select value={filterAction} onChange={e => setFilterAction(e.target.value)}
          className="rounded-lg border px-3 py-2 text-sm">
          <option value="">Todas las acciones</option>
          <option value="crear">{t('common.create', t('common.create', 'Crear'))}</option>
          <option value="actualizar">{t('common.update', t('common.update', 'Actualizar'))}</option>
          <option value="eliminar">{t('common.delete', t('common.delete', 'Eliminar'))}</option>
        </select>
        <select value={limit} onChange={e => setLimit(Number(e.target.value))}
          className="rounded-lg border px-3 py-2 text-sm">
          <option value={50}>Últimos 50</option>
          <option value={100}>Últimos 100</option>
          <option value={200}>Últimos 200</option>
          <option value={500}>Últimos 500</option>
        </select>
      </div>

      <div className="rounded-xl border bg-white shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 border-b bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">{t('common.date', t('common.date', 'Fecha'))}</th>
                <th className="px-4 py-3 text-left">Usuario</th>
                <th className="px-4 py-3 text-left">Acción</th>
                <th className="px-4 py-3 text-left">Entidad</th>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">IP</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 && !loading && (
                <tr><td colSpan={6} className="px-4 py-12 text-center text-slate-400">
                  <Activity className="mx-auto h-8 w-8 mb-2 opacity-40" />
                  Sin registros de auditoría
                </td></tr>
              )}
              {filtered.map(e => (
                <tr key={e.id}
                  className="cursor-pointer hover:bg-slate-50 transition-colors"
                  onClick={() => setExpandedId(expandedId === e.id ? null : e.id)}>
                  <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-600">
                    <Calendar className="inline h-3 w-3 mr-1 opacity-50" />{fmtDate(e.created_at)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-slate-400" />
                      <div>
                        <div className="font-medium text-slate-700">{e.usuario?.nombre || '—'}</div>
                        <div className="text-xs text-slate-400">{e.usuario?.email || ''}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${ACCION_COLORS[e.accion] || 'bg-gray-100 text-gray-700'}`}>
                      {ACCION_LABEL[e.accion] || e.accion}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-700">{e.entidad}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-500">{e.entidad_id || '—'}</td>
                  <td className="px-4 py-3 font-mono text-xs text-slate-400">{e.ip || '—'}</td>
                </tr>
              ))}
              {filtered.map(e => expandedId === e.id && e.datos_nuevos ? (
                <tr key={`${e.id}-detail`} className="bg-slate-50">
                  <td colSpan={6} className="px-4 py-3">
                    <div className="text-xs font-medium text-slate-500 mb-1">Datos registrados:</div>
                    <pre className="rounded bg-slate-100 p-3 text-xs text-slate-700 overflow-x-auto max-h-48">
                      {JSON.stringify(e.datos_nuevos, null, 2)}
                    </pre>
                  </td>
                </tr>
              ) : null)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
