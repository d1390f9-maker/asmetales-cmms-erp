'use client';

import { useState, useEffect, useRef } from 'react';
import { MessageSquare, Paperclip, Clock, Send, Trash2, Download, FileText, Image, File } from 'lucide-react';
import api from '@/lib/api';

const FILE_ICONS: Record<string, any> = {
  'application/pdf': FileText,
  'image/jpeg': Image,
  'image/png': Image,
  'image/gif': Image,
  'image/webp': Image,
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function timeAgo(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `hace ${hrs}h`;
  const days = Math.floor(hrs / 24);
  return `hace ${days}d`;
}

interface EntityPanelProps {
  entidadTipo: string;
  entidadId: number;
  className?: string;
}

export default function EntityPanel({ entidadTipo, entidadId, className = '' }: EntityPanelProps) {
  const [tab, setTab] = useState<'comments' | 'files' | 'timeline'>('comments');
  const [comments, setComments] = useState<any[]>([]);
  const [attachments, setAttachments] = useState<any[]>([]);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!entidadId) return;
    const params = `entidad_tipo=${entidadTipo}&entidad_id=${entidadId}`;
    api.get(`/comments?${params}`).then(r => setComments(r.data)).catch(() => {});
    api.get(`/attachments?${params}`).then(r => setAttachments(r.data)).catch(() => {});
    api.get(`/timeline?${params}`).then(r => setTimeline(r.data)).catch(() => {});
  }, [entidadTipo, entidadId]);

  const addComment = async () => {
    if (!newComment.trim()) return;
    const r = await api.post('/comments', { entidad_tipo: entidadTipo, entidad_id: entidadId, contenido: newComment });
    setComments([r.data, ...comments]);
    setNewComment('');
  };

  const deleteComment = async (id: number) => {
    await api.delete(`/comments/${id}`);
    setComments(comments.filter(c => c.id !== id));
  };

  const uploadFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const form = new FormData();
    form.append('file', file);
    form.append('entidad_tipo', entidadTipo);
    form.append('entidad_id', String(entidadId));
    try {
      const r = await api.post('/attachments/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      setAttachments([r.data, ...attachments]);
    } catch {}
    setUploading(false);
    if (fileRef.current) fileRef.current.value = '';
  };

  const deleteFile = async (id: number) => {
    await api.delete(`/attachments/${id}`);
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const downloadFile = (id: number, nombre: string) => {
    const token = localStorage.getItem('token');
    const url = `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api'}/attachments/${id}/download`;
    const a = document.createElement('a');
    a.href = url;
    a.download = nombre;
    fetch(url, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.blob())
      .then(blob => {
        a.href = URL.createObjectURL(blob);
        a.click();
      });
  };

  const tabs = [
    { key: 'comments' as const, label: 'Comentarios', icon: MessageSquare, count: comments.length },
    { key: 'files' as const, label: 'Archivos', icon: Paperclip, count: attachments.length },
    { key: 'timeline' as const, label: 'Actividad', icon: Clock, count: timeline.length },
  ];

  return (
    <div className={`rounded-xl border border-slate-200 bg-white ${className}`}>
      <div className="flex border-b border-slate-200">
        {tabs.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium transition-colors ${
              tab === t.key ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <t.icon size={14} />
            {t.label}
            {t.count > 0 && (
              <span className="ml-1 rounded-full bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-500">{t.count}</span>
            )}
          </button>
        ))}
      </div>

      <div className="p-4">
        {tab === 'comments' && (
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addComment(); } }}
                placeholder="Escribir comentario..."
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500"
              />
              <button onClick={addComment} disabled={!newComment.trim()} className="rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700 disabled:opacity-50">
                <Send size={14} />
              </button>
            </div>
            {comments.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">Sin comentarios</p>
            ) : (
              comments.map(c => (
                <div key={c.id} className="group flex gap-3 rounded-lg p-2 hover:bg-slate-50">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-600">
                    {(c.autor || '?')[0].toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-700">{c.autor}</span>
                      <span className="text-xs text-slate-400">{timeAgo(c.created_at)}</span>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-600 whitespace-pre-wrap">{c.contenido}</p>
                  </div>
                  <button onClick={() => deleteComment(c.id)} className="shrink-0 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {tab === 'files' && (
          <div className="space-y-3">
            <div>
              <input ref={fileRef} type="file" onChange={uploadFile} className="hidden" />
              <button
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="flex items-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-2.5 text-sm text-slate-500 hover:border-blue-400 hover:text-blue-600 w-full justify-center"
              >
                <Paperclip size={14} />
                {uploading ? 'Subiendo...' : 'Adjuntar archivo (máx 10MB)'}
              </button>
            </div>
            {attachments.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">Sin archivos adjuntos</p>
            ) : (
              attachments.map(a => {
                const Icon = FILE_ICONS[a.mime_type] || File;
                return (
                  <div key={a.id} className="group flex items-center gap-3 rounded-lg p-2 hover:bg-slate-50">
                    <Icon size={18} className="shrink-0 text-slate-400" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-700">{a.nombre_original}</p>
                      <p className="text-xs text-slate-400">{formatBytes(a.tamano)} · {a.subido_por} · {timeAgo(a.created_at)}</p>
                    </div>
                    <button onClick={() => downloadFile(a.id, a.nombre_original)} className="shrink-0 text-slate-400 hover:text-blue-600">
                      <Download size={14} />
                    </button>
                    <button onClick={() => deleteFile(a.id)} className="shrink-0 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500">
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        )}

        {tab === 'timeline' && (
          <div className="space-y-1">
            {timeline.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-400">Sin actividad registrada</p>
            ) : (
              <div className="relative ml-3 border-l-2 border-slate-200 pl-6">
                {timeline.map(t => (
                  <div key={t.id} className="relative pb-4">
                    <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-white bg-blue-500" />
                    <div className="text-sm text-slate-700">{t.descripcion}</div>
                    <div className="mt-0.5 text-xs text-slate-400">{t.usuario} · {timeAgo(t.created_at)}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
