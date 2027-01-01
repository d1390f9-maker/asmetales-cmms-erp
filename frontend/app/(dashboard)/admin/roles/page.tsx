'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';
import { Plus, Pencil, Trash2, X, Check, Lock, Users, Shield } from 'lucide-react';

interface Rol {
  id: string;
  nombre: string;
  descripcion: string | null;
  color: string;
  permisos: string[];
  es_predefinido: boolean;
  activo: boolean;
  usuarios_count: number;
  created_at: string;
}

const CATEGORIAS = [
  {
    nombre: 'GENERAL',
    color: 'slate',
    modulos: [
      { modulo: 'dashboard', label: 'Dashboard' },
      { modulo: 'portal-cliente', label: 'Portal Cliente' },
    ],
  },
  {
    nombre: 'CMMS',
    color: 'blue',
    modulos: [
      { modulo: 'activos', label: 'Activos' },
      { modulo: 'ot', label: 'Órdenes de Trabajo' },
      { modulo: 'planes-pm', label: 'Planes PM' },
      { modulo: 'inspecciones', label: 'Inspecciones 360°' },
      { modulo: 'horometro', label: 'Horómetro' },
      { modulo: 'matriz-pm', label: 'Matriz Programación PM' },
      { modulo: 'fallas', label: 'Fallas' },
      { modulo: 'codigos-servicio', label: 'Códigos de Servicio' },
    ],
  },
  {
    nombre: 'VENTAS',
    color: 'orange',
    modulos: [
      { modulo: 'facturacion', label: 'Facturación' },
      { modulo: 'cotizaciones', label: 'Cotizaciones' },
      { modulo: 'remisiones', label: 'Remisiones' },
      { modulo: 'pos', label: 'Punto de Venta' },
      { modulo: 'clientes', label: 'Clientes' },
      { modulo: 'ordenes-servicio', label: 'Órdenes de Servicio' },
      { modulo: 'oc-clientes', label: 'OC Clientes' },
    ],
  },
  {
    nombre: 'OPERACIONES',
    color: 'emerald',
    modulos: [
      { modulo: 'productos', label: 'Productos' },
      { modulo: 'inventario', label: 'Inventario' },
      { modulo: 'kardex', label: 'Kardex' },
      { modulo: 'compras', label: 'Compras' },
      { modulo: 'proveedores', label: 'Proveedores' },
      { modulo: 'nomina', label: 'Nómina' },
      { modulo: 'produccion', label: 'Producción/BOM' },
      { modulo: 'registro-horas', label: 'Registro Horas' },
      { modulo: 'consumo-repuestos', label: 'Consumo Repuestos' },
      { modulo: 'presupuesto-pm', label: 'Presupuesto PM' },
    ],
  },
  {
    nombre: 'FINANZAS',
    color: 'violet',
    modulos: [
      { modulo: 'contabilidad', label: 'Contabilidad' },
      { modulo: 'tesoreria', label: 'Tesorería' },
      { modulo: 'cartera', label: 'Cartera' },
      { modulo: 'activos-fijos', label: 'Activos Fijos' },
      { modulo: 'proyectos', label: 'Proyectos' },
    ],
  },
  {
    nombre: 'ADMIN',
    color: 'rose',
    modulos: [
      { modulo: 'usuarios', label: 'Usuarios' },
      { modulo: 'roles', label: 'Roles' },
      { modulo: 'config-dian', label: 'Configuración DIAN' },
      { modulo: 'backups', label: 'Backups' },
    ],
  },
];

const ACCIONES = ['ver', 'crear', 'editar', 'eliminar'] as const;
const ACCION_LABELS: Record<string, string> = { ver: 'Ver', crear: 'Crear', editar: 'Editar', eliminar: 'Eliminar' };

const CAT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  slate: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
  blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  emerald: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  violet: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200' },
  rose: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
};

const COLORS = ['#3b82f6','#06b6d4','#f59e0b','#10b981','#8b5cf6','#f97316','#ec4899','#14b8a6','#6366f1','#ef4444'];

