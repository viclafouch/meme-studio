import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import createMDX from '@next/mdx'

const withNextIntl = createNextIntlPlugin('./src/i18n/index.ts')

const withMDX = createMDX()

const IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD = true

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Measured in December 2026: 9 kB more in the studio and slower typing, with no faster drag
  reactCompiler: false,
  typescript: { ignoreBuildErrors: IS_TYPECHECKED_BY_TSRS_BEFORE_BUILD }
}

export default withMDX(withNextIntl(nextConfig))
