'use client';

import { useEffect, useState } from 'react';
import { CreditCard, Package, CheckCircle, AlertTriangle, Clock, RefreshCcw, ChevronDown, ChevronUp } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useTranslation } from '@/lib/i18n-context';

interface Plan {
  id: string;
  nombre: string;
  clave: string;
  descripcion: string;
  precio_licencia: number;
  precio_implementacion: number;
  precio_suscripcion_mensual: number;
  modulos_incluidos: string[];
  max_usuarios: number;
  max_activos: number;
  activo: boolean;
  orden: number;
}

interface Suscripcion {
  id: string;
  empresa_id: string;
  plan_id: string;
  estado: string;
  fecha_inicio: string;
  fecha_fin: string;
  fecha_proximo_pago: string;
  monto_mensual: number;
  modulos_adicionales: string[];
  plan?: Plan;
}

interface Modulo {
  id: string;
  clave: string;
  nombre: string;
  descripcion: string;
  categoria: string;
  icono: string;
  ruta_frontend: string;
  activo: boolean;
}

const ESTADO_COLORS: Record<string, string> = {
  activa: 'bg-green-100 text-green-700',
  trial: 'bg-yellow-100 text-yellow-700',
  suspendida: 'bg-red-100 text-red-700',
  cancelada: 'bg-gray-100 text-gray-500',
};


export default function LicenciasPage() {
  const { fmt: COP } = useCurrency();
  const [planes, setPlanes] = useState<Plan[]>([]);
  const [suscripciones, setSuscripciones] = useState<Suscripcion[]>([]);
  const [modulos, setModulos] = useState<Modulo[]>([]);
  const [habilitados, setHabilitados] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedPlan, setExpandedPlan] = useState<string | null>(null);

  const { t } = useTranslation();
  useEffect(() => {
    setLoading(true);
    Promise.all([
      api.get('/licencias/planes').then(r => r.data).catch(() => []),
      api.get('/licencias/suscripciones').then(r => r.data).catch(() => []),
      api.get('/licencias/modulos').then(r => r.data).catch(() => []),
      api.get('/licencias/modulos/habilitados').then(r => r.data).catch(() => []),
    ]).then(([p, s, m, h]) => {
      setPlanes(p);
      setSuscripciones(s);
      setModulos(m);
      setHabilitados(h);
    }).finally(() => setLoading(false));
  }, []);

  const activeSub = suscripciones.find(s => s.estado === 'activa') || suscripciones[0];
  const activePlan = planes.find(p => p.id === activeSub?.plan_id);

  const fmtDate = (d: string) => d ? new Date(d).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <RefreshCcw className="h-8 w-8 animate-spin text-blue-500" />
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <CreditCard className="h-7 w-7 text-blue-600" /> Licencias y Suscripciones
        </h1>
        <p className="text-sm text-slate-500 mt-1">Gestión del plan activo y módulos habilitados</p>
      </div>

      {activeSub && (
        <div className="rounded-xl border bg-gradient-to-br from-blue-50 to-indigo-50 p-6 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-slate-900">{activePlan?.nombre || 'Plan'}</h2>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${ESTADO_COLORS[activeSub.estado] || 'bg-gray-100'}`}>
                  {activeSub.estado}
                </span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{activePlan?.descripcion}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-700">{COP(activeSub.monto_mensual || activePlan?.precio_suscripcion_mensual || 0)}</div>
              <div className="text-xs text-slate-500">/mes</div>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-lg bg-white/60 p-3">
              <div className="text-xs text-slate-500">Inicio</div>
              <div className="font-medium text-slate-700">{fmtDate(activeSub.fecha_inicio)}</div>
            </div>
            <div className="rounded-lg bg-white/60 p-3">
              <div className="text-xs text-slate-500">Vencimiento</div>
              <div className="font-medium text-slate-700">{fmtDate(activeSub.fecha_fin)}</div>
            </div>
            <div className="rounded-lg bg-white/60 p-3">
              <div className="text-xs text-slate-500">Próximo pago</div>
              <div className="font-medium text-slate-700">{fmtDate(activeSub.fecha_proximo_pago)}</div>
            </div>
            <div className="rounded-lg bg-white/60 p-3">
              <div className="text-xs text-slate-500">Módulos activos</div>
              <div className="font-medium text-slate-700">{habilitados.length} de {modulos.filter(m => m.activo).length}</div>
            </div>
          </div>
        </div>
      )}

      {!activeSub && (
        <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-center">
          <AlertTriangle className="mx-auto h-8 w-8 text-yellow-500 mb-2" />
          <p className="font-medium text-yellow-800">Sin suscripción activa</p>
          <p className="text-sm text-yellow-600 mt-1">Todos los módulos están disponibles en modo trial.</p>
        </div>
      )}

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3">Módulos habilitados</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {modulos.filter(m => m.activo).map(m => {
            const enabled = habilitados.length === 0 || habilitados.includes(m.clave);
            return (
              <div key={m.id} className={`flex items-center gap-3 rounded-lg border p-3 ${enabled ? 'bg-white' : 'bg-gray-50 opacity-60'}`}>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm ${enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                  {enabled ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-slate-700 truncate">{m.nombre}</div>
                  <div className="text-xs text-slate-400">{m.categoria}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-3">Planes disponibles</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {planes.filter(p => p.activo).sort((a, b) => a.orden - b.orden).map(p => (
            <div key={p.id} className={`rounded-xl border p-5 transition-shadow hover:shadow-md ${activePlan?.id === p.id ? 'border-blue-300 bg-blue-50/30 ring-1 ring-blue-200' : 'bg-white'}`}>
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">{p.nombre}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{p.descripcion}</p>
                </div>
                {activePlan?.id === p.id && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">Actual</span>
                )}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-xl font-bold text-slate-900">{COP(p.precio_suscripcion_mensual)}</span>
                <span className="text-xs text-slate-500">/mes</span>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Licencia: {COP(p.precio_licencia)} · Implementación: {COP(p.precio_implementacion)}
              </div>
              <div className="mt-2 text-xs text-slate-600">
                {p.modulos_incluidos.length} módulos · {p.max_usuarios === -1 ? 'Usuarios ilimitados' : `Max. ${p.max_usuarios} usuarios`}
              </div>
              <button
                onClick={() => setExpandedPlan(expandedPlan === p.id ? null : p.id)}
                className="mt-2 flex items-center gap-1 text-xs text-blue-600 hover:text-blue-800">
                {expandedPlan === p.id ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                {expandedPlan === p.id ? 'Ocultar módulos' : 'Ver módulos incluidos'}
              </button>
              {expandedPlan === p.id && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {p.modulos_incluidos.map(m => (
                    <span key={m} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">{m}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
