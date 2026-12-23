const localeByLang = {
  en: 'en-IN',
  hi: 'hi-IN',
} as const;

export type Lang = keyof typeof localeByLang;

export function formatDate(date: Date, lang: Lang = 'en'): string {
  return new Intl.DateTimeFormat(localeByLang[lang], {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDateLong(date: Date, lang: Lang = 'en'): string {
  return new Intl.DateTimeFormat(localeByLang[lang], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function dayOfMonth(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', { day: '2-digit', timeZone: 'UTC' }).format(date);
}

export function monthShort(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' })
    .format(date)
    .toUpperCase();
}

export function yearOf(date: Date): number {
  return date.getUTCFullYear();
}
