'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { Users, Globe, MapPin, Plus, Pencil, Trash2, X, Building2, Filter, RotateCcw, FileDown } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import PermisoGate from '@/components/permiso-gate';
import Pagination from '@/components/ui/pagination';
import { useTranslation } from '@/lib/i18n-context';

interface Cliente {
  id: string;
  nit: string;
  nombre: string;
  contacto: string;
  email: string;
  telefono: string;
  ciudad: string;
  pais: string;
  direccion: string;
  tipo_documento: string;
  regimen_tributario: string | null;
  responsabilidades_dian: string | null;
  actividad_economica: string | null;
  observaciones: string | null;
  activo: boolean;
}

const EMPTY_FORM = {
  nit: '', nombre: '', contacto: '', email: '', telefono: '',
  ciudad: '', pais: 'Colombia', direccion: '', tipo_documento: 'NIT',
  regimen_tributario: '', responsabilidades_dian: '', actividad_economica: '', observaciones: '',
};

const EMPTY_FILTERS = { nit: '', nombre: '', contacto: '', email: '', telefono: '', ciudad: 'todas', pais: 'todos' };

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const { t } = useTranslation();

  const load = useCallback(async () => {
    try {
      const res = await api.get('/clientes');
      setClientes(Array.isArray(res.data) ? res.data : []);
    } catch { setClientes([]); }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const ciudades_list = useMemo(() => Array.from(new Set(clientes.map(c => c.ciudad).filter(Boolean))).sort(), [clientes]);
  const paises_list = useMemo(() => Array.from(new Set(clientes.map(c => c.pais).filter(Boolean))).sort(), [clientes]);

  const filtered = useMemo(() => clientes.filter((c) => {
    if (filters.nit && !c.nit?.toLowerCase().includes(filters.nit.toLowerCase())) return false;
    if (filters.nombre && !c.nombre?.toLowerCase().includes(filters.nombre.toLowerCase())) return false;
    if (filters.contacto && !c.contacto?.toLowerCase().includes(filters.contacto.toLowerCase())) return false;
    if (filters.email && !c.email?.toLowerCase().includes(filters.email.toLowerCase())) return false;
    if (filters.telefono && !c.telefono?.toLowerCase().includes(filters.telefono.toLowerCase())) return false;
    if (filters.ciudad !== 'todas' && c.ciudad !== filters.ciudad) return false;
    if (filters.pais !== 'todos' && c.pais !== filters.pais) return false;
    return true;
  }), [clientes, filters]);

  const activeFilterCount = [
    filters.nit, filters.nombre, filters.contacto, filters.email, filters.telefono,
    filters.ciudad !== 'todas' ? filters.ciudad : '',
    filters.pais !== 'todos' ? filters.pais : '',
  ].filter(Boolean).length;

  const PAGE_SIZE = 25;
  const [currentPage, setCurrentPage] = useState(1);
  const paged = useMemo(() => filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE), [filtered, currentPage]);
  useEffect(() => { setCurrentPage(1); }, [filtered.length]);

  const nacionales = clientes.filter((c) => c.pais?.toLowerCase() === 'colombia').length;
  const internacionales = clientes.length - nacionales;
  const ciudades = new Set(clientes.map((c) => c.ciudad).filter(Boolean)).size;

  const openCreate = () => { setEditingId(null); setForm(EMPTY_FORM); setError(''); setShowModal(true); };

  const openEdit = (c: Cliente) => {
    setEditingId(c.id);
    setForm({
      nit: c.nit || '', nombre: c.nombre || '', contacto: c.contacto || '',
      email: c.email || '', telefono: c.telefono || '', ciudad: c.ciudad || '',
      pais: c.pais || 'Colombia', direccion: c.direccion || '',
      tipo_documento: c.tipo_documento || 'NIT',
      regimen_tributario: c.regimen_tributario || '',
      responsabilidades_dian: c.responsabilidades_dian || '',
      actividad_economica: c.actividad_economica || '',
      observaciones: c.observaciones || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.nombre.trim()) { setError('El nombre es obligatorio'); return; }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await api.put(`/clientes/${editingId}`, form);
      } else {
        await api.post('/clientes', form);
      }
      setShowModal(false);
      await load();
    } catch (err: any) {
      setError(err?.response?.data?.message || t('common.save_error', 'Error al guardar'));
    }
    setSaving(false);
  };

  const handleDelete = async (c: Cliente) => {
    if (!confirm(`¿Eliminar el cliente "${c.nombre}"?`)) return;
    try {
      await api.delete(`/clientes/${c.id}`);
      await load();
    } catch (err: any) {
      alert(err?.response?.data?.message || t('common.delete_error', 'Error al eliminar'));
    }
  };

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const setF = (key: string, value: string) => setFilters((f) => ({ ...f, [key]: value }));

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-80px)]">
      <div className="flex-shrink-0 space-y-4 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Building2 size={28} className="text-blue-600" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Clientes</h1>
              <p className="text-sm text-slate-500">Gestión de clientes y datos tributarios</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {filtered.length > 0 && (
              <button onClick={() => {
                const header = 'NIT,Nombre,Contacto,Email,Teléfono,Ciudad,País,Tipo Doc.,Régimen,Estado\n';
                const rows = filtered.map(c => `"${c.nit}","${c.nombre}","${c.contacto}","${c.email}","${c.telefono}","${c.ciudad}","${c.pais}","${c.tipo_documento}","${c.regimen_tributario || ''}","${c.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}"`).join('\n');
                const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
                const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `clientes-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
              }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2.5 text-sm font-medium text-green-700 hover:bg-green-100">
                <FileDown size={14} /> CSV
              </button>
            )}
            <PermisoGate modulo="clientes" accion="crear">
              <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
                <Plus size={16} />
                Nuevo Cliente
              </button>
            </PermisoGate>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Total Clientes', value: clientes.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: 'Nacionales', value: nacionales, icon: MapPin, color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'Internacionales', value: internacionales, icon: Globe, color: 'text-purple-600', bg: 'bg-purple-50' },
            { label: 'Ciudades', value: ciudades, icon: MapPin, color: 'text-orange-600', bg: 'bg-orange-50' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-center gap-2.5">
                <div className={`rounded-lg ${s.bg} p-2`}>
                  <s.icon size={18} className={s.color} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500">{s.label}</p>
                  <p className={`text-xl font-bold ${s.color}`}>{s.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {clientes.length > 0 && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {(() => {
            const byCountry = Object.entries(clientes.reduce((acc, c) => { const p = c.pais || 'Sin país'; acc[p] = (acc[p] || 0) + 1; return acc; }, {} as Record<string, number>)).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);
            const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#f97316', '#ec4899'];
            return (
              <div className="rounded-xl border bg-white p-4 shadow-sm">
                <h3 className="mb-2 text-sm font-semibold text-slate-700">Distribución por País</h3>
                <ResponsiveContainer width="100%" height={140}>
                  <PieChart>
                    <Pie data={byCountry} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`} labelLine={false} style={{ fontSize: '10px' }}>
                      {byCountry.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            );
          })()}
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Top Ciudades</h3>
            <div className="max-h-[140px] space-y-1.5 overflow-y-auto">
              {Object.entries(clientes.reduce((acc, c) => { const city = c.ciudad || 'Sin ciudad'; acc[city] = (acc[city] || 0) + 1; return acc; }, {} as Record<string, number>)).sort(([, a], [, b]) => b - a).slice(0, 8).map(([name, count]) => (
                <div key={name} className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-1.5 text-xs">
                  <span className="font-medium">{name}</span>
                  <span className="text-slate-500">{count} clientes</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 min-h-0 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col">
        <div className="flex-shrink-0 flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            Directorio de Clientes
            {activeFilterCount > 0 && <span className="text-xs font-normal text-slate-500">({filtered.length} de {clientes.length})</span>}
          </h2>
          {activeFilterCount > 0 && (
            <button onClick={() => setFilters(EMPTY_FILTERS)} className="flex items-center gap-1 text-xs text-slate-500 hover:text-red-600 transition-colors">
              <RotateCcw size={12} /> Limpiar filtros
            </button>
          )}
        </div>

        <div className="flex-1 min-h-0 overflow-auto">
          <table className="w-full text-sm min-w-[900px]">
            <thead className="sticky top-0 z-10">
              <tr className="border-b bg-slate-50 text-left text-[11px] font-semibold uppercase text-slate-500">
                <th className="px-3 py-2.5 bg-slate-50 w-[120px]">NIT</th>
                <th className="px-3 py-2.5 bg-slate-50">{t('common.name', t('common.name', 'Nombre'))}</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[130px]">Contacto</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[150px]">Email</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[120px]">Teléfono</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[120px]">Ciudad</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[100px]">País</th>
                <th className="px-3 py-2.5 bg-slate-50 w-[80px] text-right">{t('common.actions', t('common.actions', 'Acciones'))}</th>
              </tr>
              <tr className="border-b bg-slate-50/80">
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <input value={filters.nit} onChange={e => setF('nit', e.target.value)} placeholder="Filtrar..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30" />
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <input value={filters.nombre} onChange={e => setF('nombre', e.target.value)} placeholder="Filtrar..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30" />
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <input value={filters.contacto} onChange={e => setF('contacto', e.target.value)} placeholder="Filtrar..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30" />
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <input value={filters.email} onChange={e => setF('email', e.target.value)} placeholder="Filtrar..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30" />
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <input value={filters.telefono} onChange={e => setF('telefono', e.target.value)} placeholder="Filtrar..."
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30" />
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <select value={filters.ciudad} onChange={e => setF('ciudad', e.target.value)}
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30">
                    <option value="todas">{t('common.all_f', t('common.all_f', 'Todas'))}</option>
                    {ciudades_list.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80">
                  <select value={filters.pais} onChange={e => setF('pais', e.target.value)}
                    className="w-full rounded border border-slate-200 bg-white px-2 py-1 text-xs font-normal outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-400/30">
                    <option value="todos">{t('common.all', t('common.all', 'Todos'))}</option>
                    {paises_list.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </th>
                <th className="px-3 py-1.5 bg-slate-50/80"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-16 text-center">
                    <Building2 size={40} className="mx-auto mb-2 text-slate-300" />
                    <p className="text-sm text-slate-500">No hay clientes que coincidan con los filtros</p>
                  </td>
                </tr>
              ) : paged.map((c) => (
                <tr key={c.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="px-3 py-2.5 font-mono text-xs text-slate-600">{c.nit || '-'}</td>
                  <td className="px-3 py-2.5 font-medium text-slate-900">{c.nombre}</td>
                  <td className="px-3 py-2.5 text-slate-600 text-xs">{c.contacto || '-'}</td>
                  <td className="px-3 py-2.5 text-slate-600 text-xs">{c.email || '-'}</td>
                  <td className="px-3 py-2.5 text-slate-600 text-xs">{c.telefono || '-'}</td>
                  <td className="px-3 py-2.5 text-slate-600 text-xs">{c.ciudad || '-'}</td>
                  <td className="px-3 py-2.5">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      c.pais?.toLowerCase() === 'colombia' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {c.pais || '-'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    <div className="flex justify-end gap-0.5">
                      <button onClick={() => openEdit(c)} className="rounded p-1.5 text-slate-400 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => handleDelete(c)} className="rounded p-1.5 text-slate-400 hover:bg-red-100 hover:text-red-600 transition-colors">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination currentPage={currentPage} totalItems={filtered.length} pageSize={PAGE_SIZE} onPageChange={setCurrentPage} />
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? 'Editar Cliente' : 'Nuevo Cliente'}
              </h2>
              <button onClick={() => setShowModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="max-h-[70vh] overflow-y-auto p-6">
              {error && <p className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Información General</h3>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Nombre / Razón Social *</label>
                  <input value={form.nombre} onChange={(e) => set('nombre', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Contacto</label>
                  <input value={form.contacto} onChange={(e) => set('contacto', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Email</label>
                  <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Teléfono</label>
                  <input value={form.telefono} onChange={(e) => set('telefono', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{t('common.location', t('common.location', 'Ubicación'))}</h3>
              <div className="mb-5 grid grid-cols-3 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">País</label>
                  <input value={form.pais} onChange={(e) => set('pais', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Ciudad</label>
                  <input value={form.ciudad} onChange={(e) => set('ciudad', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Dirección</label>
                  <input value={form.direccion} onChange={(e) => set('direccion', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Datos Tributarios / DIAN</h3>
              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Tipo Documento</label>
                  <select value={form.tipo_documento} onChange={(e) => set('tipo_documento', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="NIT">NIT</option>
                    <option value="CC">Cédula de Ciudadanía</option>
                    <option value="CE">Cédula de Extranjería</option>
                    <option value="Pasaporte">Pasaporte</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Número de Documento</label>
                  <input value={form.nit} onChange={(e) => set('nit', e.target.value)} placeholder="900.123.456-7"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Régimen Tributario</label>
                  <select value={form.regimen_tributario} onChange={(e) => set('regimen_tributario', e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                    <option value="">Sin definir</option>
                    <option value="Responsable IVA">Responsable de IVA</option>
                    <option value="No responsable IVA">No responsable de IVA</option>
                    <option value="Gran contribuyente">Gran contribuyente</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">Actividad Económica (CIIU)</label>
                  <input value={form.actividad_economica} onChange={(e) => set('actividad_economica', e.target.value)} placeholder="ej: 3811 - Recolección de desechos"
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                </div>
              </div>
              <div className="mb-5">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Responsabilidades DIAN</label>
                <input value={form.responsabilidades_dian} onChange={(e) => set('responsabilidades_dian', e.target.value)} placeholder="ej: O-13, O-15, O-23, O-47"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('common.notes', t('common.notes', 'Observaciones'))}</label>
                <textarea value={form.observaciones} onChange={(e) => set('observaciones', e.target.value)} rows={2}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">
              <button onClick={() => setShowModal(false)} className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Cancelar
              </button>
              <button onClick={handleSave} disabled={saving || !form.nombre}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors">
                {saving ? t('common.saving', 'Guardando...') : editingId ? t('common.update', 'Actualizar') : 'Crear Cliente'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
