import { baseURL } from '@shared/constants/env'
import {
  type Locales,
  locales
} from '@viclafouch/meme-studio-utilities/constants'
import type { Meme } from '@viclafouch/meme-studio-utilities/schemas'
import { getMemeSlug } from '@viclafouch/meme-studio-utilities/utils'

type Metadata = {
  name: Meme['name']
  keywords: Meme['keywords']
  slug: ReturnType<typeof getMemeSlug>
  url: string
  locale: Locales
}

type MetadataByLocale = {
  [locales.en]: Metadata
} & Partial<Record<Exclude<Locales, 'en'>, Metadata>>

export function getMemeMetadata(meme: Meme): MetadataByLocale {
  const slug = getMemeSlug({ name: meme.name, id: meme.id })

  const urlEn = new URL(baseURL)
  urlEn.pathname = `/en/create/${slug}`

  return meme.translations.reduce<MetadataByLocale>(
    (accumulator, translation) => {
      const localeURL = new URL(baseURL)
      const intlSlug = getMemeSlug({ name: translation.name, id: meme.id })
      localeURL.pathname = `/${translation.locale}/create/${intlSlug}`
      accumulator[translation.locale] = {
        name: translation.name,
        keywords: translation.keywords,
        slug: intlSlug,
        locale: translation.locale,
        url: localeURL.toString()
      }

      return accumulator
    },
    {
      en: {
        name: meme.name,
        keywords: meme.keywords,
        slug,
        locale: locales.en,
        url: urlEn.toString()
      }
    }
  )
}

export const buildTemplateLanguageUrls = (metadata: MetadataByLocale) => {
  const translations = Object.values(metadata).map(({ locale, url }) => {
    return [locale, url] as const
  })

  return {
    ...Object.fromEntries(translations),
    'x-default': metadata[locales.en].url
  }
}
