import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'
import createMDX from '@next/mdx'

const withNextIntl = createNextIntlPlugin('./src/i18n/index.ts')

const withMDX = createMDX({
  extension: /\.(md|mdx)$/u
})

const nextConfig: NextConfig = {
  reactStrictMode: true
}

export default withMDX(withNextIntl(nextConfig))
