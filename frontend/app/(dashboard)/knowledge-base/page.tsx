'use client';

import { useState, useEffect } from 'react';
import { BookOpen, Plus, Search, Eye, Trash2, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function KnowledgeBasePage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [form, setForm] = useState({ titulo: '', contenido: '', categoria_id: 0, estado: 'publicado', tags: [] as string[], es_publico: false });

  const { t } = useTranslation();
  const load = () => {
    const params = new URLSearchParams();
    if (search) params.set('q', search);
    if (catFilter) params.set('categoria', catFilter);
    api.get(`/knowledge-base/articles?${params}`).then(r => setArticles(r.data)).catch(() => {});
    api.get('/knowledge-base/categories').then(r => setCategories(r.data)).catch(() => {});
  };

  useEffect(() => { load(); }, [search, catFilter]);

  const create = async () => {
    await api.post('/knowledge-base/articles', { ...form, categoria_id: form.categoria_id || undefined });
    setShowModal(false);
    setForm({ titulo: '', contenido: '', categoria_id: 0, estado: 'publicado', tags: [], es_publico: false });
    load();
  };

  const viewArticle = async (id: number) => {
    const r = await api.get(`/knowledge-base/articles/${id}`);
    setSelectedArticle(r.data);
  };

  const remove = async (id: number) => {
    await api.delete(`/knowledge-base/articles/${id}`);
    load();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Base de Conocimiento</h1>
          <p className="text-sm text-slate-500">Artículos, guías y documentación interna</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Nuevo Artículo
        </button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar artículos..." className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm" />
        </div>
        <select value={catFilter} onChange={e => setCatFilter(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
          <option value="">Todas las categorías</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>
      </div>

      {selectedArticle ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-800">{selectedArticle.titulo}</h2>
              <p className="text-xs text-slate-400 mt-1">{selectedArticle.autor} · {selectedArticle.vistas} vistas · {new Date(selectedArticle.updated_at).toLocaleDateString()}</p>
            </div>
            <button onClick={() => setSelectedArticle(null)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
          </div>
          <div className="prose prose-sm max-w-none text-slate-600" dangerouslySetInnerHTML={{ __html: selectedArticle.contenido.replace(/\n/g, '<br/>') }} />
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {articles.length === 0 ? (
            <div className="col-span-2 rounded-xl border border-slate-200 bg-white py-12 text-center">
              <BookOpen size={40} className="mx-auto mb-3 text-slate-300" />
              <p className="text-sm text-slate-500">Sin artículos</p>
            </div>
          ) : articles.map(a => (
            <div key={a.id} className="cursor-pointer rounded-xl border border-slate-200 bg-white p-5 hover:border-blue-300 transition-colors" onClick={() => viewArticle(a.id)}>
              <div className="flex items-start justify-between">
                <h3 className="text-sm font-semibold text-slate-700">{a.titulo}</h3>
                <button onClick={e => { e.stopPropagation(); remove(a.id); }} className="text-slate-300 hover:text-red-500"><Trash2 size={14} /></button>
              </div>
              <p className="mt-1 line-clamp-2 text-xs text-slate-400">{a.contenido.substring(0, 150)}...</p>
              <div className="mt-3 flex items-center gap-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><Eye size={12} /> {a.vistas}</span>
                <span>{a.autor}</span>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${a.estado === 'publicado' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{a.estado}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Nuevo Artículo</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.titulo} onChange={e => setForm({ ...form, titulo: e.target.value })} placeholder="Título del artículo" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <textarea value={form.contenido} onChange={e => setForm({ ...form, contenido: e.target.value })} placeholder="Contenido..." rows={8} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.categoria_id} onChange={e => setForm({ ...form, categoria_id: parseInt(e.target.value) })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option value={0}>Sin categoría</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
                </select>
                <select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })} className="rounded-lg border border-slate-200 px-3 py-2 text-sm">
                  <option value="borrador">{t('common.draft', t('common.draft', 'Borrador'))}</option>
                  <option value="publicado">Publicado</option>
                </select>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.titulo || !form.contenido} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">Publicar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
