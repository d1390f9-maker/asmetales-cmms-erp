'use client';

import { useEffect, useState, Suspense } from 'react';
import { Settings, Globe, Bell, Clock, Save } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n-context';

interface Prefs {
  idioma: string; tema: string; timezone: string;
  notif_email: boolean; notif_push: boolean;
  notif_ot_asignada: boolean; notif_pm_vencido: boolean;
  notif_stock_bajo: boolean; notif_factura_vencer: boolean;
  formato_fecha: string; pagina_inicio: string;
}

const DEFAULTS: Prefs = {
  idioma: 'es', tema: 'light', timezone: 'America/Bogota',
  notif_email: true, notif_push: true,
  notif_ot_asignada: true, notif_pm_vencido: true,
  notif_stock_bajo: true, notif_factura_vencer: true,
  formato_fecha: 'DD/MM/YYYY', pagina_inicio: '/dashboard',
};

const IDIOMAS = [
  { code: 'es', label: 'Español' }, { code: 'en', label: 'English' },
  { code: 'pt', label: 'Português' }, { code: 'fr', label: 'Français' },
];

const TEMAS = [
  { code: 'light', label: 'Claro' }, { code: 'dark', label: 'Oscuro' },
  { code: 'system', label: 'Sistema' },
];

const FORMATOS = ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'];

const TIMEZONES = [
  'America/Bogota', 'America/Mexico_City', 'America/Lima', 'America/Santiago',
  'America/Buenos_Aires', 'America/Sao_Paulo', 'America/Caracas', 'America/Panama',
  'America/Guayaquil', 'America/La_Paz', 'America/Asuncion', 'America/Montevideo',
  'America/Santo_Domingo', 'America/Havana', 'America/Costa_Rica', 'America/Tegucigalpa',
  'US/Eastern', 'US/Central', 'US/Pacific', 'Europe/Madrid',
];

function PreferenciasContent() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/me/preferencias').then(r => setPrefs({ ...DEFAULTS, ...r.data })).finally(() => setLoading(false));
  }, []);

  const guardar = async () => {
    await api.put('/me/preferencias', prefs);
    setMsg('Preferencias guardadas');
    setTimeout(() => setMsg(''), 3000);
  };

  const toggle = (key: keyof Prefs) => setPrefs(p => ({ ...p, [key]: !p[key] }));

  if (loading) return <div className="text-center py-12 text-gray-400">Cargando...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Settings className="text-indigo-600" /> Preferencias</h1>
        <p className="text-sm text-gray-500 mt-1">Personaliza tu experiencia en Apeiron Suite</p>
      </div>

      {msg && (
        <div className="rounded-lg bg-green-50 border border-green-200 p-3 text-sm text-green-700">{msg}</div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-5">
        <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><Globe size={16} /> Regional</h3>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-medium text-gray-500">Idioma</label>
            <select value={prefs.idioma} onChange={e => setPrefs(p => ({ ...p, idioma: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              {IDIOMAS.map(i => <option key={i.code} value={i.code}>{i.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500">Tema</label>
            <select value={prefs.tema} onChange={e => setPrefs(p => ({ ...p, tema: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              {TEMAS.map(t => <option key={t.code} value={t.code}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500">Zona horaria</label>
            <select value={prefs.timezone} onChange={e => setPrefs(p => ({ ...p, timezone: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              {TIMEZONES.map(tz => <option key={tz} value={tz}>{tz.replace(/_/g, ' ')}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500">Formato de fecha</label>
            <select value={prefs.formato_fecha} onChange={e => setPrefs(p => ({ ...p, formato_fecha: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
              {FORMATOS.map(f => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-medium text-gray-500">Página de inicio al ingresar</label>
          <select value={prefs.pagina_inicio} onChange={e => setPrefs(p => ({ ...p, pagina_inicio: e.target.value }))}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm">
            <option value="/dashboard">Dashboard</option>
            <option value="/ordenes-trabajo">Órdenes de Trabajo</option>
            <option value="/activos">Activos</option>
            <option value="/inventario">Inventario</option>
            <option value="/facturacion">Facturación</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
        <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><Bell size={16} /> Notificaciones</h3>

        <div className="space-y-3">
          {([
            ['notif_email', 'Notificaciones por correo'],
            ['notif_push', 'Notificaciones push (navegador)'],
            ['notif_ot_asignada', 'OT asignada a mí'],
            ['notif_pm_vencido', 'Plan de mantenimiento vencido'],
            ['notif_stock_bajo', 'Stock bajo en inventario'],
            ['notif_factura_vencer', 'Factura por vencer'],
          ] as [keyof Prefs, string][]).map(([key, label]) => (
            <label key={key} className="flex items-center justify-between py-1">
              <span className="text-sm text-gray-700">{label}</span>
              <button type="button" onClick={() => toggle(key)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${prefs[key] ? 'bg-indigo-600' : 'bg-gray-200'}`}>
                <span className={`inline-block h-4 w-4 rounded-full bg-white transition-transform ${prefs[key] ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </label>
          ))}
        </div>
      </div>

      <Button onClick={guardar} className="flex items-center gap-1"><Save size={14} /> Guardar preferencias</Button>
    </div>
  );
}

export default function PreferenciasPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><PreferenciasContent /></Suspense>;
}
