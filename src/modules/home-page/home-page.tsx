import Image from 'next/image'
import { getLocale, getTranslations } from 'next-intl/server'
import { Footer } from '@components/footer'
import { LinkButton } from '@components/link-button'
import { LocaleSelector } from '@components/locale-selector'
import { MemesList } from '@components/memes-list'
import { getMemes } from '@shared/api/memes'
import { WEBSITE_JSON_LD } from '@shared/helpers/website-json-ld'
import { css } from '@styled-system/css'
import { Box, Center, Container, VStack } from '@styled-system/jsx'
import { particulesBg } from '@styled-system/patterns'

const FEATURED_MEMES_COUNT = 3

export const HomePage = async () => {
  const locale = await getLocale()
  const memes = await getMemes({ locale })
  const memesSliced = memes.slice(0, FEATURED_MEMES_COUNT)
  const t = await getTranslations()

  return (
    <VStack h="100vh" bgColor="secondary" className={particulesBg()}>
      <script type="application/ld+json">{WEBSITE_JSON_LD}</script>
      <Box position="absolute" right={30} top={30}>
        <LocaleSelector />
      </Box>
      <Center flexDir="column" marginTop="14" flex={1} textAlign="center">
        <Image
          alt="Meme Studio logo"
          width={350}
          height={67}
          preload
          src="/images/logo-meme-studio-dark.png"
        />
        <Container maxW="2xl">
          <p className={css({ mt: '3', fontSize: 'xl', mb: '5' })}>
            {t('common.intro')}
          </p>
          <LinkButton color="primaryDark" size="large" rounded href="/create">
            {t('common.getStarted')}
          </LinkButton>
          <Box mt="7">
            <MemesList
              className={css({
                display: 'grid',
                gridTemplateColumns: {
                  md: 'repeat(3, 1fr)',
                  sm: 'repeat(1, 1fr)'
                },
                gap: 5,
                '& > li': {
                  height: {
                    md: '20vh',
                    sm: '300px'
                  },
                  border: '2px solid white',
                  overflow: 'hidden'
                },
                '& > li > a > img': {
                  objectFit: 'cover',
                  height: '100%!important'
                }
              })}
              memes={memesSliced}
            />
          </Box>
        </Container>
      </Center>
      <Footer />
    </VStack>
  )
}
