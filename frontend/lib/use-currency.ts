'use client';

import { useMemo } from 'react';
import { useContextoEmpresa } from './use-contexto';
import { formatCurrency, getCurrencyFormatter } from './currency';

export function useCurrency() {
  const { contexto } = useContextoEmpresa();
  const moneda = contexto?.moneda || 'COP';

  const fmt = useMemo(() => getCurrencyFormatter(moneda), [moneda]);

  return { moneda, fmt, formatCurrency: (v: number) => formatCurrency(v, moneda) };
}
