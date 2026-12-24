import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { routing } from './navigation'

const loadMessagesByLocale = {
  en: async () => {
    const { en } = await import('./locales/en')

    return en
  },
  fr: async () => {
    const { fr } = await import('./locales/fr')

    return fr
  }
}

// oxlint-disable-next-line import/no-default-export -- next-intl loads the request config through the default export
export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale
  const locale = hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale

  const messages = await loadMessagesByLocale[locale]()

  return {
    messages,
    timeZone: 'Europe/Vienna',
    now: new Date(),
    locale
  }
})
