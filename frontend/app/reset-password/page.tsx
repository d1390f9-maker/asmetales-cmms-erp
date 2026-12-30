'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ClipboardList, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api';

function ResetContent() {
  const params = useSearchParams();
  const token = params.get('token') || '';
  const [valid, setValid] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) { setValid(false); return; }
    fetch(`${API}/auth/validate-reset-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token }),
    })
      .then(r => r.json())
      .then(d => setValid(d.valid))
      .catch(() => setValid(false));
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) { setError('Las contraseñas no coinciden'); return; }
    if (password.length < 8) { setError('Mínimo 8 caracteres'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, nueva_password: password }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setDone(true);
    } catch {
      setError('Error de conexión');
    } finally {
      setLoading(false);
    }
  };

  if (valid === null) return <div className="text-center py-12 text-slate-400">Verificando token...</div>;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3"><ClipboardList size={32} className="text-white" /></div>
          <h1 className="text-2xl font-bold text-white">Nueva contraseña</h1>
        </div>

        {!valid ? (
          <div className="rounded-xl bg-white p-6 shadow-xl text-center space-y-4">
            <XCircle size={40} className="mx-auto text-red-500" />
            <h2 className="text-lg font-semibold text-gray-900">Token inválido o expirado</h2>
            <p className="text-sm text-gray-500">El enlace ha expirado o ya fue utilizado. Solicita uno nuevo.</p>
            <a href="/forgot-password" className="text-sm text-blue-600 hover:underline">Solicitar nuevo enlace</a>
          </div>
        ) : done ? (
          <div className="rounded-xl bg-white p-6 shadow-xl text-center space-y-4">
            <CheckCircle size={40} className="mx-auto text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900">Contraseña actualizada</h2>
            <p className="text-sm text-gray-500">Ya puedes iniciar sesión con tu nueva contraseña.</p>
            <a href="/login" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline"><ArrowLeft size={14} /> Ir al login</a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-xl space-y-4">
            {error && <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</div>}
            <Input id="password" label="Nueva contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 8 caracteres" required />
            <Input id="confirm" label="Confirmar contraseña" type="password" value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Repite la contraseña" required />
            <Button type="submit" disabled={loading || !password || !confirm} className="w-full">
              {loading ? 'Guardando...' : 'Cambiar contraseña'}
            </Button>
          </form>
        )}

        <p className="mt-4 text-center">
          <a href="/login" className="text-xs text-blue-400 hover:text-blue-300 flex items-center justify-center gap-1"><ArrowLeft size={12} /> Volver al login</a>
        </p>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-900 text-slate-400">Cargando...</div>}><ResetContent /></Suspense>;
}
