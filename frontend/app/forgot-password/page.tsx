'use client';

import { useState } from 'react';
import { ClipboardList, Mail, ArrowLeft } from 'lucide-react';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await fetch(`${API}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      setSent(true);
    } catch {
      setError('Error de conexión. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3">
          <div className="rounded-xl bg-blue-600 p-3">
            <ClipboardList size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Recuperar contraseña</h1>
        </div>

        {sent ? (
          <div className="rounded-xl bg-white p-6 shadow-xl text-center space-y-4">
            <Mail size={40} className="mx-auto text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-900">Revisa tu correo</h2>
            <p className="text-sm text-gray-500">
              Si el correo <strong>{email}</strong> está registrado, recibirás un enlace para restablecer tu contraseña.
            </p>
            <a href="/login" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:underline">
              <ArrowLeft size={14} /> Volver al login
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="rounded-xl bg-white p-6 shadow-xl space-y-4">
            <p className="text-sm text-gray-500">Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña.</p>

            {error && <div className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600">{error}</div>}

            <Input
              id="email"
              label="Correo electrónico"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="tu@empresa.com"
              required
            />
            <Button type="submit" disabled={loading || !email} className="w-full">
              {loading ? 'Enviando...' : 'Enviar instrucciones'}
            </Button>
          </form>
        )}

        <p className="mt-4 text-center text-xs text-slate-500">
          <a href="/login" className="text-blue-400 hover:text-blue-300 transition flex items-center justify-center gap-1">
            <ArrowLeft size={12} /> Volver al login
          </a>
        </p>
      </div>
    </div>
  );
}
