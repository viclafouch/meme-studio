import {
  createMarkdownHandler,
  generateLocaleParams
} from '@shared/helpers/markdown-route'

export const dynamic = 'force-static'

export const generateStaticParams = generateLocaleParams

export const GET = createMarkdownHandler('gallery.md')
