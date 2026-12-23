'use client'

import React from 'react'
import { Modal } from '@components/modal/modal'
import { useIsomorphicLayoutEffect } from '@viclafouch/meme-studio-utilities/hooks'
import { useModal } from './modal.store'

export type ModalProviderProps = {
  children: React.ReactNode
}

export const ModalProvider = ({ children }: ModalProviderProps) => {
  const [isDocumentAvailable, setIsDocumentAvailable] = React.useState(false)
  const {
    component: Component,
    componentProps,
    isOpen,
    closeModal
  } = useModal()

  React.useEffect(() => {
    if (isOpen) {
      const handleEscape = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          closeModal()
        }
      }

      window.addEventListener('keydown', handleEscape, false)

      return () => {
        window.removeEventListener('keydown', handleEscape, false)
      }
    }

    return () => {}
  }, [closeModal, isOpen])

  useIsomorphicLayoutEffect(() => {
    setIsDocumentAvailable(true)
  }, [])

  if (!isDocumentAvailable) {
    return null
  }

  return (
    <>
      <React.Suspense fallback={null}>
        <Modal isOpen={isOpen} onClose={closeModal}>
          {Component && componentProps ? (
            // @ts-expect-error -- dynamic component props cannot be statically verified
            <Component {...componentProps} />
          ) : (
            <div />
          )}
        </Modal>
      </React.Suspense>
      {children}
    </>
  )
}
