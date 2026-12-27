import type { MetadataRoute } from 'next'
import { routing } from '@i18n/routing'
import { getMemes } from '@shared/api/memes'
import { STATIC_PATHNAMES } from '@shared/constants/pages'
import {
  buildTemplateLanguageUrls,
  getMemeMetadata
} from '@shared/helpers/meme-metadata'
import { buildLanguageUrls, buildPageUrl } from '@shared/helpers/page-url'

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const memes = await getMemes({ locale: 'en' })

  const pages = STATIC_PATHNAMES.flatMap((pathname) => {
    return routing.locales.map((locale) => {
      return {
        url: buildPageUrl({ locale, pathname }),
        alternates: { languages: buildLanguageUrls(pathname) }
      }
    })
  })

  const templates = memes.flatMap((meme) => {
    const metadata = getMemeMetadata(meme)
    const languages = buildTemplateLanguageUrls(metadata)

    return Object.values(metadata).map(({ url }) => {
      return { url, alternates: { languages } }
    })
  })

  return [...pages, ...templates]
}

export default sitemap
