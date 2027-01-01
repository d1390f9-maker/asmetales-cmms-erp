'use client';

import { useEffect, useState, Suspense } from 'react';
import { Webhook, Plus, Trash2, Play, Pause, Zap } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useTranslation } from '@/lib/i18n-context';

interface WebhookItem {
  id: number; url: string; eventos: string[]; activo: boolean;
  entregas_exitosas: number; entregas_fallidas: number; ultimo_envio: string; created_at: string;
}

function WebhooksContent() {
  const [hooks, setHooks] = useState<WebhookItem[]>([]);
  const [eventosDisponibles, setEventosDisponibles] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [url, setUrl] = useState('');
  const [selectedEventos, setSelectedEventos] = useState<string[]>([]);
  const { t } = useTranslation();

  const cargar = () => {
    setLoading(true);
    Promise.all([
      api.get('/webhooks').then(r => setHooks(r.data)),
      api.get('/webhooks/eventos').then(r => setEventosDisponibles(r.data)),
    ]).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const crear = async () => {
    if (!url.trim() || selectedEventos.length === 0) return;
    await api.post('/webhooks', { url, eventos: selectedEventos });
    setUrl(''); setSelectedEventos([]); setShowCreate(false);
    cargar();
  };

  const toggleEvento = (e: string) => {
    setSelectedEventos(prev => prev.includes(e) ? prev.filter(x => x !== e) : [...prev, e]);
  };

  const toggleActivo = async (id: number, activo: boolean) => {
    await api.put(`/webhooks/${id}`, { activo: !activo });
    cargar();
  };

  const eliminar = async (id: number) => {
    if (!confirm('¿Eliminar este webhook?')) return;
    await api.delete(`/webhooks/${id}`);
    cargar();
  };

  const testWebhook = async (id: number) => {
    const { data } = await api.post(`/webhooks/${id}/test`);
    alert(data.message || 'Error al enviar prueba');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Webhook className="text-indigo-600" /> Webhooks</h1>
          <p className="text-sm text-gray-500 mt-1">Recibe notificaciones en tiempo real en tus sistemas</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="flex items-center gap-1"><Plus size={14} /> Nuevo Webhook</Button>
      </div>

      {showCreate && (
        <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-4">
          <h3 className="text-sm font-semibold text-gray-900">Nuevo Webhook</h3>
          <Input id="wh-url" label="URL de destino" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://tu-servidor.com/webhook" />
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-2">Eventos a suscribir</label>
            <div className="flex flex-wrap gap-2">
              {eventosDisponibles.map(ev => (
                <button key={ev} onClick={() => toggleEvento(ev)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${selectedEventos.includes(ev) ? 'bg-indigo-100 text-indigo-700 ring-1 ring-indigo-300' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                  {ev}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-2">
            <Button onClick={crear} disabled={!url.trim() || selectedEventos.length === 0}>Crear Webhook</Button>
            <button onClick={() => setShowCreate(false)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">{t('common.cancel', 'Cancelar')}</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando...</div>
      ) : hooks.length === 0 ? (
        <div className="text-center py-12">
          <Zap size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay webhooks configurados</p>
          <p className="text-xs text-gray-400 mt-1">Crea uno para recibir eventos en tiempo real</p>
        </div>
      ) : (
        <div className="space-y-3">
          {hooks.map(wh => (
            <div key={wh.id} className={`rounded-xl border bg-white p-4 ${!wh.activo ? 'opacity-50' : 'border-gray-200'}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <code className="text-sm font-mono text-gray-800">{wh.url}</code>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {(wh.eventos || []).map(ev => (
                      <span key={ev} className="rounded-full bg-blue-50 px-2 py-0.5 text-xs text-blue-600">{ev}</span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-2 text-xs text-gray-400">
                    <span className="text-green-600">{wh.entregas_exitosas} exitosas</span>
                    <span className="text-red-500">{wh.entregas_fallidas} fallidas</span>
                    <span>Creado: {new Date(wh.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => testWebhook(wh.id)} className="rounded-lg p-1.5 text-blue-400 hover:bg-blue-50 hover:text-blue-600 transition" title="Enviar prueba"><Play size={14} /></button>
                  <button onClick={() => toggleActivo(wh.id, wh.activo)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 transition" title={wh.activo ? 'Pausar' : 'Activar'}>{wh.activo ? <Pause size={14} /> : <Play size={14} />}</button>
                  <button onClick={() => eliminar(wh.id)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-50 hover:text-red-600 transition" title="Eliminar"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function WebhooksPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><WebhooksContent /></Suspense>;
}
