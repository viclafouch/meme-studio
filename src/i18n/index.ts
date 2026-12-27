import { notFound } from 'next/navigation'
import { locale as getRootLocale } from 'next/root-params'
import { hasLocale } from 'next-intl'
import { getRequestConfig } from 'next-intl/server'
import { routing } from './routing'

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
export default getRequestConfig(async (request) => {
  const locale = request.locale ?? (await getRootLocale())

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  return {
    locale,
    messages: await loadMessagesByLocale[locale]()
  }
})
