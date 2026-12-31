'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import api from '@/lib/api';

interface I18nCtx {
  locale: string;
  setLocale: (l: string) => void;
  t: (key: string, fallback?: string) => string;
  fiscal: Record<string, any>;
  formats: Record<string, any>;
  ready: boolean;
}

const I18nContext = createContext<I18nCtx>({
  locale: 'es-CO',
  setLocale: () => {},
  t: (k) => k,
  fiscal: {},
  formats: {},
  ready: false,
});

const CACHE: Record<string, Record<string, any>> = {};

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('apeiron_locale') || 'es-CO';
    }
    return 'es-CO';
  });
  const [data, setData] = useState<Record<string, any>>({});
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (CACHE[locale]) {
        if (!cancelled) { setData(CACHE[locale]); setReady(true); }
        return;
      }
      try {
        const { data: resp } = await api.get(`/i18n/${locale}`);
        const translations = resp.translations || resp || {};
        CACHE[locale] = translations;
        if (!cancelled) { setData(translations); setReady(true); }
      } catch {
        if (!cancelled) { setData({}); setReady(true); }
      }
    }
    load();
    return () => { cancelled = true; };
  }, [locale]);

  const setLocale = useCallback((l: string) => {
    setLocaleState(l);
    if (typeof window !== 'undefined') localStorage.setItem('apeiron_locale', l);
  }, []);

  const t = useCallback((key: string, fallback?: string): string => {
    const parts = key.split('.');
    let cur: any = data;
    for (const p of parts) {
      if (cur && typeof cur === 'object' && p in cur) cur = cur[p];
      else return fallback ?? key;
    }
    return typeof cur === 'string' ? cur : (fallback ?? key);
  }, [data]);

  return (
    <I18nContext.Provider value={{
      locale,
      setLocale,
      t,
      fiscal: data.fiscal || {},
      formats: data.formats || {},
      ready,
    }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
