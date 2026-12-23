import React from 'react'
import { type VariantsProps, Wrapper } from './tooltip.styled'

export type TooltipProps = {
  children: React.ReactNode
  text: string
  disabled?: boolean
} & VariantsProps

export const Tooltip = ({
  children,
  text,
  position = 'top',
  disabled = false
}: TooltipProps) => {
  return (
    <Wrapper position={position} aria-disabled={disabled} data-tooltip={text}>
      {children}
    </Wrapper>
  )
}
