'use client';

import { useEffect, useState, ReactNode } from 'react';

interface Props {
  modulo?: string;
  accion?: 'ver' | 'crear' | 'editar' | 'eliminar';
  permiso?: string;
  children: ReactNode;
}

export default function PermisoGate({ modulo, accion, permiso, children }: Props) {
  const [allowed, setAllowed] = useState(true);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      if (user.es_super_admin) { setAllowed(true); return; }
      const permisos: string[] = user.permisos || [];
      if (permisos.length === 0) { setAllowed(true); return; }
      const check = permiso || (modulo && accion ? `${modulo}:${accion}` : null);
      if (!check) { setAllowed(true); return; }
      setAllowed(permisos.includes(check));
    } catch {
      setAllowed(true);
    }
  }, [modulo, accion, permiso]);

  if (!allowed) return null;
  return <>{children}</>;
}
