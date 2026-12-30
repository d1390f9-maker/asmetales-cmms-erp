'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';

interface I18nContext {
  locale: string;
  translations: Record<string, any>;
  t: (key: string) => string;
  setLocale: (locale: string) => void;
  fiscal: Record<string, any>;
  legal: Record<string, any>;
  formats: Record<string, any>;
  loading: boolean;
}

const DEFAULT_LOCALE = 'es-CO';
const CACHE: Record<string, Record<string, any>> = {};

export function useI18n(): I18nContext {
  const [locale, setLocaleState] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('apeiron_locale') || DEFAULT_LOCALE;
    }
    return DEFAULT_LOCALE;
  });
  const [translations, setTranslations] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (CACHE[locale]) {
        setTranslations(CACHE[locale]);
        setLoading(false);
        return;
      }
      try {
        const { data } = await api.get(`/i18n/${locale}`);
        CACHE[locale] = data.translations || {};
        setTranslations(CACHE[locale]);
      } catch {
        setTranslations({});
      }
      setLoading(false);
    }
    setLoading(true);
    load();
  }, [locale]);

  const setLocale = useCallback((newLocale: string) => {
    setLocaleState(newLocale);
    if (typeof window !== 'undefined') {
      localStorage.setItem('apeiron_locale', newLocale);
    }
  }, []);

  const t = useCallback(
    (key: string): string => {
      const parts = key.split('.');
      let current: any = translations;
      for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
          current = current[part];
        } else {
          return key;
        }
      }
      return typeof current === 'string' ? current : key;
    },
    [translations],
  );

  return {
    locale,
    translations,
    t,
    setLocale,
    fiscal: translations.fiscal || {},
    legal: translations.legal || {},
    formats: translations.formats || {},
    loading,
  };
}
