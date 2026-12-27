import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { HomePage } from '@modules/home-page'

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations()

  return {
    title: { absolute: `Meme Studio | ${t('home.metadataTitle')}` },
    description: t('home.metadataDescription')
  }
}

const Page = () => {
  return <HomePage />
}

export default Page
