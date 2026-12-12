import type { AmountTone } from '@lukasbriza/coffra-components'
import type { DashboardVerdict } from '@lukasbriza/coffra-logic'

/**
 * Picks the colour of a signed net amount.
 *
 * @param sign - sign of the net, from the view-model
 * @returns the tone; zero takes no colour of its own
 */
export const toAmountTone = (sign: DashboardVerdict['netSign']): AmountTone => (sign === 'zero' ? 'plain' : sign)
