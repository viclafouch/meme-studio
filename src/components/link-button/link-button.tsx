import React from 'react'
import { button, type ButtonVariants } from '@components/button/button.styles'
import { Link, type LinkProps } from '@i18n/navigation'
import { cx } from '@styled-system/css'

type DownloadProps = {
  download: string
  href: string
}

type NavigationProps = {
  href: LinkProps['href']
  download?: undefined
}

export type LinkButtonProps = ButtonVariants &
  Omit<LinkProps, 'download' | 'href'> &
  (DownloadProps | NavigationProps) & {
    children: React.ReactNode | null
    startAdornment?: React.ReactNode | null
  }

export const LinkButton = ({
  rounded,
  fullWidth,
  children,
  size,
  startAdornment = null,
  color,
  download,
  href,
  ref,
  ...restLinkProps
}: LinkButtonProps) => {
  const classes = button({ rounded, fullWidth, color, size })

  const child = (
    <>
      {startAdornment ? (
        <span className={cx(classes['start-adornment'], 'start-adornment')}>
          {startAdornment}
        </span>
      ) : null}
      {children}
    </>
  )

  if (download) {
    return (
      <a className={classes.root} ref={ref} download={download} href={href}>
        {child}
      </a>
    )
  }

  return (
    <Link className={classes.root} ref={ref} href={href} {...restLinkProps}>
      {child}
    </Link>
  )
}
