'use client'

import { styled } from '@lukasbriza/coffra-styles'

/** The drawing of one icon: stroked in the text colour of its context, never filled. */
export const IconRoot = styled('svg')(({ theme }) => ({
  width: theme.size.icon,
  height: theme.size.icon,
  flex: 'none',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: theme.borderWidth.line,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}))
