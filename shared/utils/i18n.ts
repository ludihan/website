import en from '../dictionaries/en.json'
import pt from '../dictionaries/pt.json'

const dictionaries = { en, pt }

export type Locale = keyof typeof dictionaries
export type Dictionary = typeof en

export const locales = Object.keys(dictionaries) as Locale[]
export const defaultLocale: Locale = 'en'

export const localeNames: Record<Locale, string> = {
  en: 'English',
  pt: 'Português',
}

export const dateLocales: Record<Locale, string> = {
  en: 'en-GB',
  pt: 'pt-BR',
}

export const openGraphLocales: Record<Locale, string> = {
  en: 'en_US',
  pt: 'pt_BR',
}

export const hasLocale = (locale: string): locale is Locale => locale in dictionaries

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale]

export function formatDate(lang: Locale, d: Date | string, style: 'numeric' | 'long') {
  const options: Intl.DateTimeFormatOptions =
    style === 'numeric'
      ? { timeZone: 'UTC' }
      : { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' }
  return new Date(d).toLocaleDateString(dateLocales[lang], options)
}
