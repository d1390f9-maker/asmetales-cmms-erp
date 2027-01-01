'use client';

import { useState, useEffect } from 'react';
import { Clock, Wrench, FileText, Package, Users2, ClipboardList, Boxes, RefreshCw } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

const TIPO_ICONS: Record<string, any> = {
  orden_trabajo: Wrench,
  factura: FileText,
  activo: Package,
  cliente: Users2,
  orden_servicio: Boxes,
  plan_pm: ClipboardList,
};

const ACCION_COLORS: Record<string, string> = {
  crear: 'bg-green-500',
  actualizar: 'bg-blue-500',
  eliminar: 'bg-red-500',
  estado: 'bg-amber-500',
  aprobar: 'bg-emerald-500',
  rechazar: 'bg-red-400',
};

function timeAgo(date: string): string {
  const diff = Date.now() - new Date(date).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'ahora';
  if (mins < 60) return `hace ${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `hace ${hrs}h`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `hace ${days}d`;
  return new Date(date).toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
}

export default function ActividadPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const { t } = useTranslation();
  const load = () => {
    setLoading(true);
    api.get('/timeline/recent')
      .then(r => setItems(r.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Actividad Reciente</h1>
          <p className="text-sm text-slate-500">Historial de cambios en el sistema</p>
        </div>
        <button onClick={load} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Actualizar
        </button>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
          </div>
        ) : items.length === 0 ? (
          <div className="py-12 text-center text-sm text-slate-400">
            <Clock size={32} className="mx-auto mb-2 text-slate-300" />
            Sin actividad registrada
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {items.map(item => {
              const Icon = TIPO_ICONS[item.entidad_tipo] || Clock;
              const dotColor = ACCION_COLORS[item.accion] || 'bg-slate-400';
              return (
                <div key={item.id} className="flex items-start gap-4 px-5 py-4 hover:bg-slate-50 transition-colors">
                  <div className="relative mt-0.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
                      <Icon size={16} className="text-slate-500" />
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${dotColor}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-slate-700">{item.descripcion}</p>
                    <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                      <span>{item.usuario}</span>
                      <span>{timeAgo(item.created_at)}</span>
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500">
                        {item.entidad_tipo}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
