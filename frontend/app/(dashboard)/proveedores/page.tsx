'use client';

import { useEffect, useState, useMemo } from 'react';
import { FileDown } from 'lucide-react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Proveedor {
  id: string;
  nit: string;
  nombre: string;
  contacto: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  pais: string;
  categorias: string;
  activo: boolean;
}

const emptyForm = { nit: '', nombre: '', contacto: '', email: '', telefono: '', direccion: '', ciudad: '', pais: 'Colombia', categorias: '' };

export default function ProveedoresPage() {
  const [proveedores, setProveedores] = useState<Proveedor[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    nit: '', nombre: '', contacto: '', email: '', telefono: '', ciudad: '', estado: 'todos',
  });

  const { t } = useTranslation();
  useEffect(() => { load(); }, []);

  const load = () => {
    setLoading(true);
    api.get('/proveedores').then(r => setProveedores(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  const guardar = async () => {
    setSaving(true);
    try {
      if (editId) {
        await api.put(`/proveedores/${editId}`, form);
      } else {
        await api.post('/proveedores', form);
      }
      setShowForm(false);
      setEditId(null);
      setForm(emptyForm);
      load();
    } catch { /* */ }
    setSaving(false);
  };

  const editar = (p: Proveedor) => {
    setForm({ nit: p.nit || '', nombre: p.nombre, contacto: p.contacto || '', email: p.email || '', telefono: p.telefono || '', direccion: p.direccion || '', ciudad: p.ciudad || '', pais: p.pais || 'Colombia', categorias: p.categorias || '' });
    setEditId(p.id);
    setShowForm(true);
  };

  const toggleActivo = async (p: Proveedor) => {
    await api.put(`/proveedores/${p.id}`, { activo: !p.activo });
    load();
  };

  const activeFilterCount = useMemo(() =>
    Object.entries(filters).filter(([k, v]) => k === 'estado' ? v !== 'todos' : v !== '').length, [filters]);

  const ciudades = useMemo(() =>
    [...new Set(proveedores.map(p => p.ciudad).filter(Boolean))].sort(), [proveedores]);

  const filtered = useMemo(() => proveedores.filter(p => {
    if (filters.nit && !(p.nit || '').toLowerCase().includes(filters.nit.toLowerCase())) return false;
    if (filters.nombre && !p.nombre.toLowerCase().includes(filters.nombre.toLowerCase())) return false;
    if (filters.contacto && !(p.contacto || '').toLowerCase().includes(filters.contacto.toLowerCase())) return false;
    if (filters.email && !(p.email || '').toLowerCase().includes(filters.email.toLowerCase())) return false;
    if (filters.telefono && !(p.telefono || '').toLowerCase().includes(filters.telefono.toLowerCase())) return false;
    if (filters.ciudad && filters.ciudad !== 'todas' && p.ciudad !== filters.ciudad) return false;
    if (filters.estado === 'activo' && !p.activo) return false;
    if (filters.estado === 'inactivo' && p.activo) return false;
    return true;
  }), [proveedores, filters]);

  const resetFilters = () => setFilters({ nit: '', nombre: '', contacto: '', email: '', telefono: '', ciudad: '', estado: 'todos' });

  if (loading) {
    return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" /></div>;
  }

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('proveedores.title', 'Proveedores')}</h1>
        <div className="flex gap-2">
          {filtered.length > 0 && (
            <button onClick={() => {
              const header = 'NIT,Nombre,Contacto,Email,Teléfono,Ciudad,País,Categorías,Estado\n';
              const rows = filtered.map(p => `"${p.nit}","${p.nombre}","${p.contacto}","${p.email}","${p.telefono}","${p.ciudad}","${p.pais}","${p.categorias}","${p.activo ? 'Activo' : 'Inactivo'}"`).join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `proveedores-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
            }} className="flex items-center gap-1.5 rounded-lg border border-green-300 bg-green-50 px-3 py-2 text-sm font-medium text-green-700 hover:bg-green-100">
              <FileDown size={14} /> CSV
            </button>
          )}
          <button onClick={() => { setShowFilters(!showFilters); }} className="relative rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
            {t('common.filter', 'Filtros')}
            {activeFilterCount > 0 && <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{activeFilterCount}</span>}
          </button>
          <PermisoGate modulo="productos" accion="crear">
            <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm(emptyForm); }} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              {showForm ? t('common.cancel', 'Cancelar') : t('proveedores.new_supplier', '+ Nuevo Proveedor')}
            </button>
          </PermisoGate>
        </div>
      </div>

      {proveedores.length > 0 && (
        <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('proveedores.total_suppliers', 'Total Proveedores')}</p>
            <p className="text-2xl font-bold text-blue-600">{proveedores.length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('proveedores.active_suppliers', 'Activos')}</p>
            <p className="text-2xl font-bold text-green-600">{proveedores.filter(p => p.activo).length}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('proveedores.countries', 'Países')}</p>
            <p className="text-2xl font-bold text-purple-600">{new Set(proveedores.map(p => p.pais).filter(Boolean)).size}</p>
          </div>
          <div className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500">{t('proveedores.cities', 'Ciudades')}</p>
            <p className="text-2xl font-bold text-amber-600">{new Set(proveedores.map(p => p.ciudad).filter(Boolean)).size}</p>
          </div>
        </div>
      )}

      {showFilters && (
        <div className="mb-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-slate-700">{t('proveedores.advanced_filters', 'Filtros avanzados')}</span>
            {activeFilterCount > 0 && <button onClick={resetFilters} className="text-xs text-blue-600 hover:underline">{t('proveedores.clear_filters', 'Limpiar filtros')}</button>}
          </div>
          <div className="grid gap-3 sm:grid-cols-4">
            <input placeholder={t('proveedores.filter_nit', 'NIT...')} value={filters.nit} onChange={e => setFilters({ ...filters, nit: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input placeholder={t('proveedores.filter_name', 'Nombre...')} value={filters.nombre} onChange={e => setFilters({ ...filters, nombre: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input placeholder={t('proveedores.filter_contact', 'Contacto...')} value={filters.contacto} onChange={e => setFilters({ ...filters, contacto: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input placeholder={t('proveedores.filter_email', 'Email...')} value={filters.email} onChange={e => setFilters({ ...filters, email: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <input placeholder={t('proveedores.filter_phone', 'Teléfono...')} value={filters.telefono} onChange={e => setFilters({ ...filters, telefono: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <select value={filters.ciudad} onChange={e => setFilters({ ...filters, ciudad: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="">{t('proveedores.all_cities', 'Todas las ciudades')}</option>
              {ciudades.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={filters.estado} onChange={e => setFilters({ ...filters, estado: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
              <option value="todos">{t('proveedores.all_statuses', 'Todos los estados')}</option>
              <option value="activo">{t('common.active', 'Activo')}</option>
              <option value="inactivo">{t('common.inactive', 'Inactivo')}</option>
            </select>
          </div>
        </div>
      )}

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">{editId ? t('proveedores.edit_supplier', 'Editar Proveedor') : t('proveedores.new_supplier_title', 'Nuevo Proveedor')}</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">NIT</label><input value={form.nit} onChange={e => setForm({ ...form, nit: e.target.value })} placeholder="900.123.456-1" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.business_name', 'Nombre / Razón Social')}</label><input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.contact', 'Contacto')}</label><input value={form.contacto} onChange={e => setForm({ ...form, contacto: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Email</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.phone', 'Teléfono')}</label><input value={form.telefono} onChange={e => setForm({ ...form, telefono: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.city', 'Ciudad')}</label><input value={form.ciudad} onChange={e => setForm({ ...form, ciudad: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.country', 'País')}</label><input value={form.pais} onChange={e => setForm({ ...form, pais: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-2"><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.address', 'Dirección')}</label><input value={form.direccion} onChange={e => setForm({ ...form, direccion: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">{t('proveedores.categories_label', 'Categorías (separadas por coma)')}</label><input value={form.categorias} onChange={e => setForm({ ...form, categorias: e.target.value })} placeholder={t('proveedores.categories_placeholder', 'Repuestos, Filtros, Lubricantes, Servicios')} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
          </div>
          <div className="mt-4 flex justify-end">
            <button onClick={guardar} disabled={saving || !form.nombre} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">
              {editId ? t('proveedores.save_changes', 'Guardar Cambios') : t('proveedores.create_supplier', 'Crear Proveedor')}
            </button>
          </div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="max-h-[70vh] overflow-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
              <tr>
                <th className="bg-slate-50 px-4 py-3">NIT</th>
                <th className="bg-slate-50 px-4 py-3">{t('common.name', 'Nombre')}</th>
                <th className="bg-slate-50 px-4 py-3">{t('proveedores.contact', 'Contacto')}</th>
                <th className="bg-slate-50 px-4 py-3">Email</th>
                <th className="bg-slate-50 px-4 py-3">{t('proveedores.phone', 'Teléfono')}</th>
                <th className="bg-slate-50 px-4 py-3">{t('proveedores.city', 'Ciudad')}</th>
                <th className="bg-slate-50 px-4 py-3">{t('proveedores.categories', 'Categorías')}</th>
                <th className="bg-slate-50 px-4 py-3 text-center">{t('common.status', 'Estado')}</th>
                <th className="bg-slate-50 px-4 py-3 text-right">{t('common.actions', 'Acciones')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(p => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{p.nit || '-'}</td>
                  <td className="px-4 py-3 font-medium">{p.nombre}</td>
                  <td className="px-4 py-3">{p.contacto || '-'}</td>
                  <td className="px-4 py-3 text-xs">{p.email || '-'}</td>
                  <td className="px-4 py-3">{p.telefono || '-'}</td>
                  <td className="px-4 py-3">{p.ciudad || '-'}</td>
                  <td className="px-4 py-3">
                    {p.categorias ? p.categorias.split(',').map((c, i) => (
                      <span key={i} className="mr-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{c.trim()}</span>
                    )) : '-'}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => toggleActivo(p)} className={`rounded-full px-2 py-0.5 text-xs font-medium ${p.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => editar(p)} className="mr-2 text-xs text-blue-600 hover:underline">{t('common.edit', 'Editar')}</button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-slate-400">
                  {proveedores.length === 0 ? t('proveedores.no_suppliers', 'No hay proveedores registrados') : t('proveedores.no_results_filtered', 'No se encontraron proveedores con los filtros aplicados')}
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500">
          {filtered.length} {t('common.of', 'de')} {proveedores.length} {t('proveedores.suppliers', 'proveedores')}
        </div>
      </div>
    </div>
  );
}
