'use client';

import { ReactNode } from 'react';
import { useModulosHabilitados } from '@/lib/use-modulos';
import { Lock } from 'lucide-react';

interface ModuloGateProps {
  modulo: string;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function ModuloGate({ modulo, children, fallback }: ModuloGateProps) {
  const { modulos, loaded } = useModulosHabilitados();

  if (!loaded) return null;

  if (modulos.length > 0 && !modulos.includes(modulo)) {
    if (fallback) return <>{fallback}</>;
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="rounded-full bg-slate-100 dark:bg-slate-800 p-4 mb-4">
          <Lock className="w-8 h-8 text-slate-400" />
        </div>
        <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300">
          Módulo no disponible
        </h2>
        <p className="text-sm text-slate-500 mt-1 max-w-md">
          Este módulo no está incluido en su plan actual.
          Contacte al administrador para habilitarlo.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
