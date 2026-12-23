import type { MDXComponents } from 'mdx/types'
import { css } from '@styled-system/css'

// oxlint-disable-next-line viclafouch/no-hookless-use-function -- @next/mdx loads the components through this exact name
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children, ...props }) => {
      return (
        <h1 className={css({ fontSize: 'xx-large' })} {...props}>
          {children}
        </h1>
      )
    },
    h2: ({ children, ...props }) => {
      return (
        <h2 className={css({ fontSize: 'x-large' })} {...props}>
          {children}
        </h2>
      )
    },
    a: ({ children, ...props }) => {
      return (
        <a className={css({ color: 'primary' })} {...props}>
          {children}
        </a>
      )
    },
    ...components
  }
}
