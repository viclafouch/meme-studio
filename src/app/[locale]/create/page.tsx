import React from 'react'
import { getLocale, getTranslations } from 'next-intl/server'
import { StudioPage } from '@modules/studio'
import { buildPageAlternates } from '@shared/helpers/page-url'

export async function generateMetadata() {
  const locale = await getLocale()
  const t = await getTranslations()

  return {
    title: t('create.metadataTitle'),
    description: t('create.metadataDescription'),
    alternates: buildPageAlternates({ locale, pathname: '/create' })
  }
}

const Page = () => {
  return <StudioPage />
}

export default Page
