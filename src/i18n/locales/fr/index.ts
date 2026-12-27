import type { en } from '@i18n/locales/en'
import { about } from './about'
import { banner } from './banner'
import { common } from './common'
import { create } from './create'
import { createSlug } from './create-[slug]'
import { footer } from './footer'
import { gallery } from './gallery'
import { home } from './home'
import { llms } from './llms'
import { qAq } from './qaq'
import { tools } from './tools'

export const fr = {
  common,
  banner,
  footer,
  tools,
  gallery,
  about,
  qAq,
  home,
  create,
  createSlug,
  llms
} satisfies typeof en
