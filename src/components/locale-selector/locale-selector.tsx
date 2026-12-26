'use client'

import React from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { FlagEn } from '@components/locale-selector/flags/en'
import { FlagFr } from '@components/locale-selector/flags/fr'
import { Link, usePathname } from '@i18n/navigation'
import { routing } from '@i18n/routing'
import { css } from '@styled-system/css'
import { Box, VStack } from '@styled-system/jsx'
import type { Locales } from '@viclafouch/meme-studio-utilities/constants'

const FlagByLocale = {
  en: FlagEn,
  fr: FlagFr
} as const satisfies Record<Locales, React.ElementType>

export const LocaleSelector = () => {
  const t = useTranslations()
  const pathname = usePathname()
  const locale = useLocale()
  const [isActive, setIsActive] = React.useState<boolean>(false)

  const handleOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault()
    setIsActive(true)
  }

  React.useEffect(() => {
    const handleClose = (event: MouseEvent) => {
      event.preventDefault()
      setIsActive(false)
    }

    if (isActive) {
      document.addEventListener('click', handleClose, false)
    }

    return () => {
      document.removeEventListener('click', handleClose, false)
    }
  }, [isActive])

  const localesList: Record<Locales, string> = {
    en: t('common.english'),
    fr: t('common.french')
  }

  const CurrentFlagComponent = FlagByLocale[locale]

  return (
    <Box position="relative">
      <button
        type="button"
        onClick={handleOpen}
        aria-label={t('common.switchLang')}
        className={css({
          cursor: 'pointer',
          p: 1,
          backgroundColor: 'transparent'
        })}
      >
        <CurrentFlagComponent width={22} height={22} />
      </button>
      {isActive ? (
        <Box
          position="absolute"
          minWidth={88}
          borderRadius={4}
          overflow="hidden"
          zIndex={9999999}
          top="100%"
          right={0}
          boxShadow="2px 8px 16px 2px rgba(0,0,0,.4)"
          textAlign="left"
        >
          <VStack gap={0} width="100%">
            {routing.locales.map((localeKey) => {
              return (
                <Link
                  href={pathname}
                  locale={localeKey}
                  key={localeKey}
                  replace
                  className={css({
                    p: 2,
                    bgColor: 'secondary',
                    width: '100%',
                    _hover: {
                      bgColor: 'secondary.light'
                    }
                  })}
                >
                  {localesList[localeKey]}
                </Link>
              )
            })}
          </VStack>
        </Box>
      ) : null}
    </Box>
  )
}
