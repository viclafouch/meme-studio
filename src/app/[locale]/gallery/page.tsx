import React from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { MemesList } from '@components/memes-list'
import { getMemes } from '@shared/api/memes'
import { buildPageAlternates } from '@shared/helpers/page-url'
import { css } from '@styled-system/css'
import { Box, Container, styled } from '@styled-system/jsx'
import { particulesBg } from '@styled-system/patterns'

export async function generateMetadata() {
  const locale = await getLocale()
  const t = await getTranslations()

  return {
    title: t('gallery.metadataTitle'),
    description: t('gallery.metadataDescription'),
    alternates: buildPageAlternates({ locale, pathname: '/gallery' })
  }
}

const Page = async () => {
  const locale = await getLocale()
  const t = await getTranslations()
  const memes = await getMemes({ locale })

  return (
    <Box py={8} bgColor="secondary" className={particulesBg()}>
      <Container maxW={{ lg: '9/12' }}>
        <Box mb={10} textAlign="center">
          <styled.h1 fontSize="xx-large" mb={3} textAlign="center">
            {t('gallery.metadataTitle')}
          </styled.h1>
          <styled.p>{t('gallery.intro')}</styled.p>
        </Box>
        <MemesList
          className={css({
            display: 'grid',
            gridTemplateColumns: {
              lg: 'repeat(4, 1fr)',
              md: 'repeat(3, 1fr)',
              sm: 'repeat(2, 1fr)'
            },
            gap: 5,
            '& li': {
              height: '20vh',
              border: '1px solid rgba(214,214,214,0.28)',
              overflow: 'hidden',
              borderRadius: '3px'
            },
            '& img': {
              height: '100%!important'
            }
          })}
          memes={memes}
        />
      </Container>
    </Box>
  )
}

export default Page
