import type { Metadata } from 'next'
import { routing } from '@i18n/routing'
import { baseURL } from '@shared/constants/env'
import {
  MARKDOWN_FILE_BY_PATHNAME,
  MARKDOWN_MEDIA_TYPE,
  matchHasMarkdown
} from '@shared/constants/pages'
import type { Locales } from '@viclafouch/meme-studio-utilities/constants'

type PageUrlParams = {
  locale: Locales
  pathname: string
}

export const buildPageUrl = ({ locale, pathname }: PageUrlParams) => {
  return new URL(`/${locale}${pathname}`, baseURL).href
}

export const buildLanguageUrls = (pathname: string) => {
  const translations = routing.locales.map((locale) => {
    return [locale, buildPageUrl({ locale, pathname })] as const
  })

  return {
    ...Object.fromEntries(translations),
    'x-default': buildPageUrl({ locale: routing.defaultLocale, pathname })
  }
}

export const buildPageAlternates = ({
  locale,
  pathname
}: PageUrlParams): NonNullable<Metadata['alternates']> => {
  return {
    canonical: buildPageUrl({ locale, pathname }),
    languages: buildLanguageUrls(pathname),
    types: matchHasMarkdown(pathname)
      ? {
          [MARKDOWN_MEDIA_TYPE]: buildPageUrl({
            locale,
            pathname: `/${MARKDOWN_FILE_BY_PATHNAME[pathname]}`
          })
        }
      : {}
  }
}
