'use client'

import { Icon } from '../icon'

import { PrimaryActionRoot } from './primary-action.styles'
import type { PrimaryActionProps } from './primary-action.types'

/**
 * The one action a screen exists to start, always labelled with its verb.
 *
 * It has no target yet: there is no screen to add a transaction on. It is rendered as a disabled link without `href`,
 * so it is announced as one, navigates nowhere and is not a stop of the Tab key.
 */
export const PrimaryAction = ({ children, className }: PrimaryActionProps) => (
  <PrimaryActionRoot aria-disabled="true" className={className} role="link">
    <Icon name="plus" />
    {children}
  </PrimaryActionRoot>
)
