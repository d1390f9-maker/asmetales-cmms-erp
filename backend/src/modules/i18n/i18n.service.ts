import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class I18nService {
  private translations: Record<string, any> = {};
  private readonly localesDir = path.join(__dirname, 'locales');
  private readonly defaultLocale = 'es-CO';
  private readonly supportedLocales = ['es-CO', 'es-MX', 'en', 'pt-BR'];

  constructor() {
    this.loadAllLocales();
  }

  private loadAllLocales() {
    for (const locale of this.supportedLocales) {
      const filePath = path.join(this.localesDir, `${locale}.json`);
      if (fs.existsSync(filePath)) {
        this.translations[locale] = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      }
    }
  }

  getLocales(): { codigo: string; nombre: string }[] {
    return this.supportedLocales
      .filter((l) => this.translations[l])
      .map((l) => ({
        codigo: l,
        nombre: this.translations[l]?.meta?.name || l,
      }));
  }

  getTranslations(locale: string): Record<string, any> {
    return this.translations[locale] || this.translations[this.defaultLocale] || {};
  }

  getSection(locale: string, section: string): Record<string, any> {
    const t = this.getTranslations(locale);
    return t[section] || {};
  }

  translate(locale: string, key: string): string {
    const parts = key.split('.');
    let current: any = this.getTranslations(locale);
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        current = this.resolveFallback(key);
        break;
      }
    }
    return typeof current === 'string' ? current : key;
  }

  private resolveFallback(key: string): string {
    const parts = key.split('.');
    let current: any = this.translations[this.defaultLocale];
    for (const part of parts) {
      if (current && typeof current === 'object' && part in current) {
        current = current[part];
      } else {
        return key;
      }
    }
    return typeof current === 'string' ? current : key;
  }

  getFiscalContext(locale: string): Record<string, any> {
    return this.getSection(locale, 'fiscal');
  }

  getLegalContext(locale: string): Record<string, any> {
    return this.getSection(locale, 'legal');
  }

  getFormats(locale: string): Record<string, any> {
    return this.getSection(locale, 'formats');
  }

  isSupported(locale: string): boolean {
    return this.supportedLocales.includes(locale);
  }

  getDefaultLocale(): string {
    return this.defaultLocale;
  }

  resolveLocale(requested?: string): string {
    if (requested && this.isSupported(requested)) return requested;
    if (requested) {
      const lang = requested.split('-')[0];
      const match = this.supportedLocales.find((l) => l.startsWith(lang + '-'));
      if (match) return match;
    }
    return this.defaultLocale;
  }
}
