'use client'

import React from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryStreamedHydration } from '@tanstack/react-query-next-experimental'
import { getQueryClient } from './index'

type QueryProviderProps = {
  children: React.ReactNode
}

export const QueryProvider = ({ children }: QueryProviderProps) => {
  // oxlint-disable-next-line react/hook-use-state -- the state holds one client for the life of the provider, nothing sets it
  const [queryClient] = React.useState(() => {
    return getQueryClient()
  })

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryStreamedHydration>{children}</ReactQueryStreamedHydration>
    </QueryClientProvider>
  )
}
