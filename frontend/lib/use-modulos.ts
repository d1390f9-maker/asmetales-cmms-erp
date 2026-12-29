'use client';

import { useState, useEffect } from 'react';
import api from './api';

let cachedModulos: string[] | null = null;

export function useModulosHabilitados() {
  const [modulos, setModulos] = useState<string[]>(cachedModulos || []);
  const [loaded, setLoaded] = useState(!!cachedModulos);

  useEffect(() => {
    if (cachedModulos) {
      setModulos(cachedModulos);
      setLoaded(true);
      return;
    }

    let cancelled = false;
    api
      .get('/licencias/modulos/habilitados')
      .then(({ data }) => {
        if (!cancelled) {
          cachedModulos = data;
          setModulos(data);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { modulos, loaded };
}

export function clearModulosCache() {
  cachedModulos = null;
}
