import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { getTranslations } from 'next-intl/server'
import { getMemes } from '@shared/api/memes'
import { baseURL } from '@shared/constants/env'
import {
  LLMS_PATHNAME,
  MARKDOWN_FILE_BY_PATHNAME,
  type MarkdownFile,
  type MarkdownPathname
} from '@shared/constants/pages'
import type { Locales } from '@viclafouch/meme-studio-utilities/constants'
import { getMemeSlug } from '@viclafouch/meme-studio-utilities/utils'
import { buildPageUrl } from './page-url'

type MarkdownPage = {
  title: string
  description: string
  pathname: MarkdownPathname
  body: string
}

const LLMS_GUIDE =
  'Each link leads to the Markdown version of a page. Its `url` field gives the page to show a person. To help someone make a meme, find a template in the gallery and give them its link: the editor opens on it, in their browser, with no account. The person writes the text, then downloads the PNG or copies it.'

const MDX_LAYOUT_LINES = /^(?:<br \/>|\*\*\*)$/gmu
const BLANK_LINES = /\n{3,}/gu
const FIRST_HEADING = /^# .+\n/u
const LINK_TO_THE_SITE = /\]\(\/(?<pathname>[^)]*)\)/gu

const readMdx = async (locale: Locales, name: 'about' | 'qaa') => {
  const mdx = await readFile(
    path.join(process.cwd(), 'src/i18n/locales', locale, 'md', `${name}.mdx`),
    'utf8'
  )

  return mdx
    .replace(FIRST_HEADING, '')
    .replaceAll(MDX_LAYOUT_LINES, '')
    .replaceAll(LINK_TO_THE_SITE, `](${baseURL}/${locale}/$<pathname>)`)
    .replaceAll(BLANK_LINES, '\n\n')
    .trim()
}

const buildPageLinks = async (locale: Locales) => {
  const t = await getTranslations({ locale })
  const links = [
    [t('gallery.metadataTitle'), '/gallery', t('llms.gallery')],
    [t('qAq.metadataTitle'), '/qa', t('llms.qa')],
    [t('about.metadataTitle'), '/about', t('llms.about')]
  ] as const

  return links
    .map(([title, pathname, note]) => {
      const url = buildPageUrl({
        locale,
        pathname: `/${MARKDOWN_FILE_BY_PATHNAME[pathname]}`
      })

      return `- [${title}](${url}): ${note}`
    })
    .join('\n')
}

const buildTemplateList = async (locale: Locales) => {
  const memes = await getMemes({ locale })

  return memes
    .map((meme) => {
      const url = buildPageUrl({
        locale,
        pathname: `/create/${getMemeSlug(meme)}`
      })

      return `- [${meme.name}](${url}): ${meme.keywords.join(', ')}`
    })
    .join('\n')
}

const findPage = async (
  file: MarkdownFile,
  locale: Locales
): Promise<MarkdownPage> => {
  const t = await getTranslations({ locale })

  switch (file) {
    case 'gallery.md':
      return {
        title: t('gallery.metadataTitle'),
        description: t('gallery.intro'),
        pathname: '/gallery',
        body: `${t('llms.templates')}\n\n${await buildTemplateList(locale)}`
      }
    case 'about.md':
      return {
        title: t('about.metadataTitle'),
        description: t('about.metadataDescription'),
        pathname: '/about',
        body: await readMdx(locale, 'about')
      }
    case 'qa.md':
      return {
        title: t('qAq.metadataTitle'),
        description: t('qAq.metadataDescription'),
        pathname: '/qa',
        body: await readMdx(locale, 'qaa')
      }
    case 'index.md':
      return {
        title: t('home.metadataTitle'),
        description: t('home.metadataDescription'),
        pathname: '',
        body: await buildPageLinks(locale)
      }
  }
}

export const renderMarkdownPage = async (
  file: MarkdownFile,
  locale: Locales
) => {
  const { title, description, pathname, body } = await findPage(file, locale)
  const t = await getTranslations({ locale })
  const url = buildPageUrl({ locale, pathname })
  const markdown = [
    [
      '---',
      `title: ${JSON.stringify(title)}`,
      `description: ${JSON.stringify(description)}`,
      `url: ${url}`,
      '---'
    ].join('\n'),
    `> ${t('llms.index')}: ${baseURL}${LLMS_PATHNAME}`,
    `# ${title}`,
    description,
    body
  ].join('\n\n')

  return { markdown: `${markdown}\n`, url }
}

export const renderLlmsTxt = async () => {
  const t = await getTranslations({ locale: 'en' })

  return `${[
    '# Meme Studio',
    `> ${t('about.metadataDescription')}`,
    LLMS_GUIDE,
    '## English',
    await buildPageLinks('en'),
    '## Français',
    await buildPageLinks('fr')
  ].join('\n\n')}\n`
}
