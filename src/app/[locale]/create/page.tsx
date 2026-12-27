import React from 'react'
import { getTranslations } from 'next-intl/server'
import { StudioPage } from '@modules/studio'

export async function generateMetadata() {
  const t = await getTranslations()

  return {
    title: t('create.metadataTitle'),
    description: t('create.metadataDescription')
  }
}

const Page = () => {
  return <StudioPage />
}

export default Page
