import {
  type Locales,
  locales
} from '@viclafouch/meme-studio-utilities/constants'

export const localesArray = Object.values(locales)

export type PagePropsWithLocaleParams<TProps extends object = object> =
  TProps & {
    params: Promise<{
      locale: Locales
    }>
  }

export const localePrefix = undefined
