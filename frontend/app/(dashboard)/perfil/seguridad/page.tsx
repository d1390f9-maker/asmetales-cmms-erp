'use client';

import { useEffect, useState, Suspense } from 'react';
import { Shield, Smartphone, Monitor, LogOut, QrCode, CheckCircle, XCircle } from 'lucide-react';
import api from '@/lib/api';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { useTranslation } from '@/lib/i18n-context';

interface Session {
  id: number; ip_address: string; user_agent: string; dispositivo: string;
  ubicacion: string; last_activity: string; created_at: string;
}

function SeguridadContent() {
  const [twoFaStatus, setTwoFaStatus] = useState({ enabled: false, configured: false });
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [setupSecret, setSetupSecret] = useState('');
  const [setupUrl, setSetupUrl] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [disableCode, setDisableCode] = useState('');
  const [msg, setMsg] = useState('');

  const { t } = useTranslation();
  const cargar = () => {
    setLoading(true);
    Promise.all([
      api.get('/auth/2fa/status').then(r => setTwoFaStatus(r.data)),
      api.get('/auth/sessions').then(r => setSessions(r.data)).catch(() => setSessions([])),
    ]).finally(() => setLoading(false));
  };

  useEffect(() => { cargar(); }, []);

  const setup2FA = async () => {
    const { data } = await api.post('/auth/2fa/setup');
    setSetupSecret(data.secret);
    setSetupUrl(data.otpauth_url);
  };

  const verify2FA = async () => {
    const { data } = await api.post('/auth/2fa/verify', { code: verifyCode });
    if (data.error) { setMsg(data.error); return; }
    setMsg('2FA activado exitosamente');
    setSetupSecret(''); setSetupUrl(''); setVerifyCode('');
    cargar();
  };

  const disable2FA = async () => {
    const { data } = await api.post('/auth/2fa/disable', { code: disableCode });
    if (data.error) { setMsg(data.error); return; }
    setMsg('2FA desactivado');
    setDisableCode('');
    cargar();
  };

  const revokeSession = async (id: number) => {
    await api.post(`/auth/sessions/${id}/revoke`);
    cargar();
  };

  const revokeAll = async () => {
    if (!confirm('¿Cerrar todas las sesiones?')) return;
    await api.post('/auth/sessions/revoke-all');
    cargar();
  };

  const timeAgo = (d: string) => {
    if (!d) return '';
    const diff = Date.now() - new Date(d).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `hace ${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `hace ${hrs}h`;
    return `hace ${Math.floor(hrs / 24)}d`;
  };

  if (loading) return <div className="text-center py-12 text-gray-400">Cargando...</div>;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><Shield className="text-indigo-600" /> Seguridad</h1>
        <p className="text-sm text-gray-500 mt-1">Gestiona la autenticación de dos factores y las sesiones activas</p>
      </div>

      {msg && (
        <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-sm text-blue-700 flex items-center justify-between">
          {msg}
          <button onClick={() => setMsg('')} className="text-blue-400 hover:text-blue-600">&times;</button>
        </div>
      )}

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Smartphone size={20} className="text-indigo-500" />
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Autenticación de Dos Factores (2FA)</h3>
              <p className="text-xs text-gray-500">Protege tu cuenta con un código temporal</p>
            </div>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-medium ${twoFaStatus.enabled ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
            {twoFaStatus.enabled ? t('common.active', 'Activo') : t('common.inactive', 'Inactivo')}
          </span>
        </div>

        {!twoFaStatus.enabled && !setupSecret && (
          <Button onClick={setup2FA} className="flex items-center gap-1"><QrCode size={14} /> Configurar 2FA</Button>
        )}

        {setupSecret && (
          <div className="space-y-3 rounded-lg bg-gray-50 p-4">
            <p className="text-sm text-gray-700">Escanea este código con tu app de autenticación (Google Authenticator, Authy, etc.):</p>
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200">
              <QrCode size={40} className="text-indigo-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs text-gray-400 mb-1">O ingresa este código manualmente:</p>
                <code className="text-sm font-mono font-bold text-gray-900 select-all break-all">{setupSecret}</code>
              </div>
            </div>
            <div className="flex gap-2 items-end">
              <div className="flex-1">
                <Input id="verify-code" label="Código de verificación" value={verifyCode} onChange={e => setVerifyCode(e.target.value)} placeholder="000000" />
              </div>
              <Button onClick={verify2FA} disabled={verifyCode.length !== 6}><CheckCircle size={14} /> Verificar</Button>
            </div>
          </div>
        )}

        {twoFaStatus.enabled && (
          <div className="space-y-3 rounded-lg bg-red-50 p-4">
            <p className="text-sm text-red-700">Para desactivar 2FA ingresa un código de tu app:</p>
            <div className="flex gap-2 items-end">
              <div className="flex-1">
                <Input id="disable-code" label="Código TOTP" value={disableCode} onChange={e => setDisableCode(e.target.value)} placeholder="000000" />
              </div>
              <button onClick={disable2FA} disabled={disableCode.length !== 6}
                className="rounded-lg bg-red-600 text-white px-4 py-2 text-sm font-medium hover:bg-red-700 disabled:opacity-50 flex items-center gap-1">
                <XCircle size={14} /> Desactivar
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Monitor size={20} className="text-indigo-500" />
            <div>
              <h3 className="text-sm font-semibold text-gray-900">Sesiones Activas</h3>
              <p className="text-xs text-gray-500">Dispositivos conectados a tu cuenta</p>
            </div>
          </div>
          {sessions.length > 0 && (
            <button onClick={revokeAll} className="text-xs text-red-500 hover:underline flex items-center gap-1"><LogOut size={12} /> Cerrar todas</button>
          )}
        </div>

        {sessions.length === 0 ? (
          <p className="text-sm text-gray-400 py-4 text-center">No hay sesiones registradas</p>
        ) : (
          <div className="space-y-2">
            {sessions.map(s => (
              <div key={s.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm text-gray-900">{s.dispositivo || 'Dispositivo desconocido'}</p>
                  <p className="text-xs text-gray-400">{s.ip_address} · {s.ubicacion || 'Ubicación desconocida'}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">{timeAgo(s.last_activity || s.created_at)}</span>
                  <button onClick={() => revokeSession(s.id)} className="text-xs text-red-400 hover:text-red-600"><LogOut size={12} /></button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function SeguridadPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><SeguridadContent /></Suspense>;
}
