'use client';

import { useEffect, useState, Suspense } from 'react';
import { User, Mail, Shield, Lock, Save, CheckCircle, Settings } from 'lucide-react';
import api from '@/lib/api';
import Input from '@/components/ui/input';
import Button from '@/components/ui/button';
import { useTranslation } from '@/lib/i18n-context';

interface Perfil {
  id: number; nombre: string; email: string; cargo: string; activo: boolean; created_at: string; rol_nombre: string;
}

function PerfilContent() {
  const [perfil, setPerfil] = useState<Perfil | null>(null);
  const [loading, setLoading] = useState(true);
  const [nombre, setNombre] = useState('');
  const [cargo, setCargo] = useState('');
  const [saved, setSaved] = useState(false);

  const [actual, setActual] = useState('');
  const [nueva, setNueva] = useState('');
  const [nueva2, setNueva2] = useState('');
  const [passMsg, setPassMsg] = useState('');
  const [passOk, setPassOk] = useState(false);

  const { t } = useTranslation();
  useEffect(() => {
    api.get('/me/perfil').then(r => {
      setPerfil(r.data);
      setNombre(r.data.nombre || '');
      setCargo(r.data.cargo || '');
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const guardarPerfil = async () => {
    try {
      await api.put('/me/perfil', { nombre, cargo });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
      const u = JSON.parse(localStorage.getItem('user') || '{}');
      u.nombre = nombre;
      localStorage.setItem('user', JSON.stringify(u));
    } catch { /* ignore */ }
  };

  const cambiarPassword = async () => {
    setPassMsg(''); setPassOk(false);
    if (nueva !== nueva2) { setPassMsg('Las contraseñas no coinciden'); return; }
    if (nueva.length < 8) { setPassMsg('Mínimo 8 caracteres'); return; }
    try {
      const { data } = await api.put('/me/cambiar-password', { actual, nueva });
      if (data.error) { setPassMsg(data.error); return; }
      setPassOk(true); setPassMsg('Contraseña actualizada');
      setActual(''); setNueva(''); setNueva2('');
    } catch { setPassMsg('Error al cambiar contraseña'); }
  };

  if (loading) return <div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>;
  if (!perfil) return null;

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2"><User className="text-indigo-600" /> Mi Perfil</h1>
        <p className="text-sm text-gray-500 mt-1">Información personal y seguridad</p>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><User size={16} /> Datos personales</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input id="nombre" label="Nombre completo" value={nombre} onChange={e => setNombre(e.target.value)} />
          <Input id="cargo" label="Cargo" value={cargo} onChange={e => setCargo(e.target.value)} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">
              <Mail size={14} /> {perfil.email}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Rol</label>
            <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">
              <Shield size={14} /> {perfil.rol_nombre || 'Sin rol'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={guardarPerfil} className="flex items-center gap-1"><Save size={14} /> Guardar</Button>
          {saved && <span className="flex items-center gap-1 text-xs text-green-600"><CheckCircle size={14} /> Guardado</span>}
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-900 flex items-center gap-2"><Lock size={16} /> Cambiar contraseña</h2>
        <Input id="actual" label="Contraseña actual" type="password" value={actual} onChange={e => setActual(e.target.value)} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input id="nueva" label="Nueva contraseña" type="password" value={nueva} onChange={e => setNueva(e.target.value)} placeholder="Mínimo 8 caracteres" />
          <Input id="nueva2" label="Confirmar nueva" type="password" value={nueva2} onChange={e => setNueva2(e.target.value)} />
        </div>
        {passMsg && <p className={`text-xs ${passOk ? 'text-green-600' : 'text-red-500'}`}>{passMsg}</p>}
        <Button onClick={cambiarPassword} disabled={!actual || !nueva} className="flex items-center gap-1"><Lock size={14} /> Cambiar contraseña</Button>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-400">
          Miembro desde: {new Date(perfil.created_at).toLocaleDateString()}
        </div>
        <div className="flex gap-4">
          <a href="/perfil/seguridad" className="text-xs text-indigo-600 hover:underline flex items-center gap-1">
            <Shield size={12} /> Seguridad →
          </a>
          <a href="/perfil/preferencias" className="text-xs text-indigo-600 hover:underline flex items-center gap-1">
            <Settings size={12} /> Preferencias →
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PerfilPage() {
  return <Suspense fallback={<div className="flex h-64 items-center justify-center text-gray-400">Cargando...</div>}><PerfilContent /></Suspense>;
}
