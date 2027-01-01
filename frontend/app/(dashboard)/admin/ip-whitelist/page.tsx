'use client';

import { useState, useEffect } from 'react';
import { Globe, Plus, Trash2, X } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

export default function IpWhitelistPage() {
  const [ips, setIps] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ ip_address: '', descripcion: '' });

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/ip-whitelist').then(r => setIps(r.data)).catch(() => {});
  }, []);

  const create = async () => {
    const r = await api.post('/ip-whitelist', form);
    setIps([r.data, ...ips]);
    setShowModal(false);
    setForm({ ip_address: '', descripcion: '' });
  };

  const remove = async (id: number) => {
    await api.delete(`/ip-whitelist/${id}`);
    setIps(ips.filter(i => i.id !== id));
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">IP Whitelist</h1>
          <p className="text-sm text-slate-500">Restringe el acceso solo a IPs autorizadas</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
          <Plus size={16} /> Agregar IP
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        {ips.length === 0 ? (
          <div className="py-12 text-center">
            <Globe size={40} className="mx-auto mb-3 text-slate-300" />
            <p className="text-sm text-slate-500">Sin restricciones de IP</p>
            <p className="text-xs text-slate-400 mt-1">Todas las IPs tienen acceso</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {ips.map(ip => (
              <div key={ip.id} className="flex items-center gap-4 px-5 py-4">
                <div className="h-2.5 w-2.5 rounded-full bg-green-500" />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-sm font-medium text-slate-700">{ip.ip_address}</p>
                  <p className="text-xs text-slate-400">
                    {ip.descripcion || 'Sin descripción'} · {ip.creado_por}
                  </p>
                </div>
                <button onClick={() => remove(ip.id)} className="rounded p-1.5 text-slate-400 hover:text-red-500">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">Agregar IP</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={18} /></button>
            </div>
            <div className="space-y-3">
              <input value={form.ip_address} onChange={e => setForm({ ...form, ip_address: e.target.value })} placeholder="192.168.1.0/24" className="w-full rounded-lg border border-slate-200 px-3 py-2 font-mono text-sm" />
              <input value={form.descripcion} onChange={e => setForm({ ...form, descripcion: e.target.value })} placeholder="Descripción (opcional)" className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm" />
            </div>
            <div className="mt-5 flex gap-3">
              <button onClick={() => setShowModal(false)} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:bg-slate-50">{t('common.cancel', t('common.cancel', 'Cancelar'))}</button>
              <button onClick={create} disabled={!form.ip_address} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">{t('common.add', t('common.add', 'Agregar'))}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
