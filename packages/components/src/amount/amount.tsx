'use client'

import { AmountRoot } from './amount.styles'
import type { AmountProps } from './amount.types'

/**
 * One money figure with its currency, the smallest unit the other components are built from. The app formats the
 * text (locale, sign, currency); the component only sets it on one line and colours a signed net amount.
 */
export const Amount = ({ children, tone = 'plain', surface = 'light', className }: AmountProps) => (
  <AmountRoot className={className} surface={surface} tone={tone}>
    {children}
  </AmountRoot>
)
