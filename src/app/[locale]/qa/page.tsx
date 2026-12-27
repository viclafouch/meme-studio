import React from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import QaAEnMDX from '@i18n/locales/en/md/qaa.mdx'
import QaAFrMDX from '@i18n/locales/fr/md/qaa.mdx'
import { buildPageAlternates } from '@shared/helpers/page-url'
import { Box, Container } from '@styled-system/jsx'
import {
  type Locales,
  locales
} from '@viclafouch/meme-studio-utilities/constants'

const qAaMDXByLocales = {
  [locales.fr]: QaAFrMDX,
  [locales.en]: QaAEnMDX
} as const satisfies Record<Locales, React.ElementType>

export async function generateMetadata() {
  const locale = await getLocale()
  const t = await getTranslations()

  return {
    title: t('qAq.metadataTitle'),
    description: t('qAq.metadataDescription'),
    alternates: buildPageAlternates({ locale, pathname: '/qa' })
  }
}

const Page = async () => {
  const locale = await getLocale()
  const MdxComponent = qAaMDXByLocales[locale]

  return (
    <Container maxW="8/12">
      <Box mt={6}>
        <MdxComponent />
      </Box>
    </Container>
  )
}

export default Page
