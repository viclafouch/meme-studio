import React from 'react'
import { cx } from '@styled-system/css'
import { button, type ButtonVariants } from './button.styles'

export type BaseButtonProps = ButtonVariants & {
  startAdornment?: React.ReactNode | null
}

export type ButtonProps = BaseButtonProps & React.ComponentProps<'button'>

export const Button = ({
  children,
  startAdornment = null,
  color,
  rounded,
  fullWidth,
  size,
  className,
  ...restButtonProps
}: ButtonProps) => {
  const classes = button({ rounded, fullWidth, color, size })

  return (
    <button
      type="button"
      className={cx(classes.root, className)}
      {...restButtonProps}
    >
      {startAdornment ? (
        <span className={cx(classes['start-adornment'], 'start-adornment')}>
          {startAdornment}
        </span>
      ) : null}
      {children}
    </button>
  )
}
