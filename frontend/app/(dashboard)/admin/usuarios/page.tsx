'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '@/lib/api';
import { useAuth } from '@/lib/auth';
import PermisoGate from '@/components/permiso-gate';
import { Shield, UserPlus, Pencil, KeyRound, ToggleLeft, ToggleRight, X, Search } from 'lucide-react';
import { useTranslation } from '@/lib/i18n-context';

interface Rol {
  id: string;
  nombre: string;
}

interface Cliente {
  id: string;
  nombre: string;
  nit: string;
}

interface Usuario {
  id: string;
  nombre: string;
  email: string;
  cargo: string;
  telefono: string;
  activo: boolean;
  es_super_admin: boolean;
  ultimo_acceso: string | null;
  rol_id: string | null;
  rol: Rol | null;
  cliente_id: string | null;
  created_at: string;
}

const emptyForm = { nombre: '', email: '', password: '', rol_id: '', telefono: '', cargo: '', cliente_id: '' };

export default function AdminUsuariosPage() {
  const { user } = useAuth();
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [roles, setRoles] = useState<Rol[]>([]);
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [resetId, setResetId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isSuperAdmin = user?.es_super_admin === true;
  const { t } = useTranslation();

  const [filtroNombre, setFiltroNombre] = useState('');
  const [filtroEmail, setFiltroEmail] = useState('');
  const [filtroRol, setFiltroRol] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [filtroCargo, setFiltroCargo] = useState('');

  const load = useCallback(async () => {
    try {
      const [uRes, rRes, cRes] = await Promise.all([api.get('/usuarios'), api.get('/roles'), api.get('/clientes')]);
      setUsuarios(uRes.data);
      setRoles(rRes.data);
      setClientes(cRes.data);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError('');
    setShowModal(true);
  };

  const openEdit = (u: Usuario) => {
    setEditingId(u.id);
    setForm({
      nombre: u.nombre,
      email: u.email,
      password: '',
      rol_id: u.rol_id || '',
      telefono: u.telefono || '',
      cargo: u.cargo || '',
      cliente_id: u.cliente_id || '',
    });
    setError('');
    setShowModal(true);
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        const payload: Record<string, any> = {
          nombre: form.nombre,
          email: form.email,
          rol_id: form.rol_id || undefined,
          telefono: form.telefono,
          cargo: form.cargo,
          cliente_id: form.cliente_id || null,
        };
        if (form.password) payload.password = form.password;
        await api.put(`/usuarios/${editingId}`, payload);
      } else {
        if (!form.password || form.password.length < 6) {
          setError(t('admin.password_min_chars', 'La contraseña debe tener mínimo 6 caracteres'));
          setSaving(false);
          return;
        }
        await api.post('/usuarios', form);
      }
      setShowModal(false);
      await load();
    } catch (err: any) {
      setError(err?.response?.data?.message || t('admin.save_error', 'Error al guardar'));
    }
    setSaving(false);
  };

  const toggleActive = async (id: string) => {
    await api.put(`/usuarios/${id}/toggle-active`);
    await load();
  };

  const toggleSuperAdmin = async (id: string) => {
    await api.put(`/usuarios/${id}/toggle-super-admin`);
    await load();
  };

  const openResetPassword = (id: string) => {
    setResetId(id);
    setNewPassword('');
    setShowResetModal(true);
  };

  const handleResetPassword = async () => {
    if (!resetId || newPassword.length < 6) return;
    await api.put(`/usuarios/${resetId}/reset-password`, { password: newPassword });
    setShowResetModal(false);
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  const filteredUsuarios = usuarios.filter((u) => {
    if (filtroNombre && !u.nombre.toLowerCase().includes(filtroNombre.toLowerCase())) return false;
    if (filtroEmail && !u.email.toLowerCase().includes(filtroEmail.toLowerCase())) return false;
    if (filtroCargo && !u.cargo?.toLowerCase().includes(filtroCargo.toLowerCase())) return false;
    if (filtroRol && (u.rol?.nombre || 'Sin rol') !== filtroRol) return false;
    if (filtroEstado === 'activo' && !u.activo) return false;
    if (filtroEstado === 'inactivo' && u.activo) return false;
    if (filtroEstado === 'super_admin' && !u.es_super_admin) return false;
    return true;
  });

  const rolesUnicos = [...new Set(usuarios.map((u) => u.rol?.nombre || 'Sin rol'))];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 flex-shrink-0">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('admin.user_management', 'Gestión de Usuarios')}</h1>
        <PermisoGate modulo="usuarios" accion="crear">
        <button
          onClick={openCreate}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          <UserPlus size={16} />
          {t('admin.new_user', 'Nuevo Usuario')}
        </button>
        </PermisoGate>
      </div>

      <div className="mb-3 flex flex-wrap gap-2 flex-shrink-0">
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
          <input placeholder={t('admin.name', 'Nombre')} value={filtroNombre} onChange={(e) => setFiltroNombre(e.target.value)} className="rounded-lg border border-slate-300 py-2 pl-8 pr-3 text-xs outline-none focus:border-blue-500 w-36" />
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
          <input placeholder="Email" value={filtroEmail} onChange={(e) => setFiltroEmail(e.target.value)} className="rounded-lg border border-slate-300 py-2 pl-8 pr-3 text-xs outline-none focus:border-blue-500 w-40" />
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-2.5 text-slate-400" />
          <input placeholder={t('admin.position', 'Cargo')} value={filtroCargo} onChange={(e) => setFiltroCargo(e.target.value)} className="rounded-lg border border-slate-300 py-2 pl-8 pr-3 text-xs outline-none focus:border-blue-500 w-36" />
        </div>
        <select value={filtroRol} onChange={(e) => setFiltroRol(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-500">
          <option value="">{t('admin.all_roles', 'Todos los roles')}</option>
          {rolesUnicos.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-blue-500">
          <option value="">{t('admin.all_statuses', 'Todos los estados')}</option>
          <option value="activo">{t('admin.active', 'Activo')}</option>
          <option value="inactivo">{t('admin.inactive', 'Inactivo')}</option>
          <option value="super_admin">{t('admin.super_admin', 'Super Admin')}</option>
        </select>
        {(filtroNombre || filtroEmail || filtroCargo || filtroRol || filtroEstado) && (
          <button onClick={() => { setFiltroNombre(''); setFiltroEmail(''); setFiltroCargo(''); setFiltroRol(''); setFiltroEstado(''); }} className="rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-600 hover:bg-slate-50">{t('admin.clear', 'Limpiar')}</button>
        )}
      </div>

      <div className="overflow-auto rounded-lg border border-slate-200 flex-1">
        <table className="w-full text-sm min-w-[900px]">
          <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">{t('admin.name', 'Nombre')}</th>
              <th className="px-4 py-3">{t('admin.email', 'Email')}</th>
              <th className="px-4 py-3">{t('admin.position', 'Cargo')}</th>
              <th className="px-4 py-3">{t('admin.role', 'Rol')}</th>
              <th className="px-4 py-3">{t('admin.client', 'Cliente')}</th>
              <th className="px-4 py-3">{t('admin.status', 'Estado')}</th>
              <th className="px-4 py-3">{t('admin.super_admin', 'Super Admin')}</th>
              <th className="px-4 py-3">{t('admin.last_access', 'Último acceso')}</th>
              <th className="px-4 py-3">{t('admin.actions', 'Acciones')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredUsuarios.map((u) => (
              <tr key={u.id} className="bg-white hover:bg-slate-50">
                <td className="px-4 py-3 font-medium text-slate-900">{u.nombre}</td>
                <td className="px-4 py-3 text-slate-600">{u.email}</td>
                <td className="px-4 py-3 text-slate-600">{u.cargo || '-'}</td>
                <td className="px-4 py-3">
                  <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
                    {u.rol?.nombre || 'Sin rol'}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  {u.cliente_id ? clientes.find(c => c.id === u.cliente_id)?.nombre || 'Cliente' : '-'}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                      u.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.activo ? t('admin.active', 'Activo') : t('admin.inactive', 'Inactivo')}
                  </span>
                </td>
                <td className="px-4 py-3">
                  {u.es_super_admin && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
                      <Shield size={12} />
                      {t('admin.super_admin', 'Super Admin')}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-xs text-slate-500">
                  {u.ultimo_acceso ? new Date(u.ultimo_acceso).toLocaleString() : t('admin.never', 'Nunca')}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <PermisoGate modulo="usuarios" accion="editar">
                    <button
                      onClick={() => openEdit(u)}
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-blue-600"
                      title={t('admin.edit', 'Editar')}
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      onClick={() => toggleActive(u.id)}
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-orange-600"
                      title={u.activo ? t('admin.deactivate', 'Desactivar') : t('admin.activate', 'Activar')}
                    >
                      {u.activo ? <ToggleRight size={14} /> : <ToggleLeft size={14} />}
                    </button>
                    <button
                      onClick={() => openResetPassword(u.id)}
                      className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-purple-600"
                      title={t('admin.reset_password', 'Resetear contraseña')}
                    >
                      <KeyRound size={14} />
                    </button>
                    </PermisoGate>
                    {isSuperAdmin && (
                      <button
                        onClick={() => toggleSuperAdmin(u.id)}
                        className={`rounded p-1.5 hover:bg-slate-100 ${
                          u.es_super_admin ? 'text-amber-500 hover:text-amber-700' : 'text-slate-400 hover:text-amber-600'
                        }`}
                        title={u.es_super_admin ? t('admin.remove_super_admin', 'Quitar Super Admin') : t('admin.make_super_admin', 'Hacer Super Admin')}
                      >
                        <Shield size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-slate-400 flex-shrink-0">{filteredUsuarios.length} {t('admin.of', 'de')} {usuarios.length} {t('admin.users_count', 'usuarios')}</p>

      {/* Modal crear/editar */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? t('admin.edit_user', 'Editar Usuario') : t('admin.new_user', 'Nuevo Usuario')}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            {error && <p className="mb-3 rounded-lg bg-red-50 p-2 text-sm text-red-600">{error}</p>}
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.name', 'Nombre')} *</label>
                <input
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.email', 'Email')} *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  {t('admin.password', 'Contraseña')} {editingId ? t('admin.password_leave_empty', '(dejar vacío para no cambiar)') : '*'}
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.role', 'Rol')}</label>
                <select
                  value={form.rol_id}
                  onChange={(e) => setForm({ ...form, rol_id: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="">{t('admin.no_role', 'Sin rol')}</option>
                  {roles.map((r) => (
                    <option key={r.id} value={r.id}>{r.nombre}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.linked_client', 'Cliente vinculado')}</label>
                <select
                  value={form.cliente_id}
                  onChange={(e) => setForm({ ...form, cliente_id: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="">{t('admin.no_client', 'Sin cliente (usuario interno)')}</option>
                  {clientes.map((c) => (
                    <option key={c.id} value={c.id}>{c.nombre} {c.nit ? `- ${c.nit}` : ''}</option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-slate-400">{t('admin.client_note', 'Si se vincula un cliente, el usuario solo ve datos de ese cliente')}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.phone', 'Teléfono')}</label>
                  <input
                    value={form.telefono}
                    onChange={(e) => setForm({ ...form, telefono: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.position', 'Cargo')}</label>
                  <input
                    value={form.cargo}
                    onChange={(e) => setForm({ ...form, cargo: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
              </div>
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t('admin.cancel', 'Cancelar')}
              </button>
              <button
                onClick={handleSave}
                disabled={saving || !form.nombre || !form.email}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? t('admin.saving', 'Guardando...') : editingId ? t('admin.update', 'Actualizar') : t('admin.create', 'Crear')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal resetear contraseña */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-slate-900">{t('admin.reset_password', 'Resetear Contraseña')}</h2>
              <button onClick={() => setShowResetModal(false)} className="text-slate-400 hover:text-slate-600">
                <X size={20} />
              </button>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{t('admin.new_password', 'Nueva contraseña (mín. 6 caracteres)')}</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
            <div className="mt-5 flex justify-end gap-3">
              <button
                onClick={() => setShowResetModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                {t('admin.cancel', 'Cancelar')}
              </button>
              <button
                onClick={handleResetPassword}
                disabled={newPassword.length < 6}
                className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:opacity-50"
              >
                {t('admin.reset', 'Resetear')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
