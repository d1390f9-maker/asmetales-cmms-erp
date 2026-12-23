'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import api from '@/lib/api';
import { Users, Globe, MapPin, Plus, Pencil, Trash2, X, Search, Building2, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import PermisoGate from '@/components/permiso-gate';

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

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({ nit: '', nombre: '', contacto: '', email: '', telefono: '', ciudad: 'todas', pais: 'todos' });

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

  const clearFilters = () => setFilters({ nit: '', nombre: '', contacto: '', email: '', telefono: '', ciudad: 'todas', pais: 'todos' });

  const nacionales = clientes.filter((c) => c.pais?.toLowerCase() === 'colombia').length;
  const internacionales = clientes.length - nacionales;
  const ciudades = new Set(clientes.map((c) => c.ciudad).filter(Boolean)).size;

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setShowModal(true);
  };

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
      setError(err?.response?.data?.message || 'Error al guardar');
    }
    setSaving(false);
  };

  const handleDelete = async (c: Cliente) => {
    if (!confirm(`¿Eliminar el cliente "${c.nombre}"?`)) return;
    try {
      await api.delete(`/clientes/${c.id}`);
      await load();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error al eliminar');
    }
  };

  const set = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }));

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Building2 size={28} className="text-blue-600" />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Clientes</h1>
            <p className="text-sm text-slate-500">Gestión de clientes y datos tributarios</p>
          </div>
        </div>
        <PermisoGate modulo="clientes" accion="crear">
          <button onClick={openCreate} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors">
            <Plus size={16} />
            Nuevo Cliente
          </button>
        </PermisoGate>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        {[
          { label: 'Total Clientes', value: clientes.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Nacionales', value: nacionales, icon: MapPin, color: 'text-green-600', bg: 'bg-green-50' },
          { label: 'Internacionales', value: internacionales, icon: Globe, color: 'text-purple-600', bg: 'bg-purple-50' },
          { label: 'Ciudades', value: ciudades, icon: MapPin, color: 'text-orange-600', bg: 'bg-orange-50' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg ${s.bg} p-2`}>
                <s.icon size={20} className={s.color} />
              </div>
              <div>
                <p className="text-xs text-slate-500">{s.label}</p>
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Search + Table */}
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <h2 className="font-semibold text-slate-900">
            Directorio de Clientes
            {activeFilterCount > 0 && <span className="ml-2 text-xs font-normal text-slate-500">({filtered.length} de {clientes.length})</span>}
          </h2>
          <div className="flex items-center gap-2">
            <button onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                activeFilterCount > 0 ? 'border-blue-300 bg-blue-50 text-blue-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}>
              <Filter size={14} /> Filtros
              {activeFilterCount > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">{activeFilterCount}</span>}
              {showFilters ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
            {activeFilterCount > 0 && <button onClick={clearFilters} className="text-xs text-slate-500 hover:text-red-600">Limpiar</button>}
          </div>
        </div>

        {showFilters && (
          <div className="border-b bg-slate-50/50 px-6 py-4">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">NIT</label>
                <input value={filters.nit} onChange={e => setFilters({...filters, nit: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">Nombre</label>
                <input value={filters.nombre} onChange={e => setFilters({...filters, nombre: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">Contacto</label>
                <input value={filters.contacto} onChange={e => setFilters({...filters, contacto: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">Email</label>
                <input value={filters.email} onChange={e => setFilters({...filters, email: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">Teléfono</label>
                <input value={filters.telefono} onChange={e => setFilters({...filters, telefono: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500" placeholder="Buscar..." />
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">Ciudad</label>
                <select value={filters.ciudad} onChange={e => setFilters({...filters, ciudad: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todas">Todas</option>
                  {ciudades_list.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-[10px] font-semibold uppercase text-slate-500">País</label>
                <select value={filters.pais} onChange={e => setFilters({...filters, pais: e.target.value})}
                  className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs outline-none focus:border-blue-500">
                  <option value="todos">Todos</option>
                  {paises_list.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="p-12 text-center">
            <Building2 size={48} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">{search ? 'Sin resultados para la búsqueda' : 'No hay clientes registrados'}</p>
          </div>
        ) : (
          <div className="overflow-auto max-h-[calc(100vh-420px)]">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 bg-slate-50">NIT</th>
                  <th className="px-4 py-3 bg-slate-50">Nombre</th>
                  <th className="px-4 py-3 bg-slate-50">Contacto</th>
                  <th className="px-4 py-3 bg-slate-50">Email</th>
                  <th className="px-4 py-3 bg-slate-50">Teléfono</th>
                  <th className="px-4 py-3 bg-slate-50">Ciudad</th>
                  <th className="px-4 py-3 bg-slate-50">País</th>
                  <th className="px-4 py-3 bg-slate-50 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-mono text-xs">{c.nit || '-'}</td>
                    <td className="px-4 py-3 font-medium text-slate-900">{c.nombre}</td>
                    <td className="px-4 py-3 text-slate-600">{c.contacto || '-'}</td>
                    <td className="px-4 py-3 text-slate-600">{c.email || '-'}</td>
                    <td className="px-4 py-3 text-slate-600">{c.telefono || '-'}</td>
                    <td className="px-4 py-3 text-slate-600">{c.ciudad || '-'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                        c.pais?.toLowerCase() === 'colombia' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {c.pais || '-'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => openEdit(c)} className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-blue-600">
                          <Pencil size={14} />
                        </button>
                        <button onClick={() => handleDelete(c)} className="rounded p-1.5 text-slate-400 hover:bg-slate-200 hover:text-red-600">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-slate-100 px-4 py-2.5">
          <p className="text-[11px] text-slate-400">{filtered.length} de {clientes.length} clientes</p>
        </div>
      </div>

      {/* Create/Edit Modal */}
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

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Ubicación</h3>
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
                <label className="mb-1.5 block text-xs font-medium text-slate-700">Observaciones</label>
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
                {saving ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear Cliente'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
