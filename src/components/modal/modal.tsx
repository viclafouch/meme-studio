import React from 'react'
import ReactDOM from 'react-dom'
import { ModalContent, ModalOverlay, ModalRoot } from './modal.styles'

export type ModalProps = {
  children: React.ReactNode
  isOpen: boolean
  onClose: () => void
}

export const Modal = ({ children, isOpen, onClose }: ModalProps) => {
  return isOpen
    ? ReactDOM.createPortal(
        <ModalRoot>
          <ModalOverlay onClick={onClose} tabIndex={-1} role="presentation" />
          <ModalContent>{children}</ModalContent>
        </ModalRoot>,
        document.body
      )
    : null
}
