'use client';

import { useEffect, useState, ReactNode } from 'react';

interface Props {
  modulo: string;
  accion: 'crear' | 'editar' | 'eliminar';
  children: ReactNode;
}

export default function PermisoGate({ modulo, accion, children }: Props) {
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.es_super_admin) { setAllowed(true); return; }
      const permisos: string[] = user.permisos || [];
      if (permisos.length === 0) { setAllowed(true); return; }
      setAllowed(permisos.includes(`${modulo}:${accion}`));
    } catch {
      setAllowed(true);
    }
  }, [modulo, accion]);

  if (!allowed) return null;
  return <>{children}</>;
}
