import React from 'react'
import { ToastContainer } from 'react-toastify'
import type { Metadata } from 'next'
import { Alata } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getLocale, getTranslations } from 'next-intl/server'
import { PromoBanner } from '@components/promo-banner'
import { routing } from '@i18n/routing'
import { GoogleAnalytics } from '@next/third-parties/google'
import { QueryProvider } from '@queries/query-provider'
import { IS_PROD } from '@shared/constants/env'
import { LLMS_PATHNAME } from '@shared/constants/pages'
import { ModalProvider } from '@stores/modal/modal.provider'
import { css, cx } from '@styled-system/css'
import '@fortawesome/fontawesome-svg-core/styles.css'
import '@styles/globals.css'

const atlata = Alata({ weight: '400', subsets: ['latin'] })

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations()

  return {
    title: {
      template: 'Meme Studio | %s',
      default: `Meme Studio | ${t('common.createMeme')}`
    }
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => {
    return { locale }
  })
}

type RootLayoutProps = LayoutProps<'/[locale]'>

const RootLayout = async ({ children }: RootLayoutProps) => {
  const locale = await getLocale()

  return (
    <html lang={locale}>
      <head>
        <link rel="describedby" type="text/plain" href={LLMS_PATHNAME} />
      </head>
      <body
        className={cx(
          atlata.className,
          css({
            minH: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            bg: 'secondary',
            color: 'secondary.textContrast'
          })
        )}
      >
        <QueryProvider>
          <NextIntlClientProvider>
            <ToastContainer
              position="bottom-left"
              draggable={false}
              theme="dark"
            />
            <React.Suspense fallback={null}>
              <PromoBanner />
            </React.Suspense>
            <ModalProvider>{children}</ModalProvider>
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
      {IS_PROD ? <GoogleAnalytics gaId="G-70NQKBLW0T" /> : null}
    </html>
  )
}

export default RootLayout
