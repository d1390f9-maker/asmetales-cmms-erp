'use client';

import { useState, useEffect } from 'react';
import { FileSpreadsheet, Plus, Trash2, X, Eye, Copy } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function DocTemplatesPage() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [preview, setPreview] = useState<any>(null);
  const [form, setForm] = useState({ nombre: '', tipo: 'factura', modulo: 'facturacion', contenido_html: '', es_default: false });

  const { t } = useTranslation();
  const load = () => api.get('/doc-templates').then(r => setTemplates(r.data)).catch(() => {});
  useEffect(() => { load(); }, []);

  const create = async () => {
    await api.post('/doc-templates', form);
    setShowModal(false);
    setForm({ nombre: '', tipo: 'factura', modulo: 'facturacion', contenido_html: '', es_default: false });
    load();
  };

  const remove = async (id: number) => { await api.delete(`/doc-templates/${id}`); load(); };

  const renderPreview = async (id: number) => {
    const r = await api.post(`/doc-templates/${id}/render`, { datos: { empresa_nombre: 'Demo Corp', fecha: new Date().toLocaleDateString(), numero: 'FAC-001' } });
    setPreview(r.data);
  };

  const modulos = ['facturacion', 'ordenes_trabajo', 'cotizaciones', 'ordenes_servicio', 'compras', 'remisiones', 'inventario'];
  const tipos = ['factura', 'cotizacion', 'orden_trabajo', 'orden_compra', 'remision', 'reporte', 'certificado', 'contrato'];

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Plantillas de Documentos</h1>
          <p className="text-sm text-slate-500">Plantillas HTML para generación de PDFs y reportes</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nueva Plantilla
        </button>
      </div>

      {preview ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-800">Vista previa: {preview.nombre}</h2>
            <button onClick={() => setPreview(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
          </div>
          <div className="rounded-lg border border-slate-200 p-4" dangerouslySetInnerHTML={{ __html: preview.html }} />
        </div>
      ) : templates.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white py-12 text-center">
          <FileSpreadsheet size={40} className="mx-auto mb-3 text-slate-300" />
          <p className="text-sm text-slate-500">Sin plantillas</p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="sticky top-0 border-b border-slate-200 bg-slate-50 text-xs font-medium uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3 text-left">{t('common.name', t('common.name', 'Nombre'))}</th>
                <th className="px-4 py-3 text-left">{t('common.type', t('common.type', 'Tipo'))}</th>
                <th className="px-4 py-3 text-left">Módulo</th>
                <th className="px-4 py-3 text-center">Default</th>
                <th className="px-4 py-3 text-center">{t('common.status', t('common.status', 'Estado'))}</th>
                <th className="px-4 py-3 text-center">{t('common.actions', t('common.actions', 'Acciones'))}</th>
              </tr>
            </thead>
            <tbody>
              {templates.map(t => (
                <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-700">{t.nombre}</td>
                  <td className="px-4 py-3 text-slate-500">{t.tipo}</td>
                  <td className="px-4 py-3 text-slate-500">{t.modulo}</td>
                  <td className="px-4 py-3 text-center">{t.es_default ? '✓' : '–'}</td>
                  <td className="px-4 py-3 text-center"><span className={`rounded-full px-2 py-0.5 text-xs font-medium ${t.activo ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{t.activo ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}</span></td>
                  <td className="flex items-center justify-center gap-2 px-4 py-3">
                    <button onClick={() => renderPreview(t.id)} className="text-slate-400 hover:text-blue-500"><Eye size={14} /></button>
                    <button onClick={() => remove(t.id)} className="text-slate-400 hover:text-red-500"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-2xl rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nueva Plantilla</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre de la plantilla" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {tipos.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <select value={form.modulo} onChange={e => setForm({ ...form, modulo: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  {modulos.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <textarea value={form.contenido_html} onChange={e => setForm({ ...form, contenido_html: e.target.value })} placeholder={'HTML con variables: {{empresa_nombre}}, {{fecha}}, {{numero}}...'} rows={10} className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm" />
              <label className="flex items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" checked={form.es_default} onChange={e => setForm({ ...form, es_default: e.target.checked })} className="rounded border-slate-300" />
                Plantilla por defecto para este tipo/módulo
              </label>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.nombre || !form.contenido_html} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">Crear Plantilla</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
