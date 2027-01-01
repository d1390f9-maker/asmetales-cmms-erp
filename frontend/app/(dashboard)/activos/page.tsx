'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Cog, Filter, ChevronDown, ChevronUp, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Activo {
  id: string;
  codigo: string;
  nombre: string;
  marca: string;
  modelo: string;
  tipo: string;
  estado: string;
  ubicacion: string;
  horometro: number;
  [key: string]: unknown;
}

const estadoColors: Record<string, { bg: string; text: string }> = {
  operativo: { bg: 'bg-green-100', text: 'text-green-700' },
  en_mantenimiento: { bg: 'bg-amber-100', text: 'text-amber-700' },
  inactivo: { bg: 'bg-slate-100', text: 'text-slate-600' },
  fuera_servicio: { bg: 'bg-red-100', text: 'text-red-700' },
  dado_de_baja: { bg: 'bg-red-50', text: 'text-red-500' },
};

export default function ActivosPage() {
  const { t } = useTranslation();
  const [activos, setActivos] = useState<Activo[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    codigo: '', nombre: '', marca: 'todas', modelo: 'todas', tipo: 'todos', estado: 'todos', ubicacion: '',
  });
  const router = useRouter();

  useEffect(() => {
    api.get('/activos')
      .then((r) => setActivos(r.data))
      .catch(() => setActivos([]))
      .finally(() => setLoading(false));
  }, []);

  const marcas = useMemo(() => Array.from(new Set(activos.map(a => a.marca).filter(Boolean))).sort(), [activos]);
  const modelos = useMemo(() => Array.from(new Set(activos.map(a => a.modelo).filter(Boolean))).sort(), [activos]);
  const tipos = useMemo(() => Array.from(new Set(activos.map(a => a.tipo).filter(Boolean))).sort(), [activos]);
  const estados = useMemo(() => Array.from(new Set(activos.map(a => a.estado).filter(Boolean))).sort(), [activos]);

  const filtered = useMemo(() => activos.filter(a => {
    if (filters.codigo && !a.codigo?.toLowerCase().includes(filters.codigo.toLowerCase())) return false;
    if (filters.nombre && !a.nombre?.toLowerCase().includes(filters.nombre.toLowerCase())) return false;
    if (filters.marca !== 'todas' && a.marca !== filters.marca) return false;
    if (filters.modelo !== 'todas' && a.modelo !== filters.modelo) return false;
    if (filters.tipo !== 'todos' && a.tipo !== filters.tipo) return false;
    if (filters.estado !== 'todos' && a.estado !== filters.estado) return false;
    if (filters.ubicacion && !(a.ubicacion || '').toLowerCase().includes(filters.ubicacion.toLowerCase())) return false;
    return true;
  }), [activos, filters]);

  const activeFilterCount = [
    filters.codigo, filters.nombre, filters.ubicacion,
    filters.marca !== 'todas' ? filters.marca : '',
    filters.modelo !== 'todas' ? filters.modelo : '',
    filters.tipo !== 'todos' ? filters.tipo : '',
    filters.estado !== 'todos' ? filters.estado : '',
  ].filter(Boolean).length;

  const clearFilters = () => setFilters({ codigo: '', nombre: '', marca: 'todas', modelo: 'todas', tipo: 'todos', estado: 'todos', ubicacion: '' });

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('assets.title', 'Activos')}</h1>
        <div className="flex items-center gap-2">
          {filtered.length > 0 && (
            <button onClick={() => {
              const header = `${t('assets.asset_code', 'Código')},${t('common.name', 'Nombre')},${t('assets.brand', 'Marca')},${t('assets.model', 'Modelo')},${t('common.type', 'Tipo')},${t('common.status', 'Estado')},${t('assets.location', 'Ubicación')},${t('assets.hourmeter', 'Horómetro')}\n`;
              const rows = filtered.map(a => `"${a.codigo}","${a.nombre}","${a.marca}","${a.modelo}","${a.tipo}","${a.estado}","${a.ubicacion}",${a.horometro || 0}`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a2 = document.createElement('a'); a2.href = URL.createObjectURL(blob); a2.download = `activos-${new Date().toISOString().slice(0, 10)}.csv`; a2.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <PermisoGate modulo="activos" accion="crear">
            <button onClick={() => router.push('/activos/nuevo')}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
              <Plus size={16} /> {t('assets.new_asset', 'Nuevo Activo')}
            </button>
          </PermisoGate>
        </div>
      </div>

      {activos.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('assets.total_assets', 'Total Activos')}</p>
            <p className="text-2xl font-bold text-blue-600">{activos.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('assets.operational', 'Operativos')}</p>
            <p className="text-2xl font-bold text-green-600">{activos.filter(a => a.estado === 'operativo').length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-1 text-xs text-slate-500">{t('assets.by_type', 'Por Tipo')}</h3>
            {(() => {
              const typeData = Object.entries(activos.reduce((acc, a) => { acc[a.tipo || t('assets.no_type', 'Sin tipo')] = (acc[a.tipo || t('assets.no_type', 'Sin tipo')] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
              const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
              return (
                <ResponsiveContainer width="100%" height={70}>
                  <PieChart>
                    <Pie data={typeData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={30} innerRadius={15}>
                      {typeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [Number(v), t('assets.title', 'Activos')]} />
                  </PieChart>
                </ResponsiveContainer>
              );
            })()}
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-1 text-xs text-slate-500">{t('assets.by_status', 'Por Estado')}</h3>
            {(() => {
              const statusData = Object.entries(activos.reduce((acc, a) => { acc[a.estado] = (acc[a.estado] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value }));
              const COLORS: Record<string, string> = { operativo: '#10b981', en_mantenimiento: '#f59e0b', fuera_servicio: '#ef4444', baja: '#94a3b8' };
              return (
                <ResponsiveContainer width="100%" height={70}>
                  <PieChart>
                    <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={30} innerRadius={15}>
                      {statusData.map((d, i) => <Cell key={i} fill={COLORS[d.name] || '#6b7280'} />)}
                    </Pie>
                    <Tooltip formatter={(v) => [Number(v), t('assets.title', 'Activos')]} />
                  </PieChart>
                </ResponsiveContainer>
              );
            })()}
          </div>
        </div>
      )}

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="font-semibold text-slate-900">
            {t('assets.title', 'Activos')}
            {activeFilterCount > 0 && <span className="ml-2 text-xs font-normal text-slate-500">({filtered.length} {t('common.of', 'de')} {activos.length})</span>}
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                activeFilterCount > 0 ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}>
              <Filter size={14} /> {t('common.filter', 'Filtros')}
              {activeFilterCount > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{activeFilterCount}</span>}
              {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {activeFilterCount > 0 && <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-red-600">{t('common.clear', 'Limpiar')}</button>}
          </div>
        </div>

        {showFilters && (
          <div className="border-b bg-slate-50/50 px-6 py-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('assets.asset_code', 'Código')}</label>
                <input value={filters.codigo} onChange={e => setFilters({...filters, codigo: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder={t('common.search', 'Buscar...')} />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.name', 'Nombre')}</label>
                <input value={filters.nombre} onChange={e => setFilters({...filters, nombre: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder={t('common.search', 'Buscar...')} />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('assets.brand', 'Marca')}</label>
                <select value={filters.marca} onChange={e => setFilters({...filters, marca: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todas">{t('assets.all_brands', 'Todas')}</option>
                  {marcas.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('assets.model', 'Modelo')}</label>
                <select value={filters.modelo} onChange={e => setFilters({...filters, modelo: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todas">{t('common.all', 'Todos')}</option>
                  {modelos.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.type', 'Tipo')}</label>
                <select value={filters.tipo} onChange={e => setFilters({...filters, tipo: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todos">{t('common.all', 'Todos')}</option>
                  {tipos.map(tp => <option key={tp} value={tp}>{tp.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('common.status', 'Estado')}</label>
                <select value={filters.estado} onChange={e => setFilters({...filters, estado: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todos">{t('common.all', 'Todos')}</option>
                  {estados.map(es => <option key={es} value={es}>{es.replace(/_/g, ' ')}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">{t('assets.location', 'Ubicación')}</label>
                <input value={filters.ubicacion} onChange={e => setFilters({...filters, ubicacion: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder={t('common.search', 'Buscar...')} />
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="p-8 text-center">
            <Cog size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{activeFilterCount > 0 ? t('assets.no_matching_filters', 'No hay activos que coincidan con los filtros') : t('assets.no_assets', 'No hay activos registrados')}</p>
            {activeFilterCount > 0 && <button onClick={clearFilters} className="mt-2 text-sm text-blue-600 hover:underline">{t('assets.clear_filters', 'Limpiar filtros')}</button>}
          </div>
        ) : (
          <div className="overflow-auto max-h-[calc(100vh-320px)]">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 bg-slate-50">{t('assets.asset_code', 'Código')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('common.name', 'Nombre')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('assets.brand', 'Marca')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('assets.model', 'Modelo')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('common.type', 'Tipo')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('common.status', 'Estado')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('assets.location', 'Ubicación')}</th>
                  <th className="px-4 py-3 bg-slate-50">{t('assets.hourmeter', 'Horómetro')}</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(a => {
                  const ec = estadoColors[a.estado] || { bg: 'bg-slate-100', text: 'text-slate-600' };
                  return (
                    <tr key={a.id} className="hover:bg-slate-50 cursor-pointer" onClick={() => router.push(`/activos/${a.id}`)}>
                      <td className="px-4 py-2.5 font-mono text-xs">{a.codigo}</td>
                      <td className="px-4 py-2.5 font-medium">{a.nombre}</td>
                      <td className="px-4 py-2.5 text-xs">{a.marca || '-'}</td>
                      <td className="px-4 py-2.5 text-xs">{a.modelo || '-'}</td>
                      <td className="px-4 py-2.5"><span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">{(a.tipo || '-').replace(/_/g, ' ')}</span></td>
                      <td className="px-4 py-2.5"><span className={`rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${ec.bg} ${ec.text}`}>{(a.estado || '-').replace(/_/g, ' ')}</span></td>
                      <td className="px-4 py-2.5 text-xs text-slate-500">{a.ubicacion || '-'}</td>
                      <td className="px-4 py-2.5 font-mono text-xs">{Number(a.horometro || 0).toLocaleString()} h</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t px-4 py-2.5">
          <p className="text-[11px] text-slate-400">{filtered.length} {t('common.of', 'de')} {activos.length} {t('assets.assets_count', 'activos')}</p>
        </div>
      </div>
    </div>
  );
}
