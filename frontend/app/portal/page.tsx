'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PortalAccesoPage() {
  const router = useRouter();
  const [token, setToken] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) { setError('Ingrese el token de acceso'); return; }
    setError('');
    setLoading(true);
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4100/api';
      const res = await fetch(`${baseUrl}/portal-cliente/verificar?token=${encodeURIComponent(token.trim())}`);
      if (!res.ok) throw new Error('Token inválido');
      router.push(`/portal/${token.trim()}`);
    } catch {
      setError('Token inválido o expirado. Contacte a su proveedor para obtener acceso.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-md">
        <div className="rounded-xl border bg-white p-8 shadow-sm">
          <div className="mb-6 text-center">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-2xl font-bold text-white">
              A
            </div>
            <h2 className="text-xl font-bold text-gray-900">Portal del Cliente</h2>
            <p className="mt-1 text-sm text-gray-500">
              Ingrese su token de acceso para consultar documentos
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Token de Acceso
              </label>
              <input
                type="text"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Pegue aquí su token..."
                className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                autoFocus
              />
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 px-4 py-2.5 text-sm text-red-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Verificando...' : 'Acceder'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-gray-400">
            Si no tiene un token de acceso, solicítelo a su empresa proveedora del servicio.
          </p>
        </div>
      </div>
    </div>
  );
}
