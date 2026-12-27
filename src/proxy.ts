import { type NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from '@i18n/routing'
import {
  MARKDOWN_FILE_BY_PATHNAME,
  matchHasMarkdown
} from '@shared/constants/pages'
import { acceptsMarkdown } from '@vercel/agent-readability'

const LOCALIZED_PATHNAME = /^\/(?<locale>en|fr)(?<pathname>\/.*)?$/u

const intlMiddleware = createMiddleware(routing)

const findMarkdownPathname = (pathname: string) => {
  const groups = LOCALIZED_PATHNAME.exec(pathname)?.groups
  const page = groups?.pathname ?? ''

  return groups && matchHasMarkdown(page)
    ? `/${groups.locale}/${MARKDOWN_FILE_BY_PATHNAME[page]}`
    : null
}

const MARKDOWN_EXTENSION = '.md'

export const proxy = (request: NextRequest) => {
  const { pathname } = request.nextUrl

  if (pathname.endsWith(MARKDOWN_EXTENSION)) {
    return NextResponse.next()
  }

  const markdownPathname = findMarkdownPathname(pathname)

  if (markdownPathname === null) {
    return intlMiddleware(request)
  }

  return acceptsMarkdown(request)
    ? NextResponse.rewrite(new URL(markdownPathname, request.url))
    : intlMiddleware(request)
}

export const config = {
  matcher: ['/', '/((?!api|_next|_vercel|.*\\..*).*)', '/(fr|en)/:path*']
}
