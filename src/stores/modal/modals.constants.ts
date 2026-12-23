import React from 'react'

export const MODALS = {
  export: {
    component: React.lazy(async () => {
      const { ExportModal } = await import('@components/modals/export-modal')

      return { default: ExportModal }
    })
  },
  qaa: {
    component: React.lazy(async () => {
      const { QaAModal } = await import('@components/modals/qaa-modal')

      return { default: QaAModal }
    })
  },
  gallery: {
    component: React.lazy(async () => {
      const { GalleryModal } = await import('@components/modals/gallery-modal')

      return { default: GalleryModal }
    })
  }
} as const
