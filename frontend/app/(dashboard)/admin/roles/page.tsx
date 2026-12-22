'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react';

interface Rol {
  id: string;
  nombre: string;
  permisos: string[];
  activo: boolean;
  created_at: string;
}

const PERMISOS_CMMS = [
  { modulo: 'activos', label: 'Activos' },
  { modulo: 'ot', label: 'Órdenes de Trabajo' },
  { modulo: 'planes-pm', label: 'Planes PM' },
  { modulo: 'clientes', label: 'Clientes' },
  { modulo: 'inventario', label: 'Inventario' },
  { modulo: 'cotizaciones', label: 'Cotizaciones' },
  { modulo: 'kardex', label: 'Kardex' },
];

const PERMISOS_ERP = [
  { modulo: 'contabilidad', label: 'Contabilidad' },
  { modulo: 'facturacion', label: 'Facturación' },
  { modulo: 'cartera', label: 'Cartera' },
  { modulo: 'compras', label: 'Compras' },
  { modulo: 'tesoreria', label: 'Tesorería' },
  { modulo: 'nomina', label: 'Nómina' },
  { modulo: 'activos-fijos', label: 'Activos Fijos' },
  { modulo: 'produccion', label: 'Producción' },
  { modulo: 'pos', label: 'POS' },
  { modulo: 'ordenes-servicio', label: 'Órdenes de Servicio' },
  { modulo: 'proyectos', label: 'Proyectos' },
];

const ACCIONES = ['ver', 'crear', 'editar', 'eliminar'];

export default function AdminRolesPage() {
  const [roles, setRoles] = useState<Rol[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [permisos, setPermisos] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await api.get('/roles');
      setRoles(res.data);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditingId(null);
    setNombre('');
    setPermisos(new Set());
    setError('');
    setShowModal(true);
  };

  const openEdit = (r: Rol) => {
    setEditingId(r.id);
    setNombre(r.nombre);
    setPermisos(new Set(r.permisos || []));
    setError('');
    setShowModal(true);
  };

  const togglePermiso = (key: string) => {
    setPermisos((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleAllForModule = (modulo: string) => {
    const keys = ACCIONES.map((a) => `${modulo}:${a}`);
    const allSet = keys.every((k) => permisos.has(k));
    setPermisos((prev) => {
      const next = new Set(prev);
      keys.forEach((k) => (allSet ? next.delete(k) : next.add(k)));
      return next;
    });
  };

  const selectAll = () => {
    setPermisos(new Set(['*']));
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = { nombre, permisos: Array.from(permisos) };
      if (editingId) {
        await api.put(`/roles/${editingId}`, payload);
      } else {
        await api.post('/roles', payload);
      }
      setShowModal(false);
      await load();
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al guardar');
    }
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Eliminar este rol?')) return;
    await api.delete(`/roles/${id}`);
    await load();
  };

  const isFullAccess = permisos.has('*');

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Roles y Permisos</h1>
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={16} />
          Nuevo Rol
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roles.map((r) => (
          <div key={r.id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-3 flex items-start justify-between">
              <div>
                <h3 className="text-base font-semibold capitalize text-slate-900">{r.nombre}</h3>
                <p className="text-xs text-slate-500">
                  {r.permisos?.includes('*')
                    ? 'Acceso total'
                    : `${(r.permisos || []).length} permisos`}
                </p>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={() => openEdit(r)}
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(r.id)}
                  className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-red-600"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-1">
              {r.permisos?.includes('*') ? (
                <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                  Acceso total (*)
                </span>
              ) : (
                (r.permisos || []).slice(0, 8).map((p) => (
                  <span
                    key={p}
                    className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600"
                  >
                    {p}
                  </span>
                ))
              )}
              {(r.permisos || []).length > 8 && !r.permisos?.includes('*') && (
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-500">
                  +{r.permisos.length - 8} más
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs text-slate-400">{roles.length} roles</p>

      {/* Modal crear/editar */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? 'Editar Rol' : 'Nuevo Rol'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            {error && <p className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-600">{error}</p>}

            <div className="mb-4">
              <label className="mb-1 block text-xs font-medium text-slate-700">Nombre del rol *</label>
              <input
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                placeholder="ej: supervisor, contable, operario"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-semibold text-slate-700">Permisos</label>
              <button
                onClick={selectAll}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  isFullAccess
                    ? 'bg-amber-100 text-amber-700'
                    : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {isFullAccess ? 'Acceso total activado' : 'Dar acceso total (*)'}
              </button>
            </div>

            {!isFullAccess && (
              <div className="max-h-72 overflow-y-auto rounded-lg border border-slate-200">
                <table className="w-full text-xs">
                  <thead className="sticky top-0 border-b bg-slate-50 text-left text-[10px] font-medium uppercase text-slate-500">
                    <tr>
                      <th className="px-3 py-2">Módulo</th>
                      {ACCIONES.map((a) => (
                        <th key={a} className="px-2 py-2 text-center">{a}</th>
                      ))}
                      <th className="px-2 py-2 text-center">Todos</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr><td colSpan={6} className="bg-blue-50 px-3 py-1.5 text-[10px] font-semibold uppercase text-blue-700">CMMS</td></tr>
                    {PERMISOS_CMMS.map((m) => (
                      <tr key={m.modulo} className="hover:bg-slate-50">
                        <td className="px-3 py-1.5 font-medium text-slate-700">{m.label}</td>
                        {ACCIONES.map((a) => {
                          const key = `${m.modulo}:${a}`;
                          return (
                            <td key={a} className="px-2 py-1.5 text-center">
                              <button
                                onClick={() => togglePermiso(key)}
                                className={`inline-flex h-5 w-5 items-center justify-center rounded ${
                                  permisos.has(key) ? 'bg-blue-600 text-white' : 'border border-slate-300 text-transparent hover:border-blue-400'
                                }`}
                              >
                                <Check size={12} />
                              </button>
                            </td>
                          );
                        })}
                        <td className="px-2 py-1.5 text-center">
                          <button
                            onClick={() => toggleAllForModule(m.modulo)}
                            className="text-[10px] font-medium text-blue-600 hover:text-blue-800"
                          >
                            {ACCIONES.every((a) => permisos.has(`${m.modulo}:${a}`)) ? 'Quitar' : 'Todos'}
                          </button>
                        </td>
                      </tr>
                    ))}
                    <tr><td colSpan={6} className="bg-emerald-50 px-3 py-1.5 text-[10px] font-semibold uppercase text-emerald-700">ERP</td></tr>
                    {PERMISOS_ERP.map((m) => (
                      <tr key={m.modulo} className="hover:bg-slate-50">
                        <td className="px-3 py-1.5 font-medium text-slate-700">{m.label}</td>
                        {ACCIONES.map((a) => {
                          const key = `${m.modulo}:${a}`;
                          return (
                            <td key={a} className="px-2 py-1.5 text-center">
                              <button
                                onClick={() => togglePermiso(key)}
                                className={`inline-flex h-5 w-5 items-center justify-center rounded ${
                                  permisos.has(key) ? 'bg-emerald-600 text-white' : 'border border-slate-300 text-transparent hover:border-emerald-400'
                                }`}
                              >
                                <Check size={12} />
                              </button>
                            </td>
                          );
                        })}
                        <td className="px-2 py-1.5 text-center">
                          <button
                            onClick={() => toggleAllForModule(m.modulo)}
                            className="text-[10px] font-medium text-emerald-600 hover:text-emerald-800"
                          >
                            {ACCIONES.every((a) => permisos.has(`${m.modulo}:${a}`)) ? 'Quitar' : 'Todos'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !nombre}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
