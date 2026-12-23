import React from 'react'
import { useLocale } from 'next-intl'
// oxlint-disable-next-line import/extensions -- an MDX import resolves only with its extension
import QaAEnMDX from '@i18n/locales/en/md/qaa.mdx'
// oxlint-disable-next-line import/extensions -- an MDX import resolves only with its extension
import QaAFrMDX from '@i18n/locales/fr/md/qaa.mdx'
import { Container } from '@styled-system/jsx'
import {
  type Locales,
  locales
} from '@viclafouch/meme-studio-utilities/constants'

const qAaMDXByLocales = {
  [locales.fr]: QaAFrMDX,
  [locales.en]: QaAEnMDX
} as const satisfies Record<Locales, React.ElementType>

export const QaAModal = () => {
  const locale = useLocale()
  const MdxComponent = qAaMDXByLocales[locale]

  return (
    <Container>
      <MdxComponent />
    </Container>
  )
}
