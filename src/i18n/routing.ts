import { defineRouting } from 'next-intl/routing'

const IS_TRANSLATION_NAMED_BY_THE_PROXY = false

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'en',
  alternateLinks: IS_TRANSLATION_NAMED_BY_THE_PROXY
})
