import React from 'react'
import type { Metadata } from 'next'
import { Alata } from 'next/font/google'
import { notFound } from 'next/navigation'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { ToastContainer } from '@components/notification-provider'
import { PromoBanner } from '@components/promo-banner'
import { routing } from '@i18n/navigation'
import { GoogleAnalytics } from '@next/third-parties/google'
import { QueryProvider } from '@queries/query-provider'
import { IS_PROD } from '@shared/constants/env'
import { ModalProvider } from '@stores/modal/modal.provider'
import { css, cx } from '@styled-system/css'
import '@fortawesome/fontawesome-svg-core/styles.css'
import '@styles/globals.css'

const atlata = Alata({ weight: '400', subsets: ['latin'] })

type LocaleParamsProps = {
  params: Promise<{ locale: string }>
}

type RootLayoutProps = LocaleParamsProps & {
  children: React.ReactNode
}

export async function generateMetadata({
  params
}: LocaleParamsProps): Promise<Metadata> {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const t = await getTranslations({ locale })

  return {
    title: {
      template: 'Meme Studio | %s',
      default: t('common.createMeme')
    }
  }
}

export function generateStaticParams() {
  return routing.locales.map((locale) => {
    return { locale }
  })
}

const RootLayout = async ({ children, params }: RootLayoutProps) => {
  const { locale } = await params

  if (!hasLocale(routing.locales, locale)) {
    notFound()
  }

  const messages = await getMessages()

  return (
    <html lang={locale}>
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
          <NextIntlClientProvider messages={messages} locale={locale}>
            <ToastContainer
              position="bottom-left"
              draggable={false}
              theme="dark"
            />
            <PromoBanner />
            <ModalProvider>{children}</ModalProvider>
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
      {IS_PROD ? <GoogleAnalytics gaId="G-70NQKBLW0T" /> : null}
    </html>
  )
}

export default RootLayout
