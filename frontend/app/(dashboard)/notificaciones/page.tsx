'use client';

import { useEffect, useState } from 'react';
import { Bell, Check, CheckCheck, Settings, AlertTriangle, Wrench, Receipt, Package, Info, Clock } from 'lucide-react';
import api from '@/lib/api';
import { useTranslation } from '@/lib/i18n-context';

interface Notificacion {
  id: number;
  tipo: string;
  prioridad: string;
  titulo: string;
  mensaje: string;
  enlace: string;
  leida: boolean;
  leida_en: string;
  canal: string;
  created_at: string;
}

interface AlertaConfig {
  id: number;
  tipo_alerta: string;
  activa: boolean;
  dias_anticipacion: number;
  notificar_sistema: boolean;
  notificar_email: boolean;
  emails_destino: string[];
  hora_envio: string;
}

const TIPO_CONFIG: Record<string, { label: string; icon: any; color: string }> = {
  pm_vencido: { label: 'PM Próximo', icon: Wrench, color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20' },
  ot_pendiente: { label: 'OT Pendiente', icon: AlertTriangle, color: 'text-red-600 bg-red-50 dark:bg-red-900/20' },
  factura_vencer: { label: 'Factura por Vencer', icon: Receipt, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
  inventario_bajo: { label: 'Inventario Bajo', icon: Package, color: 'text-purple-600 bg-purple-50 dark:bg-purple-900/20' },
  general: { label: 'General', icon: Info, color: 'text-slate-600 bg-slate-50 dark:bg-slate-900/20' },
};

const PRIORIDAD_COLOR: Record<string, string> = {
  baja: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  media: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  alta: 'bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300',
  urgente: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
};

export default function NotificacionesPage() {
  const [notis, setNotis] = useState<Notificacion[]>([]);
  const [noLeidas, setNoLeidas] = useState(0);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<'todas' | 'no-leidas' | 'config'>('todas');
  const [configs, setConfigs] = useState<AlertaConfig[]>([]);

  const { t } = useTranslation();
  const cargar = async () => {
    setLoading(true);
    try {
      const leida = tab === 'no-leidas' ? 'false' : undefined;
      const [r1, r2] = await Promise.all([
        api.get('/notificaciones', { params: { leida, limite: 50 } }),
        api.get('/notificaciones/no-leidas'),
      ]);
      setNotis(r1.data);
      setNoLeidas(r2.data.no_leidas);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const cargarConfig = async () => {
    try {
      const r = await api.get('/notificaciones/alertas-config');
      setConfigs(r.data);
    } catch (e) { console.error(e); }
  };

  useEffect(() => {
    if (tab === 'config') cargarConfig();
    else cargar();
  }, [tab]);

  const marcarLeida = async (id: number) => {
    await api.put(`/notificaciones/${id}/leer`);
    cargar();
  };

  const marcarTodasLeidas = async () => {
    await api.put('/notificaciones/leer-todas');
    cargar();
  };

  const toggleAlerta = async (tipo: string, activa: boolean) => {
    await api.post('/notificaciones/alertas-config', { tipo_alerta: tipo, activa });
    cargarConfig();
  };

  const updateDias = async (tipo: string, dias: number) => {
    await api.post('/notificaciones/alertas-config', { tipo_alerta: tipo, dias_anticipacion: dias });
    cargarConfig();
  };

  const tiempoRelativo = (fecha: string) => {
    const diff = Date.now() - new Date(fecha).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `hace ${mins} min`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `hace ${hrs}h`;
    const dias = Math.floor(hrs / 24);
    return `hace ${dias}d`;
  };

  const ALERT_TYPES = [
    { tipo: 'pm_vencido', label: 'Planes de Mantenimiento Próximos', desc: 'Alerta cuando un PM está por vencer' },
    { tipo: 'factura_vencer', label: 'Facturas por Vencer', desc: 'Alerta cuando una factura está cerca de su vencimiento' },
    { tipo: 'inventario_bajo', label: 'Inventario Bajo', desc: 'Alerta cuando el stock llega al mínimo' },
    { tipo: 'ot_pendiente', label: 'Órdenes de Trabajo Pendientes', desc: 'Alerta para OT sin asignar o retrasadas' },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bell className="w-7 h-7 text-blue-600" />
            Centro de Notificaciones
            {noLeidas > 0 && <span className="ml-2 px-2.5 py-0.5 text-sm bg-red-500 text-white rounded-full">{noLeidas}</span>}
          </h1>
          <p className="text-sm text-slate-500 mt-1">Alertas automáticas y notificaciones del sistema</p>
        </div>
        {tab !== 'config' && noLeidas > 0 && (
          <button onClick={marcarTodasLeidas} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <CheckCheck className="w-4 h-4" /> Marcar todas como leídas
          </button>
        )}
      </div>

      <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg w-fit">
        {[
          { key: 'todas' as const, label: t('common.all_f', 'Todas') },
          { key: 'no-leidas' as const, label: `No leídas (${noLeidas})` },
          { key: 'config' as const, label: 'Configuración' },
        ].map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${tab === t.key ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'config' ? (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold flex items-center gap-2"><Settings className="w-5 h-5" /> Configuración de Alertas Automáticas</h2>
          {ALERT_TYPES.map(at => {
            const cfg = configs.find(c => c.tipo_alerta === at.tipo);
            return (
              <div key={at.tipo} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-slate-900 dark:text-white">{at.label}</h3>
                    <p className="text-sm text-slate-500">{at.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" checked={cfg?.activa ?? false} onChange={e => toggleAlerta(at.tipo, e.target.checked)} className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
                {cfg?.activa && (
                  <div className="mt-3 flex items-center gap-4 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <label className="text-sm text-slate-600 dark:text-slate-400">Días anticipación:</label>
                      <input type="number" value={cfg.dias_anticipacion} onChange={e => updateDias(at.tipo, parseInt(e.target.value))}
                        className="w-16 px-2 py-1 border rounded bg-white dark:bg-slate-700 text-sm" min="1" max="90" />
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Check className="w-4 h-4 text-green-500" /> Sistema
                      {cfg.notificar_email && <><Check className="w-4 h-4 text-green-500" /> Email</>}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : loading ? (
        <div className="text-center py-12 text-slate-500">Cargando notificaciones...</div>
      ) : notis.length === 0 ? (
        <div className="text-center py-12">
          <Bell className="w-12 h-12 mx-auto text-slate-300 mb-3" />
          <p className="text-slate-500">{tab === 'no-leidas' ? 'No hay notificaciones sin leer' : 'No hay notificaciones'}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {notis.map(noti => {
            const config = TIPO_CONFIG[noti.tipo] || TIPO_CONFIG.general;
            const Icon = config.icon;
            return (
              <div key={noti.id} className={`bg-white dark:bg-slate-800 rounded-xl border p-4 flex items-start gap-3 transition-colors ${noti.leida ? 'border-slate-200 dark:border-slate-700 opacity-70' : 'border-blue-200 dark:border-blue-800 bg-blue-50/50 dark:bg-blue-900/10'}`}>
                <div className={`p-2 rounded-lg ${config.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`font-medium ${noti.leida ? 'text-slate-600 dark:text-slate-400' : 'text-slate-900 dark:text-white'}`}>{noti.titulo}</h3>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${PRIORIDAD_COLOR[noti.prioridad] || ''}`}>{noti.prioridad}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{noti.mensaje}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {tiempoRelativo(noti.created_at)}</span>
                    {noti.enlace && <a href={noti.enlace} className="text-xs text-blue-600 hover:underline">{t('common.view_detail', 'Ver detalle')}</a>}
                    {!noti.leida && <button onClick={() => marcarLeida(noti.id)} className="text-xs text-blue-600 hover:underline flex items-center gap-1"><Check className="w-3 h-3" /> Marcar leída</button>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
