const localization = {
  defaultLocale: 'es',
  locales: [
    {
      code: 'es',
      label: 'Castellano',
    },
    {
      code: 'ca',
      label: 'Català',
    },
    {
      code: 'en',
      label: 'English',
    },
  ],
}

export type Locale = 'es' | 'ca' | 'en'

export const isLocale = (locale: string): locale is Locale => {
  return localization.locales.some(l => l.code === locale)
}

export default localization
