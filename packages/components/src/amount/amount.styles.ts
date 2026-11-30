'use client'

import { amountText, shouldForwardProp, styled } from '@lukasbriza/coffra-styles'

import type { AmountSurface, AmountTone } from './amount.types'

/**
 * Style props of {@link AmountRoot}.
 *
 * @property tone - the colour of the amount
 * @property surface - the surface the amount sits on
 */
type AmountRootProps = {
  tone: AmountTone
  surface: AmountSurface
}

/**
 * The text of one amount: on one line, in tabular numerals, coloured only when it carries a sign. Size and the colour
 * of a plain amount come from the parent role.
 */
export const AmountRoot = styled('span', {
  shouldForwardProp: shouldForwardProp({ forbiddenProps: ['tone', 'surface'] }),
})<AmountRootProps>(({ theme, tone, surface }) => ({
  ...amountText(),
  ...(tone !== 'plain' && {
    color: surface === 'band' ? theme.palette.band.amount[tone] : theme.palette.amount[tone],
  }),
}))
