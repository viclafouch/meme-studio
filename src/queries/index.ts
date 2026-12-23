import { IS_PROD } from '@shared/constants/env'
import { QueryClient } from '@tanstack/react-query'

const STALE_TIME_MS = 5000

export function getQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME_MS,
        refetchOnWindowFocus: IS_PROD,
        retry: false
      }
    }
  })
}
