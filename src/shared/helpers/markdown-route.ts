import { notFound } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { routing } from '@i18n/routing'
import { MARKDOWN_MEDIA_TYPE, type MarkdownFile } from '@shared/constants/pages'
import { renderMarkdownPage } from '@shared/helpers/markdown-pages'
import { applyMarkdownHeaders } from '@vercel/agent-readability'

type LocaleContext = {
  params: Promise<{ locale: string }>
}

export const generateLocaleParams = () => {
  return routing.locales.map((locale) => {
    return { locale }
  })
}

export const createMarkdownHandler = (file: MarkdownFile) => {
  return async (_request: Request, { params }: LocaleContext) => {
    const { locale } = await params

    if (!hasLocale(routing.locales, locale)) {
      notFound()
    }

    const { markdown, url } = await renderMarkdownPage(file, locale)
    const headers = new Headers({
      'Content-Type': `${MARKDOWN_MEDIA_TYPE}; charset=utf-8`
    })
    applyMarkdownHeaders(headers, { canonicalUrl: url })

    return new Response(markdown, { headers })
  }
}
