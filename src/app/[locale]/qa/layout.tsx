import React from 'react'
import { Footer } from '@components/footer'
import { Header } from '@components/header'
import { LocaleSelector } from '@components/locale-selector'
import { css } from '@styled-system/css'

type LayoutProps = {
  children: React.ReactNode
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <>
      <Header actions={<LocaleSelector />} />
      <main className={css({ flex: 1, bg: 'secondary.dark' })}>{children}</main>
      <Footer />
    </>
  )
}

export default Layout
