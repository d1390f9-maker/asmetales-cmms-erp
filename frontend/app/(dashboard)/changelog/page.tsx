'use client';

import { useEffect, useState, Suspense } from 'react';
import { History, Sparkles, Bug, Wrench, Shield, Zap } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface Entry {
  id: number; version: string; titulo: string; descripcion: string;
  tipo: string; fecha: string;
}

const TYPE_CONFIG: Record<string, { icon: any; color: string; label: string }> = {
  feature: { icon: Sparkles, color: 'bg-blue-100 text-blue-700', label: 'Nueva funcionalidad' },
  fix: { icon: Bug, color: 'bg-red-100 text-red-700', label: 'Corrección' },
  improvement: { icon: Zap, color: 'bg-amber-100 text-amber-700', label: 'Mejora' },
  security: { icon: Shield, color: 'bg-green-100 text-green-700', label: 'Seguridad' },
  maintenance: { icon: Wrench, color: 'bg-gray-100 text-gray-700', label: 'Mantenimiento' },
};

function ChangelogContent() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/changelog').then(r => setEntries(r.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-12 text-gray-400">Cargando...</div>;

  const grouped = entries.reduce<Record<string, Entry[]>>((acc, e) => {
    (acc[e.version] = acc[e.version] || []).push(e);
    return acc;
  }, {});

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><History className="text-indigo-600" /> Changelog</h1>
        <p className="text-sm text-gray-500 mt-1">Novedades y actualizaciones de Apeiron Suite</p>
      </div>

      {Object.keys(grouped).length === 0 && (
        <div className="text-center py-12 text-gray-400">No hay entradas en el changelog aún</div>
      )}

      {Object.entries(grouped).map(([version, items]) => (
        <div key={version} className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-bold text-indigo-700">v{version}</span>
            <span className="text-xs text-gray-400">{new Date(items[0].fecha).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="space-y-3">
            {items.map(e => {
              const cfg = TYPE_CONFIG[e.tipo] || TYPE_CONFIG.feature;
              const Icon = cfg.icon;
              return (
                <div key={e.id} className="flex gap-3">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium shrink-0 ${cfg.color}`}>
                    <Icon size={12} /> {cfg.label}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{e.titulo}</p>
                    <p className="text-xs text-gray-500 mt-0.5 whitespace-pre-line">{e.descripcion}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ChangelogPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><ChangelogContent /></Suspense>;
}
