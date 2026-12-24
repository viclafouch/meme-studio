import React from 'react'
import type { Metadata } from 'next'
import { notFound, RedirectType } from 'next/navigation'
import { hasLocale } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { PagePropsWithLocaleParams } from '@i18n/config'
import { redirect, routing } from '@i18n/navigation'
import { StudioPage } from '@modules/studio'
import { getMeme, getMemes } from '@shared/api/memes'
import { getMemeMetadata } from '@shared/helpers/meme-metadata'
import type { Locales } from '@viclafouch/meme-studio-utilities/constants'
import {
  getMemeIdFromSlug,
  getMemeSlug
} from '@viclafouch/meme-studio-utilities/utils'

type PageProps = PagePropsWithLocaleParams<{
  params: Promise<{ slug: string }>
}>

export async function generateMetadata({
  params
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const meme = await getMeme(getMemeIdFromSlug(slug), { locale })

  if (!meme) {
    notFound()
  }

  const t = await getTranslations({ locale })
  const metadataByLocales = getMemeMetadata(meme)
  const metadata = metadataByLocales[locale]

  if (!metadata) {
    throw new Error(`The meme ${meme.id} has no ${locale} translation`)
  }

  return {
    title: metadata.name,
    description: t('createSlug.metadataDescription', { name: metadata.name }),
    keywords: metadata.keywords,
    alternates: {
      canonical: metadata.url,
      languages: Object.values(metadataByLocales).reduce<
        Record<Locales, string>
      >(
        (accumulator, currentValue) => {
          accumulator[currentValue.locale] = currentValue.url

          return accumulator
        },
        {
          fr: '',
          en: ''
        }
      )
    }
  }
}

type StaticParamsProps = {
  params: { locale: string }
}

export async function generateStaticParams({
  params: { locale }
}: StaticParamsProps) {
  if (!hasLocale(routing.locales, locale)) {
    return []
  }

  const memes = await getMemes({ locale })

  return memes.map((meme) => {
    return {
      slug: getMemeSlug(meme)
    }
  })
}

const Page = async ({ params }: PageProps) => {
  const { locale, slug } = await params
  setRequestLocale(locale)

  const id = getMemeIdFromSlug(slug)

  const meme = await getMeme(id, { locale })

  if (!meme) {
    notFound()
  }

  const correctSlug = getMemeSlug(meme)

  if (correctSlug !== slug) {
    redirect(
      {
        locale,
        href: `/create/${correctSlug}`
      },
      RedirectType.replace
    )
  }

  return <StudioPage meme={meme} textboxes={meme.textboxes} />
}

export default Page
