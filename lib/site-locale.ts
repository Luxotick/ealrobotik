export type SiteLocale = 'tr' | 'en'
export type SiteText = string | Record<SiteLocale, string>

export function localize(text: SiteText, locale: SiteLocale) {
  return typeof text === 'string' ? text : text[locale]
}

