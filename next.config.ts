import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import createMDX from '@next/mdx'

const withNextIntl = createNextIntlPlugin('./src/i18n/index.ts')

const withMDX = createMDX()

const IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD = true

const SECURITY_HEADERS = [
  {
    key: 'Content-Security-Policy',
    value:
      "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()'
  }
]

const nextConfig: NextConfig = {
  reactStrictMode: true,
  headers: () => {
    return [{ source: '/:path*', headers: SECURITY_HEADERS }]
  },
  // Measured in December 2026: 9 kB more in the studio and slower typing, with no faster drag
  reactCompiler: false,
  typescript: { ignoreBuildErrors: IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD }
}

export default withMDX(withNextIntl(nextConfig))
