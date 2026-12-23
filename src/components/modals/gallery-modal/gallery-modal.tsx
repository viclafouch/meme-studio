import React from 'react'
import { Gallery } from '@studio/components/aside/tabs/gallery'
import type { Meme } from '@viclafouch/meme-studio-utilities/schemas'

export type GalleryModalProps = {
  memesPromise: Promise<Meme[]>
}

export const GalleryModal = ({ memesPromise }: GalleryModalProps) => {
  return <Gallery memesPromise={memesPromise} />
}
