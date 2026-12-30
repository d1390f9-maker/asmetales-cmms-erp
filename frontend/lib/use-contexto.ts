'use client';

import { useState, useEffect, createContext, useContext } from 'react';
import api from './api';

export interface ContextoEmpresa {
  usuario: { id: string; email: string; nombre: string; rol: string; es_super_admin: boolean };
  empresa_id: string;
  empresa_nombre: string;
  pais: string;
  idioma: string;
  moneda: string;
  modulos: string[];
  permisos: string[];
  config: Record<string, any>;
}

let cachedContexto: ContextoEmpresa | null = null;

export function useContextoEmpresa() {
  const [contexto, setContexto] = useState<ContextoEmpresa | null>(cachedContexto);
  const [loading, setLoading] = useState(!cachedContexto);

  useEffect(() => {
    if (cachedContexto) {
      setContexto(cachedContexto);
      setLoading(false);
      return;
    }

    let cancelled = false;
    api
      .get('/me/contexto')
      .then(({ data }) => {
        if (!cancelled) {
          cachedContexto = data;
          setContexto(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, []);

  return { contexto, loading };
}

export function clearContextoCache() {
  cachedContexto = null;
}
