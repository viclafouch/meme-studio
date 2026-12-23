'use client'

import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { useTranslations } from 'next-intl'
import {
  faCircleExclamation,
  faHeading,
  faImage
} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { TabButton } from '@studio/components/aside/aside.styles'
import { EmptyCustom } from '@studio/components/aside/tabs/customisation/empty-custom'
import { GallerySuspend } from '@studio/components/aside/tabs/gallery'
import { css } from '@styled-system/css'
import { styled, VStack } from '@styled-system/jsx'
import { useMeme, useTab } from '@viclafouch/meme-studio-utilities/hooks'
import type { Meme } from '@viclafouch/meme-studio-utilities/schemas'
import { Customisation } from './tabs/customisation'
import { Gallery } from './tabs/gallery/gallery'

export type AsideProps = {
  memesPromise: Promise<Meme[]>
}

export const Aside = ({ memesPromise }: AsideProps) => {
  const t = useTranslations()
  const { currentTab, setCurrentTab } = useTab()
  const meme = useMeme()

  const handleShowGallery = () => {
    setCurrentTab('gallery')
  }

  const handleShowCustomization = () => {
    setCurrentTab('customization')
  }

  return (
    <styled.aside
      display="flex"
      width="full"
      flexDir="column"
      bgColor="secondary"
      zIndex={2}
      height="calc(100vh - 5rem)"
    >
      <styled.header display="flex" width="full">
        <TabButton
          id="gallery"
          aria-label={t('tools.goToGallery')}
          onClick={handleShowGallery}
          aria-current={currentTab === 'gallery'}
        >
          <FontAwesomeIcon icon={faImage} />
        </TabButton>
        <TabButton
          id="customization"
          aria-label={t('tools.goToCustomization')}
          onClick={handleShowCustomization}
          aria-current={currentTab === 'customization'}
        >
          <FontAwesomeIcon icon={faHeading} />
        </TabButton>
      </styled.header>
      {currentTab === 'gallery' ? (
        <ErrorBoundary
          fallback={
            <VStack textAlign="center" pt={5}>
              <FontAwesomeIcon
                className={css({ fontSize: 30 })}
                icon={faCircleExclamation}
              />
              Something went wrong
            </VStack>
          }
        >
          <React.Suspense fallback={<GallerySuspend />}>
            <Gallery memesPromise={memesPromise} />
          </React.Suspense>
        </ErrorBoundary>
      ) : (
        <>{meme ? <Customisation meme={meme} /> : <EmptyCustom />}</>
      )}
    </styled.aside>
  )
}
