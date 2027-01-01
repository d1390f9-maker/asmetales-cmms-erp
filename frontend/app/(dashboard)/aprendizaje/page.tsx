'use client';

import { useEffect, useState } from 'react';
import { Search, Plus, X, BookOpen, FileText, Video, Settings, Download, Eye, Trash2, GraduationCap } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface Documento {
  id: number;
  titulo: string;
  descripcion: string;
  tipo: string;
  modelo_equipo: string;
  marca: string;
  categoria: string;
  url_archivo: string;
  nombre_archivo: string;
  formato: string;
  tamano_mb: number;
  tags: string[];
  activo_id: number;
  created_at: string;
}

interface Stats {
  total: number;
  por_tipo: { tipo: string; cantidad: string }[];
  por_categoria: { categoria: string; cantidad: string }[];
}

const TIPOS = [
  { value: 'manual', label: 'Manual', icon: BookOpen, color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300' },
  { value: 'catalogo_partes', label: 'Catálogo de Partes', icon: Settings, color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' },
  { value: 'instructivo', label: 'Instructivo', icon: FileText, color: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300' },
  { value: 'video', label: 'Video', icon: Video, color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' },
  { value: 'ficha_tecnica', label: 'Ficha Técnica', icon: FileText, color: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300' },
  { value: 'procedimiento', label: 'Procedimiento', icon: FileText, color: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900 dark:text-cyan-300' },
];

const CATEGORIAS = ['mecanica', 'electrica', 'hidraulica', 'neumatica', 'general'];

export default function AprendizajePage() {
  const [docs, setDocs] = useState<Documento[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [buscar, setBuscar] = useState('');
  const [filtroTipo, setFiltroTipo] = useState('');
  const [filtroCategoria, setFiltroCategoria] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ titulo: '', descripcion: '', tipo: 'manual', modelo_equipo: '', marca: '', categoria: 'general', url_archivo: '', nombre_archivo: '', formato: 'pdf', tags: '' });

  const { t } = useTranslation();
  const cargar = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filtroTipo) params.set('tipo', filtroTipo);
      if (filtroCategoria) params.set('categoria', filtroCategoria);
      if (buscar) params.set('buscar', buscar);
      const [r1, r2] = await Promise.all([
        api.get(`/aprendizaje?${params}`),
        api.get('/aprendizaje/stats'),
      ]);
      setDocs(r1.data);
      setStats(r2.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { cargar(); }, [filtroTipo, filtroCategoria]);

  const buscarDocs = () => cargar();

  const guardar = async () => {
    try {
      await api.post('/aprendizaje', {
        ...form,
        tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [],
      });
      setShowForm(false);
      setForm({ titulo: '', descripcion: '', tipo: 'manual', modelo_equipo: '', marca: '', categoria: 'general', url_archivo: '', nombre_archivo: '', formato: 'pdf', tags: '' });
      cargar();
    } catch (e) { console.error(e); }
  };

  const eliminar = async (id: number) => {
    if (!confirm('¿Eliminar este documento?')) return;
    try {
      await api.delete(`/aprendizaje/${id}`);
      cargar();
    } catch (e) { console.error(e); }
  };

  const getTipoConfig = (tipo: string) => TIPOS.find(t => t.value === tipo) || TIPOS[0];

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-7 h-7 text-blue-600" />
            Aprendizaje para Técnicos
          </h1>
          <p className="text-sm text-slate-500 mt-1">Biblioteca de documentación técnica, manuales e instructivos</p>
        </div>
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" /> Nuevo Documento
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 uppercase">Total Documentos</p>
            <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
          </div>
          {stats.por_tipo.slice(0, 3).map(t => (
            <div key={t.tipo} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500 uppercase">{getTipoConfig(t.tipo).label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{t.cantidad}</p>
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={buscar} onChange={e => setBuscar(e.target.value)} onKeyDown={e => e.key === 'Enter' && buscarDocs()}
            placeholder="Buscar por título, descripción o tag..." className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-sm" />
        </div>
        <select value={filtroTipo} onChange={e => setFiltroTipo(e.target.value)} className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-sm">
          <option value="">Todos los tipos</option>
          {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
        <select value={filtroCategoria} onChange={e => setFiltroCategoria(e.target.value)} className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-sm">
          <option value="">Todas las categorías</option>
          {CATEGORIAS.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-500">Cargando documentos...</div>
      ) : docs.length === 0 ? (
        <div className="text-center py-12">
          <GraduationCap className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">No hay documentos técnicos registrados</p>
          <p className="text-sm text-slate-400 mt-1">Agrega manuales, catálogos e instructivos para los técnicos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {docs.map(doc => {
            const tipoConfig = getTipoConfig(doc.tipo);
            const TipoIcon = tipoConfig.icon;
            return (
              <div key={doc.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${tipoConfig.color}`}>
                    <TipoIcon className="w-3 h-3" /> {tipoConfig.label}
                  </div>
                  <button onClick={() => eliminar(doc.id)} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-1 line-clamp-2">{doc.titulo}</h3>
                {doc.descripcion && <p className="text-sm text-slate-500 mb-3 line-clamp-2">{doc.descripcion}</p>}
                <div className="flex flex-wrap gap-1 mb-3">
                  {doc.marca && <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">{doc.marca}</span>}
                  {doc.modelo_equipo && <span className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">{doc.modelo_equipo}</span>}
                  {doc.categoria && <span className="text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">{doc.categoria}</span>}
                </div>
                {doc.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1 mb-3">
                    {doc.tags.map((tag, i) => <span key={i} className="text-[10px] bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-1.5 py-0.5 rounded">#{tag}</span>)}
                  </div>
                )}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                  <span className="text-xs text-slate-400">{doc.formato?.toUpperCase()} {doc.tamano_mb ? `· ${doc.tamano_mb} MB` : ''}</span>
                  <div className="flex gap-1">
                    {doc.url_archivo && (
                      <>
                        <a href={doc.url_archivo} target="_blank" rel="noopener" className="p-1.5 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded">
                          <Eye className="w-4 h-4" />
                        </a>
                        <a href={doc.url_archivo} download className="p-1.5 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded">
                          <Download className="w-4 h-4" />
                        </a>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowForm(false)}>
          <div className="bg-white dark:bg-slate-800 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold">Nuevo Documento Técnico</h2>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Título *</label>
                <input value={form.titulo} onChange={e => setForm({...form, titulo: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('common.description', t('common.description', 'Descripción'))}</label>
                <textarea value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} rows={2} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('common.type', t('common.type', 'Tipo'))}</label>
                  <select value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm">
                    {TIPOS.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('common.category', t('common.category', 'Categoría'))}</label>
                  <select value={form.categoria} onChange={e => setForm({...form, categoria: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm">
                    {CATEGORIAS.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Marca</label>
                  <input value={form.marca} onChange={e => setForm({...form, marca: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Modelo Equipo</label>
                  <input value={form.modelo_equipo} onChange={e => setForm({...form, modelo_equipo: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">URL del Archivo</label>
                <input value={form.url_archivo} onChange={e => setForm({...form, url_archivo: e.target.value})} placeholder="https://..." className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Formato</label>
                  <select value={form.formato} onChange={e => setForm({...form, formato: e.target.value})} className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm">
                    <option value="pdf">PDF</option><option value="xlsx">Excel</option><option value="docx">Word</option><option value="mp4">Video MP4</option><option value="jpg">Imagen</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Tags (separados por coma)</label>
                  <input value={form.tags} onChange={e => setForm({...form, tags: e.target.value})} placeholder="mantenimiento, hidráulica" className="w-full mt-1 px-3 py-2 border rounded-lg bg-white dark:bg-slate-700 text-sm" />
                </div>
              </div>
              <button onClick={guardar} disabled={!form.titulo} className="w-full py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 font-medium mt-2">
                Guardar Documento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
