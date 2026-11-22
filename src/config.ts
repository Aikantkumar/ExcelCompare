export const locales = ['en', 'es', 'zh', 'ja', 'fr', 'de', 'pt', 'ko', 'it'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeConfig: Record<Locale, { dir: 'ltr' | 'rtl'; locale: string; name: string; nativeName: string }> = {
  en: { dir: 'ltr', locale: 'en_US', name: 'English', nativeName: 'English' },
  es: { dir: 'ltr', locale: 'es_ES', name: 'Spanish', nativeName: 'Español' },
  zh: { dir: 'ltr', locale: 'zh_CN', name: 'Chinese', nativeName: '中文' },
  ja: { dir: 'ltr', locale: 'ja_JP', name: 'Japanese', nativeName: '日本語' },
  fr: { dir: 'ltr', locale: 'fr_FR', name: 'French', nativeName: 'Français' },
  de: { dir: 'ltr', locale: 'de_DE', name: 'German', nativeName: 'Deutsch' },
  pt: { dir: 'ltr', locale: 'pt_PT', name: 'Portuguese', nativeName: 'Português' },
  ko: { dir: 'ltr', locale: 'ko_KR', name: 'Korean', nativeName: '한국어' },
  it: { dir: 'ltr', locale: 'it_IT', name: 'Italian', nativeName: 'Italiano' },
};

export const siteUrl = 'https://excelcomparecolumns.com';

export function cleanPathname(pathname: string): string {
  let clean = pathname.split(/[?#]/)[0];
  clean = clean.replace(/\/index(\.html)?$/, '');
  clean = clean.replace(/\.html$/, '');
  clean = clean.replace(/\/+/g, '/');
  if (clean.length > 1 && clean.endsWith('/')) {
    clean = clean.slice(0, -1);
  }
  return clean || '/';
}

export function getLocaleFromPathname(pathname: string): Locale {
  const clean = cleanPathname(pathname);
  for (const loc of locales) {
    if (clean === `/${loc}` || clean.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return defaultLocale;
}

export function stripLocalePrefix(pathname: string): string {
  const clean = cleanPathname(pathname);
  for (const l of locales) {
    if (clean === `/${l}` || clean.startsWith(`/${l}/`)) {
      const rest = clean.slice(`/${l}`.length);
      return rest === '' ? '/' : rest;
    }
  }
  return clean;
}

export function getLocalizedPathname(locale: Locale, pathname: string): string {
  const base = stripLocalePrefix(pathname);
  if (locale === defaultLocale) return base;
  return `/${locale}${base === '/' ? '' : base}`;
}

export function localizePath(pathname: string, locale: Locale): string {
  return getLocalizedPathname(locale, pathname);
}

export function buildCanonical(locale: Locale, pathname: string): string {
  const path = localizePath(pathname, locale);
  return `${siteUrl}${path}`;
}

export function isDefaultLocale(locale: Locale): boolean {
  return locale === defaultLocale;
}
