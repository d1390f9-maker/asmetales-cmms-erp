'use client';

import { useEffect, useState, Suspense } from 'react';
import { Mail, Plus, Eye, Save, Variable, ChevronDown, ChevronUp } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useTranslation } from '@/lib/i18n-context';

interface TplType { tipo: string; label: string; variables: string[]; }
interface Template { id: number; tipo: string; asunto: string; cuerpo_html: string; activo: boolean; }

function EmailTemplatesContent() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [tipos, setTipos] = useState<TplType[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newTipo, setNewTipo] = useState('');
  const [newAsunto, setNewAsunto] = useState('');
  const [newBody, setNewBody] = useState('');
  const [editing, setEditing] = useState<number | null>(null);
  const [previewHtml, setPreviewHtml] = useState('');
  const [expandVars, setExpandVars] = useState(false);

  const { t } = useTranslation();
  const cargar = () => {
    setLoading(true);
    Promise.all([
      api.get('/email-templates').then(r => setTemplates(r.data)),
      api.get('/email-templates/tipos').then(r => setTipos(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const crear = async () => {
    if (!newTipo || !newAsunto || !newBody) return;
    await api.post('/email-templates', { tipo: newTipo, asunto: newAsunto, cuerpo_html: newBody });
    setCreating(false); setNewTipo(''); setNewAsunto(''); setNewBody('');
    cargar();
  };

  const guardar = async (tpl: Template) => {
    await api.put(`/email-templates/${tpl.id}`, { asunto: tpl.asunto, cuerpo_html: tpl.cuerpo_html });
    setEditing(null);
    cargar();
  };

  const preview = async (id: number) => {
    const { data } = await api.post(`/email-templates/${id}/preview`);
    setPreviewHtml(data.html || '<p>Error al cargar vista previa</p>');
  };

  const currentTipo = tipos.find(t => t.tipo === newTipo);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Mail className="text-indigo-600" /> Plantillas de Email</h1>
          <p className="text-sm text-gray-500 mt-1">Personaliza los emails que envía el sistema</p>
        </div>
        <Button onClick={() => setCreating(true)} className="flex items-center gap-1"><Plus size={14} /> Nueva Plantilla</Button>
      </div>

      {creating && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900">Nueva Plantilla</h3>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Tipo de email</label>
            <select value={newTipo} onChange={e => setNewTipo(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm bg-white">
              <option value="">Seleccionar tipo...</option>
              {tipos.map(t => <option key={t.tipo} value={t.tipo}>{t.label}</option>)}
            </select>
          </div>
          {currentTipo && (
            <div className="rounded-lg bg-indigo-50 p-3">
              <button onClick={() => setExpandVars(!expandVars)} className="flex items-center gap-1 text-xs font-medium text-indigo-600">
                <Variable size={12} /> Variables disponibles {expandVars ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              {expandVars && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {currentTipo.variables.map(v => <code key={v} className="rounded bg-white px-2 py-0.5 text-xs text-indigo-700 border border-indigo-100">{v}</code>)}
                </div>
              )}
            </div>
          )}
          <Input id="tpl-subject" label="Asunto" value={newAsunto} onChange={e => setNewAsunto(e.target.value)} placeholder="Ej: Tu orden de trabajo {{ot_numero}} ha sido asignada" />
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Cuerpo HTML</label>
            <textarea value={newBody} onChange={e => setNewBody(e.target.value)} rows={8}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm font-mono" placeholder="<h2>Hola {{nombre}}</h2><p>...</p>" />
          </div>
          <div className="flex gap-2">
            <Button onClick={crear} disabled={!newTipo || !newAsunto || !newBody}>{t('common.create', t('common.create', 'Crear'))}</Button>
            <button onClick={() => setCreating(false)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
          </div>
        </div>
      )}

      {previewHtml && (
        <div className="rounded-xl border-2 border-indigo-200 bg-white p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-900">Vista Previa</h3>
            <button onClick={() => setPreviewHtml('')} className="text-xs text-gray-400 hover:text-gray-600">{t('common.close', t('common.close', 'Cerrar'))}</button>
          </div>
          <div className="rounded-lg border border-gray-100 p-4" dangerouslySetInnerHTML={{ __html: previewHtml }} />
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando...</div>
      ) : templates.length === 0 ? (
        <div className="text-center py-12">
          <Mail size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay plantillas configuradas</p>
          <p className="text-xs text-gray-400 mt-1">El sistema usa plantillas por defecto hasta que crees las tuyas</p>
        </div>
      ) : (
        <div className="space-y-3">
          {templates.map(tpl => {
            const tipoInfo = tipos.find(t => t.tipo === tpl.tipo);
            return (
              <div key={tpl.id} className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600 font-medium">{tipoInfo?.label || tpl.tipo}</span>
                      <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tpl.activo ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{tpl.activo ? t('common.active_f', 'Activa') : t('common.inactive_f', 'Inactiva')}</span>
                    </div>
                    {editing === tpl.id ? (
                      <div className="mt-2 space-y-2">
                        <input value={tpl.asunto} onChange={e => setTemplates(prev => prev.map(t => t.id === tpl.id ? { ...t, asunto: e.target.value } : t))} className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm" />
                        <textarea value={tpl.cuerpo_html} onChange={e => setTemplates(prev => prev.map(t => t.id === tpl.id ? { ...t, cuerpo_html: e.target.value } : t))} rows={6} className="w-full rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-mono" />
                        <div className="flex gap-2">
                          <Button onClick={() => guardar(tpl)} className="text-xs flex items-center gap-1"><Save size={12} /> Guardar</Button>
                          <button onClick={() => { setEditing(null); cargar(); }} className="text-xs text-gray-400 hover:text-gray-600">{t('common.cancel', 'Cancelar')}</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="text-sm font-medium text-gray-900 mt-1">{tpl.asunto}</p>
                        <p className="text-xs text-gray-400 mt-0.5 truncate">{tpl.cuerpo_html.slice(0, 100)}...</p>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    <button onClick={() => preview(tpl.id)} className="rounded-lg p-1.5 text-blue-400 hover:bg-blue-50 hover:text-blue-600 transition" title="Vista previa"><Eye size={14} /></button>
                    <button onClick={() => setEditing(tpl.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 transition text-xs">{t('common.edit', t('common.edit', 'Editar'))}</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function EmailTemplatesPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><EmailTemplatesContent /></Suspense>;
}
