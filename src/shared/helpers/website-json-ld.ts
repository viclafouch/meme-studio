import type { WebSite, WithContext } from 'schema-dts'
import { baseURL } from '@shared/constants/env'

const WEBSITE: WithContext<WebSite> = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${baseURL}/#website`,
  name: 'Meme Studio',
  url: `${baseURL}/`,
  inLanguage: ['en', 'fr'],
  sameAs: 'https://github.com/viclafouch/meme-studio'
}

export const WEBSITE_JSON_LD = JSON.stringify(WEBSITE)
