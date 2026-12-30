const LOCALE_MAP: Record<string, string> = {
  COP: 'es-CO', MXN: 'es-MX', BRL: 'pt-BR', CLP: 'es-CL', PEN: 'es-PE',
  ARS: 'es-AR', UYU: 'es-UY', CRC: 'es-CR', GTQ: 'es-GT', BOB: 'es-BO',
  PYG: 'es-PY', DOP: 'es-DO', HTG: 'fr-HT', SRD: 'nl-SR', USD: 'en-US',
  TTD: 'en-TT', JMD: 'en-JM',
};

export function formatCurrency(value: number, currencyCode = 'COP'): string {
  const locale = LOCALE_MAP[currencyCode] || 'es-CO';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function getCurrencyFormatter(currencyCode = 'COP') {
  return (value: number) => formatCurrency(value, currencyCode);
}