export default function AdminRolesPage() {
  const [roles, setRoles] = useState<Rol[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRol, setSelectedRol] = useState<Rol | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [permisos, setPermisos] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const { t } = useTranslation();

  const load = useCallback(async () => {
    try {
      const res = await api.get('/roles');
      setRoles(res.data);
      if (res.data.length > 0 && !selectedRol) {
        setSelectedRol(res.data[0]);
      }
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditingId(null);
    setNombre('');
    setDescripcion('');
    setColor(COLORS[roles.length % COLORS.length]);
    setPermisos(new Set());
    setError('');
    setShowModal(true);
  };

  const openEdit = (r: Rol) => {
    if (r.es_predefinido) return;
    setEditingId(r.id);
    setNombre(r.nombre);
    setDescripcion(r.descripcion || '');
    setColor(r.color || '#3b82f6');
    setPermisos(new Set(r.permisos || []));
    setError('');
    setShowModal(true);
  };

  const togglePermiso = (key: string) => {
    setPermisos((prev) => {
      const next = new Set(prev);
      next.delete('*');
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
      next.delete('*');
      keys.forEach((k) => (allSet ? next.delete(k) : next.add(k)));
      return next;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      const payload = { nombre, descripcion, color, permisos: Array.from(permisos) };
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

  const handleDelete = async (r: Rol) => {
    if (r.es_predefinido) return;
    if (!confirm(`¿Eliminar el rol "${r.nombre}"?`)) return;
    try {
      await api.delete(`/roles/${r.id}`);
      if (selectedRol?.id === r.id) setSelectedRol(null);
      await load();
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Error al eliminar');
    }
  };

  const isFullAccess = (perms: string[]) => perms?.includes('*');
  const hasPermiso = (perms: string[], key: string) => perms?.includes('*') || perms?.includes(key);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Shield size={28} className="text-blue-600" />
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('admin.roles_and_permissions', 'Roles y Permisos')}</h1>
            <p className="text-sm text-slate-500">{t('admin.roles_subtitle', 'Gestión de acceso por módulo del sistema')}</p>
          </div>
        </div>
        <PermisoGate modulo="roles" accion="crear">
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Plus size={16} />
          {t('admin.roles_new', 'Nuevo Rol')}
        </button>
        </PermisoGate>
      </div>

      <div className="flex gap-6" style={{ minHeight: 'calc(100vh - 220px)' }}>
        {/* Panel izquierdo: Lista de roles */}
        <div className="w-80 flex-shrink-0">
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 px-4 py-3">
              <h2 className="text-sm font-semibold text-slate-700">{t('admin.roles_system', 'Roles del Sistema')}</h2>
            </div>
            <div className="divide-y divide-slate-100">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setSelectedRol(r)}
                  className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                    selectedRol?.id === r.id ? 'bg-blue-50' : 'hover:bg-slate-50'
                  }`}
                >
                  <div
                    className="h-8 w-8 flex-shrink-0 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: r.color || '#3b82f6' }}
                  >
                    {r.nombre.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-sm font-medium truncate ${selectedRol?.id === r.id ? 'text-blue-900' : 'text-slate-900'}`}>
                        {r.nombre}
                      </span>
                      {r.es_predefinido && <Lock size={12} className="flex-shrink-0 text-slate-400" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Users size={10} />
                        {r.usuarios_count} {r.usuarios_count !== 1 ? t('admin.roles_users', 'usuarios') : t('admin.roles_user', 'usuario')}
                      </span>
                      {r.es_predefinido && (
                        <span className="text-[10px] text-slate-400">{t('admin.roles_predefined', 'Predefinido')}</span>
                      )}
                    </div>
                  </div>
                  {!r.es_predefinido && (
                    <div className="flex gap-0.5 flex-shrink-0">
                      <PermisoGate modulo="roles" accion="editar">
                      <button
                        onClick={(e) => { e.stopPropagation(); openEdit(r); }}
                        className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-blue-600"
                      >
                        <Pencil size={12} />
                      </button>
                      </PermisoGate>
                      <PermisoGate modulo="roles" accion="eliminar">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleDelete(r); }}
                        className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-red-600"
                      >
                        <Trash2 size={12} />
                      </button>
                      </PermisoGate>
                    </div>
                  )}
                </button>
              ))}
            </div>
            <div className="border-t border-slate-100 px-4 py-2.5">
              <p className="text-[11px] text-slate-400">{roles.length} {t('admin.roles_total', 'roles en total')}</p>
            </div>
          </div>
        </div>

        {/* Panel derecho: Matriz de permisos */}
        <div className="flex-1 min-w-0">
          {selectedRol ? (
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              {/* Header del rol seleccionado */}
              <div className="flex items-center gap-4 border-b border-slate-100 px-6 py-4">
                <div
                  className="h-10 w-10 rounded-lg flex items-center justify-center text-white text-lg font-bold"
                  style={{ backgroundColor: selectedRol.color || '#3b82f6' }}
                >
                  {selectedRol.nombre.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-900">{selectedRol.nombre}</h2>
                    {selectedRol.es_predefinido && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                        <Lock size={10} /> {t('admin.roles_predefined', 'Predefinido')}
                      </span>
                    )}
                    {isFullAccess(selectedRol.permisos) && (
                      <span className="inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                        {t('admin.roles_full_access', 'Acceso total')}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-500">{selectedRol.descripcion || t('admin.roles_no_description', 'Sin descripción')}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-900">{selectedRol.usuarios_count}</div>
                  <div className="text-xs text-slate-500">{selectedRol.usuarios_count !== 1 ? t('admin.roles_users', 'usuarios') : t('admin.roles_user', 'usuario')}</div>
                </div>
              </div>

              {/* Matriz de permisos */}
              <div className="p-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm min-w-[640px]">
                    <thead className="sticky top-0 z-10">
                      <tr className="border-b border-slate-200">
                        <th className="pb-3 pl-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">{t('admin.roles_module', 'Módulo')}</th>
                        {ACCIONES.map((a) => (
                          <th key={a} className="pb-3 text-center text-xs font-semibold uppercase tracking-wider text-slate-500 w-20">
                            {t(`admin.roles_action_${a}`, ACCION_LABELS[a])}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {CATEGORIAS.map((cat) => {
                        const colors = CAT_COLORS[cat.color] || CAT_COLORS.slate;
                        return (
                          <Fragment key={cat.nombre}>
                            <tr>
                              <td colSpan={5} className={`${colors.bg} px-3 py-2 text-[11px] font-bold uppercase tracking-wider ${colors.text}`}>
                                {t(`admin.roles_cat_${cat.nombre.toLowerCase()}`, cat.nombre)}
                              </td>
                            </tr>
                            {cat.modulos.map((m) => (
                              <tr key={m.modulo} className="border-b border-slate-50 hover:bg-slate-50/50">
                                <td className="py-2.5 pl-6 text-sm text-slate-700">{t(`admin.roles_mod_${m.modulo}`, m.label)}</td>
                                {ACCIONES.map((a) => {
                                  const key = `${m.modulo}:${a}`;
                                  const has = hasPermiso(selectedRol.permisos, key);
                                  return (
                                    <td key={a} className="py-2.5 text-center">
                                      <div className={`mx-auto inline-flex h-6 w-6 items-center justify-center rounded ${
                                        has
                                          ? 'bg-blue-600 text-white'
                                          : 'border border-slate-200 text-transparent'
                                      }`}>
                                        <Check size={14} />
                                      </div>
                                    </td>
                                  );
                                })}
                              </tr>
                            ))}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                {selectedRol.es_predefinido && (
                  <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 px-4 py-3">
                    <p className="text-xs text-amber-700">
                      <Lock size={12} className="mr-1.5 inline" />
                      {t('admin.roles_predefined_warning', 'Los permisos de los roles predefinidos no se pueden modificar. Crea un rol personalizado para definir accesos específicos.')}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50">
              <div className="text-center">
                <Shield size={48} className="mx-auto mb-3 text-slate-300" />
                <p className="text-sm text-slate-500">{t('admin.roles_select_to_view', 'Selecciona un rol para ver sus permisos')}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal crear/editar rol personalizado */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="w-full max-w-3xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? t('admin.roles_edit', 'Editar Rol') : t('admin.roles_new_custom', 'Nuevo Rol Personalizado')}
              </h2>
              <button onClick={() => setShowModal(false)} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {error && <p className="mb-4 rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-sm text-red-600">{error}</p>}

              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('admin.roles_name_label', 'Nombre del rol')} *</label>
                  <input
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder={t('admin.roles_name_placeholder', 'ej: Supervisor, Contable, Operario')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('admin.roles_description_label', 'Descripción')}</label>
                  <input
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    placeholder={t('admin.roles_description_placeholder', 'Breve descripción del rol')}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>

              <div className="mb-5">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">{t('admin.roles_color', 'Color')}</label>
                <div className="flex gap-2">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      className={`h-8 w-8 rounded-lg transition-all ${color === c ? 'ring-2 ring-offset-2 ring-blue-500 scale-110' : 'hover:scale-105'}`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-semibold text-slate-700">{t('admin.roles_permissions_by_module', 'Permisos por módulo')}</label>
                <button
                  onClick={() => setPermisos(new Set(['*']))}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    permisos.has('*')
                      ? 'bg-amber-100 text-amber-700'
                      : 'border border-slate-300 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {permisos.has('*') ? t('admin.roles_full_access_active', 'Acceso total activado') : t('admin.roles_grant_full_access', 'Dar acceso total')}
                </button>
              </div>

              {!permisos.has('*') && (
                <div className="max-h-80 overflow-y-auto rounded-lg border border-slate-200">
                  <table className="w-full text-xs">
                    <thead className="sticky top-0 z-10 border-b bg-slate-50">
                      <tr>
                        <th className="px-3 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t('admin.roles_module', 'Módulo')}</th>
                        {ACCIONES.map((a) => (
                          <th key={a} className="px-2 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t(`admin.roles_action_${a}`, ACCION_LABELS[a])}</th>
                        ))}
                        <th className="px-2 py-2.5 text-center text-[10px] font-semibold uppercase tracking-wider text-slate-500">{t('admin.roles_all', 'Todos')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {CATEGORIAS.map((cat) => {
                        const colors = CAT_COLORS[cat.color] || CAT_COLORS.slate;
                        return (
                          <Fragment key={cat.nombre}>
                            <tr>
                              <td colSpan={6} className={`${colors.bg} px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider ${colors.text}`}>
                                {t(`admin.roles_cat_${cat.nombre.toLowerCase()}`, cat.nombre)}
                              </td>
                            </tr>
                            {cat.modulos.map((m) => (
                              <tr key={m.modulo} className="border-b border-slate-50 hover:bg-slate-50">
                                <td className="px-3 py-2 pl-5 font-medium text-slate-700">{t(`admin.roles_mod_${m.modulo}`, m.label)}</td>
                                {ACCIONES.map((a) => {
                                  const key = `${m.modulo}:${a}`;
                                  return (
                                    <td key={a} className="px-2 py-2 text-center">
                                      <button
                                        onClick={() => togglePermiso(key)}
                                        className={`inline-flex h-5 w-5 items-center justify-center rounded transition-colors ${
                                          permisos.has(key) ? 'bg-blue-600 text-white' : 'border border-slate-300 text-transparent hover:border-blue-400'
                                        }`}
                                      >
                                        <Check size={12} />
                                      </button>
                                    </td>
                                  );
                                })}
                                <td className="px-2 py-2 text-center">
                                  <button
                                    onClick={() => toggleAllForModule(m.modulo)}
                                    className="text-[10px] font-medium text-blue-600 hover:text-blue-800"
                                  >
                                    {ACCIONES.every((a) => permisos.has(`${m.modulo}:${a}`)) ? t('admin.roles_remove', 'Quitar') : t('admin.roles_all', 'Todos')}
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-200 px-6 py-4">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !nombre}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
              >
                {saving ? 'Guardando...' : editingId ? 'Actualizar' : 'Crear Rol'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Fragment({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
