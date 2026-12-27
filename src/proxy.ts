import createMiddleware from 'next-intl/middleware'
import { routing } from '@i18n/routing'

export const proxy = createMiddleware(routing)

export const config = {
  matcher: ['/', '/((?!api|_next|_vercel|.*\\..*).*)', '/(fr|en)/:path*']
}
