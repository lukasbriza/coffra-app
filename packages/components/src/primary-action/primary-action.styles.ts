'use client'

import { compactDown, narrowDown, styled } from '@lukasbriza/coffra-styles'

/** The pill of the action. It is a tap target of at least `size.touch` on the compact layout. */
export const PrimaryActionRoot = styled('a')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(2),
  minHeight: theme.size.control,
  padding: theme.spacing(0, 5, 0, 4),
  borderRadius: theme.shape.full,
  background: theme.palette.accent.primary,
  color: theme.palette.text.onAccent,
  ...theme.typography.label,
  fontWeight: theme.typography.fontWeightBold,
  whiteSpace: 'nowrap',
  textDecoration: 'none',
  [compactDown(theme)]: { minHeight: theme.size.touch },
  [narrowDown(theme)]: { padding: theme.spacing(0, 4, 0, 3) },
}))
