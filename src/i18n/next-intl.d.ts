import type { en } from './locales/en'
import type { routing } from './routing'

declare module 'next-intl' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- next-intl reads its config through interface merging, a type alias cannot merge
  interface AppConfig {
    Locale: (typeof routing.locales)[number]
    Messages: typeof en
  }
}
