'use client';

import { useEffect, useState } from 'react';
import { Search, Plus, X, Settings, Eye } from 'lucide-react';
import api from '@/lib/api';
import PermisoGate from '@/components/permiso-gate';
import { useTranslation } from '@/lib/i18n-context';

interface Configuracion {
  id: string;
  tipo: string;
  equipo_ref: string;
  cliente_ref: string;
  cliente_nombre: string;
  imagen: string;
  observaciones: string;
  fecha_registro: string;
  cotizacion_ref: string;
  detalles_cotizados: string;
  cotizacion_actualizada: string;
}

interface Resumen { total: number; porTipo: { tipo: string; cantidad: string }[] }

export default function CaracterizacionPage() {
  const [data, setData] = useState<Configuracion[]>([]);
  const [resumen, setResumen] = useState<Resumen | null>(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [detalle, setDetalle] = useState<Configuracion | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    tipo: '', equipo_ref: '', cliente_ref: '', cliente_nombre: '',
    observaciones: '', cotizacion_ref: '', detalles_cotizados: '', cotizacion_actualizada: '',
  });

  const { t } = useTranslation();
  useEffect(() => {
    Promise.all([
      api.get('/caracterizacion').then(r => setData(r.data)),
      api.get('/caracterizacion/resumen').then(r => setResumen(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const reload = () => {
    api.get('/caracterizacion').then(r => setData(r.data)).catch(() => {});
    api.get('/caracterizacion/resumen').then(r => setResumen(r.data)).catch(() => {});
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.post('/caracterizacion', { ...form, fecha_registro: new Date().toISOString() });
      setShowModal(false);
      setForm({ tipo: '', equipo_ref: '', cliente_ref: '', cliente_nombre: '', observaciones: '', cotizacion_ref: '', detalles_cotizados: '', cotizacion_actualizada: '' });
      reload();
    } catch { /* */ }
    setSaving(false);
  };

  const filtered = data.filter(c => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (c.tipo || '').toLowerCase().includes(q) || (c.equipo_ref || '').toLowerCase().includes(q) || (c.cliente_nombre || '').toLowerCase().includes(q) || (c.observaciones || '').toLowerCase().includes(q);
  });

  const tipos = resumen?.porTipo || [];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900">{t('caracterizacion.title', 'Caracterización de Equipos')}</h1>
          <p className="text-sm text-slate-500">{t('caracterizacion.subtitle', 'Tipología y configuración de activos')}</p>
        </div>
        <PermisoGate permiso="caracterizacion:crear">
          <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
            <Plus size={16} />{t('caracterizacion.new_config', 'Nueva Configuración')}
          </button>
        </PermisoGate>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">{t('caracterizacion.total_configs', 'Total Configuraciones')}</p>
          <p className="text-2xl font-bold text-blue-600">{resumen?.total ?? 0}</p>
        </div>
        {tipos.slice(0, 3).map(tp => (
          <div key={tp.tipo} className="rounded-xl border bg-white p-4 shadow-sm">
            <p className="text-xs text-slate-500 truncate">{tp.tipo || t('caracterizacion.no_type', 'Sin tipo')}</p>
            <p className="text-2xl font-bold text-slate-900">{tp.cantidad}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input type="text" placeholder={t('caracterizacion.search_placeholder', 'Buscar por tipo, equipo, cliente, observaciones...')} value={search} onChange={e => setSearch(e.target.value)}
            className="w-full rounded-lg border pl-9 pr-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
        </div>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        {loading ? (
          <div className="p-8 text-center text-slate-500">{t('caracterizacion.loading', 'Cargando configuraciones...')}</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center">
            <Settings size={48} className="mx-auto text-slate-300" />
            <p className="mt-2 text-slate-500">{t('caracterizacion.no_configs', 'No hay configuraciones de equipo')}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="sticky top-0 z-10 border-b bg-slate-50 text-left text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">{t('common.type', 'Tipo')}</th>
                  <th className="px-4 py-3">{t('caracterizacion.equipment_ref', 'Equipo Ref.')}</th>
                  <th className="px-4 py-3">{t('caracterizacion.client', 'Cliente')}</th>
                  <th className="px-4 py-3">{t('caracterizacion.quote_ref', 'Cotización Ref.')}</th>
                  <th className="px-4 py-3">{t('caracterizacion.registration_date', 'Fecha Registro')}</th>
                  <th className="px-4 py-3">{t('common.notes', 'Observaciones')}</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium">{c.tipo || '-'}</td>
                    <td className="px-4 py-3 font-mono text-xs">{c.equipo_ref || '-'}</td>
                    <td className="px-4 py-3">{c.cliente_nombre || '-'}</td>
                    <td className="px-4 py-3 text-xs">{c.cotizacion_ref || '-'}</td>
                    <td className="px-4 py-3 text-xs">{c.fecha_registro ? new Date(c.fecha_registro).toLocaleDateString('es-CO') : '-'}</td>
                    <td className="px-4 py-3 text-xs text-slate-500 max-w-[200px] truncate">{c.observaciones || '-'}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => setDetalle(c)} className="rounded bg-blue-100 px-2 py-1 text-xs text-blue-700 hover:bg-blue-200 flex items-center gap-1">
                        <Eye size={12} />{t('common.view', 'Ver')}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {detalle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setDetalle(null)}>
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('caracterizacion.config_detail', 'Detalle Configuración')}</h3>
              <button onClick={() => setDetalle(null)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-4">
                <div><p className="text-xs text-slate-500">{t('common.type', 'Tipo')}</p><p className="font-medium">{detalle.tipo || '-'}</p></div>
                <div><p className="text-xs text-slate-500">{t('caracterizacion.equipment_ref', 'Equipo Ref.')}</p><p className="font-mono">{detalle.equipo_ref || '-'}</p></div>
                <div><p className="text-xs text-slate-500">{t('caracterizacion.client_ref', 'Cliente Ref.')}</p><p className="font-mono">{detalle.cliente_ref || '-'}</p></div>
                <div><p className="text-xs text-slate-500">{t('caracterizacion.client', 'Cliente')}</p><p>{detalle.cliente_nombre || '-'}</p></div>
                <div><p className="text-xs text-slate-500">{t('caracterizacion.quote_ref', 'Cotización Ref.')}</p><p>{detalle.cotizacion_ref || '-'}</p></div>
                <div><p className="text-xs text-slate-500">{t('caracterizacion.registration_date', 'Fecha Registro')}</p><p>{detalle.fecha_registro ? new Date(detalle.fecha_registro).toLocaleDateString('es-CO') : '-'}</p></div>
              </div>
              {detalle.observaciones && (
                <div><p className="text-xs text-slate-500">{t('common.notes', 'Observaciones')}</p><p className="mt-1 rounded-lg bg-slate-50 p-3 text-sm">{detalle.observaciones}</p></div>
              )}
              {detalle.detalles_cotizados && (
                <div><p className="text-xs text-slate-500">{t('caracterizacion.quoted_details', 'Detalles Cotizados')}</p><p className="mt-1 rounded-lg bg-blue-50 p-3 text-sm whitespace-pre-wrap">{detalle.detalles_cotizados}</p></div>
              )}
              {detalle.cotizacion_actualizada && (
                <div><p className="text-xs text-slate-500">{t('caracterizacion.updated_quote', 'Cotización Actualizada')}</p><p className="mt-1 rounded-lg bg-green-50 p-3 text-sm whitespace-pre-wrap">{detalle.cotizacion_actualizada}</p></div>
              )}
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-lg font-semibold text-slate-900">{t('caracterizacion.new_equipment_config', 'Nueva Configuración de Equipo')}</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('common.type', 'Tipo')}</label>
                  <input required value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" placeholder="Ej: Excavadora, Retroexcavadora" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('caracterizacion.equipment_ref', 'Equipo Ref.')}</label>
                  <input value={form.equipo_ref} onChange={e => setForm({...form, equipo_ref: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('caracterizacion.client_ref', 'Cliente Ref.')}</label>
                  <input value={form.cliente_ref} onChange={e => setForm({...form, cliente_ref: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">{t('caracterizacion.client_name', 'Nombre Cliente')}</label>
                  <input value={form.cliente_nombre} onChange={e => setForm({...form, cliente_nombre: e.target.value})}
                    className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('caracterizacion.quote_ref', 'Cotización Ref.')}</label>
                <input value={form.cotizacion_ref} onChange={e => setForm({...form, cotizacion_ref: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('caracterizacion.quoted_details', 'Detalles Cotizados')}</label>
                <textarea rows={3} value={form.detalles_cotizados} onChange={e => setForm({...form, detalles_cotizados: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{t('common.notes', 'Observaciones')}</label>
                <textarea rows={3} value={form.observaciones} onChange={e => setForm({...form, observaciones: e.target.value})}
                  className="w-full rounded-lg border px-3 py-2 text-sm focus:border-blue-500 focus:outline-none" />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="rounded-lg border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50">{t('common.cancel', 'Cancelar')}</button>
                <button type="submit" disabled={saving} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                  {saving ? t('common.saving', 'Guardando...') : t('common.create', 'Crear')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
