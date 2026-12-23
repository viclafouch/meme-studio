'use client'

import React from 'react'
import {
  type AbstractIntlMessages,
  type Locale,
  NextIntlClientProvider
} from 'next-intl'

type I18NProviderProps = {
  messages: AbstractIntlMessages
  locale: Locale
  children: React.ReactNode
  timeZone: string
  now: Date
}

export const I18NProvider = ({
  messages,
  locale,
  children,
  timeZone,
  now
}: I18NProviderProps) => {
  return (
    <NextIntlClientProvider
      timeZone={timeZone}
      locale={locale}
      messages={messages}
      now={now}
    >
      {children}
    </NextIntlClientProvider>
  )
}
