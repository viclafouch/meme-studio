import type React from 'react'
import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing'

export const { Link, redirect, usePathname } = createNavigation(routing)

export type LinkProps = React.ComponentProps<typeof Link>
