import type { Metadata } from 'next'
import { getLocale, getTranslations } from 'next-intl/server'
import { HomePage } from '@modules/home-page'
import { buildPageAlternates } from '@shared/helpers/page-url'

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  const t = await getTranslations()

  return {
    title: { absolute: `Meme Studio | ${t('home.metadataTitle')}` },
    description: t('home.metadataDescription'),
    alternates: buildPageAlternates({ locale, pathname: '' })
  }
}

const Page = () => {
  return <HomePage />
}

export default Page
