import { create } from 'zustand'
import type { ExportModalProps } from '@components/modals/export-modal'
import type { GalleryModalProps } from '@components/modals/gallery-modal'
import { MODALS } from './modals.constants'

type Modals = typeof MODALS
type ModalKey = keyof Modals

type ModalPropsByKey = {
  export: ExportModalProps
  gallery: GalleryModalProps
  qaa: Record<string, never>
}

type ModalState = {
  component: Modals[ModalKey]['component'] | null
  componentName: ModalKey | null
  isOpen: boolean
  componentProps: ModalPropsByKey[ModalKey] | null
}

type ModalActions = {
  closeModal: () => void
  showModal: <TKey extends ModalKey>(
    componentName: TKey,
    componentProps: ModalPropsByKey[TKey]
  ) => void
}

const initialState: ModalState = {
  component: null,
  componentProps: null,
  isOpen: false,
  componentName: null
}

export const useModal = create<ModalState & ModalActions>((set) => {
  return {
    ...initialState,
    closeModal: () => {
      set({
        isOpen: false
      })
    },
    showModal: (componentName, componentProps) => {
      const modal = MODALS[componentName]

      if (!modal) {
        throw new Error(
          `The modal '${componentName}' has no existing component`
        )
      }

      set({
        component: modal.component,
        componentName,
        componentProps,
        isOpen: true
      })
    }
  }
})

export function useShowModal() {
  return useModal((state) => {
    return state.showModal
  })
}

export function useCloseModal() {
  return useModal((state) => {
    return state.closeModal
  })
}
