'use client';

import { useEffect, useState, Suspense } from 'react';
import { Key, Plus, Trash2, Copy, CheckCircle, AlertTriangle } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useTranslation } from '@/lib/i18n-context';

interface ApiKeyItem {
  id: number; nombre: string; key_prefix: string; permisos: string[];
  activa: boolean; ultimo_uso: string; uso_total: number; expira_en: string; created_at: string;
}

function ApiKeysContent() {
  const [keys, setKeys] = useState<ApiKeyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [nombre, setNombre] = useState('');
  const [newKey, setNewKey] = useState('');
  const [copied, setCopied] = useState(false);

  const { t } = useTranslation();
  const cargar = () => {
    setLoading(true);
    api.get('/api-keys').then(r => setKeys(r.data)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const crear = async () => {
    if (!nombre.trim()) return;
    try {
      const { data } = await api.post('/api-keys', { nombre, permisos: ['read', 'write'] });
      setNewKey(data.key);
      setNombre('');
      setShowCreate(false);
      cargar();
    } catch { /* ignore */ }
  };

  const revocar = async (id: number) => {
    if (!confirm('¿Revocar esta API key? No se puede deshacer.')) return;
    await api.delete(`/api-keys/${id}`);
    cargar();
  };

  const copiar = () => {
    navigator.clipboard.writeText(newKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Key className="text-indigo-600" /> API Keys</h1>
          <p className="text-sm text-gray-500 mt-1">Tokens de acceso para integraciones externas</p>
        </div>
        <Button onClick={() => setShowCreate(true)} className="flex items-center gap-1"><Plus size={14} /> Nueva Key</Button>
      </div>

      {newKey && (
        <div className="rounded-xl border-2 border-amber-300 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="text-amber-600 mt-0.5 shrink-0" size={20} />
            <div className="flex-1">
              <h3 className="text-sm font-bold text-amber-800">Guarda esta key — no se mostrará de nuevo</h3>
              <div className="mt-2 flex items-center gap-2">
                <code className="flex-1 rounded-lg bg-white border border-amber-200 px-3 py-2 text-xs font-mono text-gray-800 select-all">{newKey}</code>
                <button onClick={copiar} className="shrink-0 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs hover:bg-amber-100 transition flex items-center gap-1">
                  {copied ? <><CheckCircle size={12} className="text-green-500" /> Copiado</> : <><Copy size={12} /> Copiar</>}
                </button>
              </div>
              <button onClick={() => setNewKey('')} className="mt-2 text-xs text-amber-600 hover:underline">Entendido, ya la guardé</button>
            </div>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Nueva API Key</h3>
          <div className="flex gap-3">
            <div className="flex-1">
              <Input id="key-name" label="Nombre descriptivo" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Ej: Integración PowerBI" />
            </div>
            <div className="flex items-end gap-2">
              <Button onClick={crear} disabled={!nombre.trim()}>Generar</Button>
              <button onClick={() => setShowCreate(false)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-500 hover:bg-gray-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12 text-gray-400">Cargando...</div>
      ) : keys.length === 0 ? (
        <div className="text-center py-12">
          <Key size={40} className="mx-auto text-gray-300 mb-3" />
          <p className="text-gray-500">No hay API keys configuradas</p>
          <p className="text-xs text-gray-400 mt-1">Crea una para conectar herramientas externas a Apeiron</p>
        </div>
      ) : (
        <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-xs text-gray-500 uppercase">
              <tr>
                <th className="px-4 py-3 text-left">{t('common.name', t('common.name', 'Nombre'))}</th>
                <th className="px-4 py-3 text-left">Prefijo</th>
                <th className="px-4 py-3 text-left">Permisos</th>
                <th className="px-4 py-3 text-left">{t('common.status', t('common.status', 'Estado'))}</th>
                <th className="px-4 py-3 text-left">Uso</th>
                <th className="px-4 py-3 text-left">Creada</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {keys.map(k => (
                <tr key={k.id} className={!k.activa ? 'opacity-50' : ''}>
                  <td className="px-4 py-3 font-medium text-gray-900">{k.nombre}</td>
                  <td className="px-4 py-3"><code className="text-xs bg-gray-100 px-2 py-0.5 rounded">{k.key_prefix}...</code></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">{(k.permisos || []).map(p => <span key={p} className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs text-indigo-600">{p}</span>)}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${k.activa ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{k.activa ? t('common.active_f', 'Activa') : 'Revocada'}</span>
                  </td>
                  <td className="px-4 py-3 text-xs text-gray-500">{k.uso_total} llamadas</td>
                  <td className="px-4 py-3 text-xs text-gray-400">{new Date(k.created_at).toLocaleDateString()}</td>
                  <td className="px-4 py-3">
                    {k.activa && (
                      <button onClick={() => revocar(k.id)} className="rounded-lg p-1.5 text-red-400 hover:bg-red-50 hover:text-red-600 transition"><Trash2 size={14} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function ApiKeysPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><ApiKeysContent /></Suspense>;
}
