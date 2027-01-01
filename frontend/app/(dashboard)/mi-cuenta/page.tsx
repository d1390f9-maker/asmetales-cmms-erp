'use client';

import { useEffect, useState, Suspense } from 'react';
import { Building2, CreditCard, Calendar, Package, Shield, Globe } from 'lucide-react';
import api from '@/lib/api';
import { useCurrency } from '@/lib/use-currency';
import { useContextoEmpresa } from '@/lib/use-contexto';
import { useTranslation } from '@/lib/i18n-context';

interface Suscripcion {
  id: string;
  estado: string;
  fecha_inicio: string;
  fecha_fin: string;
  monto_mensual: number;
  tamano_clave: string;
  modulos_adicionales: string[];
  plan_clave: string;
  plan_nombre: string;
  plan_descripcion: string;
  modulos_incluidos: string[];
  precio_suscripcion_mensual: number;
  razon_social: string;
  nombre_comercial: string;
  pais_principal: string;
  moneda_reporte: string;
  estado_licencia: string;
  licencia_vence: string;
}

const ESTADO_BADGE: Record<string, string> = {
  trial: 'bg-amber-100 text-amber-700',
  activa: 'bg-green-100 text-green-700',
  suspendida: 'bg-red-100 text-red-700',
  vencida: 'bg-gray-100 text-gray-700',
  cancelada: 'bg-red-100 text-red-700',
};

const TAMANO_LABEL: Record<string, string> = {
  micro: 'Micro (1-10)', pyme: 'PYME (11-50)', mediana: 'Mediana (51-200)', grande: 'Grande (200+)',
};

function MiCuentaContent() {
  const [sub, setSub] = useState<Suscripcion | null>(null);
  const [loading, setLoading] = useState(true);
  const { fmt: formatMoney } = useCurrency();
  const { contexto } = useContextoEmpresa();

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/me/suscripcion').then(r => setSub(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>;
  if (!sub || sub.id === undefined) return <div className="py-20 text-center text-gray-400">Sin suscripción activa</div>;

  const diasRestantes = Math.max(0, Math.ceil((new Date(sub.fecha_fin).getTime() - Date.now()) / 86400000));
  const totalModulos = (sub.modulos_incluidos || []).length + (sub.modulos_adicionales || []).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Building2 className="text-indigo-600" /> Mi Cuenta</h1>
        <p className="text-sm text-gray-500 mt-1">Información de tu empresa y suscripción</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-lg bg-indigo-100 p-2"><Building2 size={20} className="text-indigo-600" /></div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{sub.nombre_comercial || sub.razon_social}</p>
              <p className="text-xs text-gray-500">{sub.razon_social}</p>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex justify-between"><span>País</span><span className="font-medium">{sub.pais_principal}</span></div>
            <div className="flex justify-between"><span>Moneda</span><span className="font-medium">{sub.moneda_reporte}</span></div>
            <div className="flex justify-between"><span>Tamaño</span><span className="font-medium">{TAMANO_LABEL[sub.tamano_clave] || sub.tamano_clave}</span></div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-lg bg-green-100 p-2"><CreditCard size={20} className="text-green-600" /></div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{sub.plan_nombre}</p>
              <p className="text-xs text-gray-500">{sub.plan_descripcion}</p>
            </div>
          </div>
          <div className="space-y-1 text-xs text-gray-600">
            <div className="flex justify-between">
              <span>{t('common.status', t('common.status', 'Estado'))}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${ESTADO_BADGE[sub.estado] || 'bg-gray-100 text-gray-700'}`}>{sub.estado}</span>
            </div>
            <div className="flex justify-between"><span>Módulos</span><span className="font-medium">{totalModulos}</span></div>
          </div>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="rounded-lg bg-amber-100 p-2"><Calendar size={20} className="text-amber-600" /></div>
            <div>
              <p className="text-sm font-semibold text-gray-900">{diasRestantes} días restantes</p>
              <p className="text-xs text-gray-500">Vence: {new Date(sub.fecha_fin).toLocaleDateString()}</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-indigo-600 h-2 rounded-full transition-all" style={{ width: `${Math.min(100, (diasRestantes / 30) * 100)}%` }} />
          </div>
          {diasRestantes <= 7 && (
            <p className="mt-2 text-xs text-red-500 font-medium">Tu suscripción vence pronto</p>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Package size={16} /> Módulos incluidos en tu plan</h2>
        <div className="flex flex-wrap gap-2">
          {(sub.modulos_incluidos || []).map(m => (
            <span key={m} className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 border border-indigo-200">{m}</span>
          ))}
        </div>
        {(sub.modulos_adicionales || []).length > 0 && (
          <>
            <h3 className="text-xs font-semibold text-gray-700 mt-4 mb-2">Módulos adicionales</h3>
            <div className="flex flex-wrap gap-2">
              {sub.modulos_adicionales.map(m => (
                <span key={m} className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 border border-amber-200">{m}</span>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2"><Shield size={16} /> Detalles de facturación</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
          <div><p className="text-gray-500">Mensualidad base</p><p className="text-lg font-bold text-gray-900">{formatMoney(sub.precio_suscripcion_mensual)}</p></div>
          <div><p className="text-gray-500">Monto actual</p><p className="text-lg font-bold text-gray-900">{formatMoney(sub.monto_mensual)}</p></div>
          <div><p className="text-gray-500">Inicio</p><p className="font-medium text-gray-900">{new Date(sub.fecha_inicio).toLocaleDateString()}</p></div>
          <div><p className="text-gray-500">Próximo cobro</p><p className="font-medium text-gray-900">{new Date(sub.fecha_fin).toLocaleDateString()}</p></div>
        </div>
      </div>
    </div>
  );
}

export default function MiCuentaPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><MiCuentaContent /></Suspense>;
}
