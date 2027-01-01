'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Codigo { id: string; codigo: string; nombre: string; categoria: string; descripcion: string; aplica_cmms: boolean; aplica_erp: boolean; activo: boolean }

const categorias = ['preventivo', 'correctivo', 'inspeccion', 'instalacion', 'calibracion', 'overhaul'];

export default function CodigosServicioPage() {
  const [codigos, setCodigos] = useState<Codigo[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ codigo: '', nombre: '', categoria: 'preventivo', descripcion: '', aplica_cmms: true, aplica_erp: true });
  const [filtro, setFiltro] = useState('');

  const { t } = useTranslation();
  useEffect(() => { load(); }, []);

  const load = () => { api.get('/codigos-servicio').then(r => setCodigos(r.data)).catch(() => {}); };

  const guardar = async () => {
    setLoading(true);
    try {
      if (editId) {
        await api.put(`/codigos-servicio/${editId}`, form);
      } else {
        await api.post('/codigos-servicio', form);
      }
      setShowForm(false); setEditId(null);
      setForm({ codigo: '', nombre: '', categoria: 'preventivo', descripcion: '', aplica_cmms: true, aplica_erp: true });
      load();
    } catch { /* */ }
    setLoading(false);
  };

  const editar = (c: Codigo) => {
    setForm({ codigo: c.codigo, nombre: c.nombre, categoria: c.categoria, descripcion: c.descripcion || '', aplica_cmms: c.aplica_cmms, aplica_erp: c.aplica_erp });
    setEditId(c.id);
    setShowForm(true);
  };

  const eliminar = async (id: string) => {
    if (!confirm('Eliminar este codigo de servicio?')) return;
    await api.delete(`/codigos-servicio/${id}`);
    load();
  };

  const toggleActivo = async (c: Codigo) => {
    await api.put(`/codigos-servicio/${c.id}`, { activo: !c.activo });
    load();
  };

  const colorCategoria = (cat: string) => {
    const c: Record<string, string> = { preventivo: 'bg-green-100 text-green-700', correctivo: 'bg-red-100 text-red-700', inspeccion: 'bg-blue-100 text-blue-700', instalacion: 'bg-purple-100 text-purple-700', calibracion: 'bg-amber-100 text-amber-700', overhaul: 'bg-slate-100 text-slate-700' };
    return c[cat] || 'bg-slate-100 text-slate-700';
  };

  const filtered = filtro ? codigos.filter(c => c.categoria === filtro) : codigos;

  return (
    <div>
      <h1 className="mb-4 text-xl sm:text-2xl font-bold text-slate-900">Codigos de Servicio</h1>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <select value={filtro} onChange={e => setFiltro(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
            <option value="">Todas las categorias</option>
            {categorias.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
          </select>
        </div>
        <PermisoGate modulo="codigos-servicio" accion="crear">
          <button onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ codigo: '', nombre: '', categoria: 'preventivo', descripcion: '', aplica_cmms: true, aplica_erp: true }); }} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            {showForm ? t('common.cancel', 'Cancelar') : '+ Nuevo Codigo'}
          </button>
        </PermisoGate>
      </div>

      {showForm && (
        <div className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-semibold">{editId ? t('common.edit', 'Editar') : t('common.new', 'Nuevo')} Codigo de Servicio</h3>
          <div className="grid gap-4 sm:grid-cols-3">
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Codigo</label><input value={form.codigo} onChange={e => setForm({ ...form, codigo: e.target.value })} placeholder="SRV-001" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">{t('common.name', t('common.name', 'Nombre'))}</label><input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div><label className="mb-1 block text-xs font-medium text-slate-600">Categoria</label><select value={form.categoria} onChange={e => setForm({ ...form, categoria: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm capitalize">{categorias.map(c => <option key={c} value={c}>{c}</option>)}</select></div>
            <div className="sm:col-span-3"><label className="mb-1 block text-xs font-medium text-slate-600">Descripcion</label><textarea value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} rows={2} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" /></div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.aplica_cmms} onChange={e => setForm({ ...form, aplica_cmms: e.target.checked })} /> Aplica CMMS</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.aplica_erp} onChange={e => setForm({ ...form, aplica_erp: e.target.checked })} /> Aplica ERP</label>
            </div>
          </div>
          <div className="mt-4 flex justify-end"><button onClick={guardar} disabled={loading || !form.codigo || !form.nombre} className="rounded-lg bg-green-600 px-6 py-2 text-sm font-medium text-white hover:bg-green-700 disabled:opacity-50">{editId ? 'Guardar Cambios' : 'Crear Codigo'}</button></div>
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[640px]">
          <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase text-slate-500">
            <tr><th className="px-4 py-3">Codigo</th><th className="px-4 py-3">{t('common.name', 'Nombre')}</th><th className="px-4 py-3">Categoria</th><th className="px-4 py-3 text-center">CMMS</th><th className="px-4 py-3 text-center">ERP</th><th className="px-4 py-3 text-center">{t('common.status', t('common.status', 'Estado'))}</th><th className="px-4 py-3 text-right">{t('common.actions', t('common.actions', 'Acciones'))}</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(c => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="px-4 py-3 font-mono font-medium">{c.codigo}</td>
                <td className="px-4 py-3">{c.nombre}</td>
                <td className="px-4 py-3"><span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${colorCategoria(c.categoria)}`}>{c.categoria}</span></td>
                <td className="px-4 py-3 text-center">{c.aplica_cmms ? '✓' : '-'}</td>
                <td className="px-4 py-3 text-center">{c.aplica_erp ? '✓' : '-'}</td>
                <td className="px-4 py-3 text-center">
                  <button onClick={() => toggleActivo(c)} className={`rounded-full px-2 py-0.5 text-xs font-medium ${c.activo ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{c.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}</button>
                </td>
                <td className="px-4 py-3 text-right">
                  <PermisoGate permiso="codigos-servicio:editar"><button onClick={() => editar(c)} className="mr-2 text-xs text-blue-600 hover:underline">{t('common.edit', 'Editar')}</button></PermisoGate>
                  <PermisoGate permiso="codigos-servicio:eliminar"><button onClick={() => eliminar(c.id)} className="text-xs text-red-600 hover:underline">{t('common.delete', t('common.delete', 'Eliminar'))}</button></PermisoGate>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan={7} className="px-4 py-8 text-center text-slate-400">No hay codigos de servicio</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
