import { toast } from 'react-toastify'
import { useTranslations } from 'next-intl'

export const useNotifications = () => {
  const t = useTranslations()

  type TextKey = Parameters<typeof t>[0]

  const notifyError = () => {
    toast(t('common.errors.unknown'), {
      type: 'error'
    })
  }

  const notifySuccess = (text: TextKey) => {
    toast(t(text), {
      type: 'success'
    })
  }

  return {
    notifyError,
    notifySuccess
  }
}
