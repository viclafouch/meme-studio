import type React from 'react'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    template: 'Meme Studio | %s',
    default: ''
  }
}

type RootLayoutProps = {
  children: React.ReactNode
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return children
}

export default RootLayout
