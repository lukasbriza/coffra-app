import type { AmountProps } from '@lukasbriza/coffra-components'
import type { TotalsDashboardView } from '@lukasbriza/coffra-logic'

/**
 * Turns the net amount of the period into the props of `Amount`. The amount is printed as the API sends it: it has no
 * number format of the locale yet.
 *
 * @param view - the dashboard in one currency
 * @returns the text and the tone of the amount
 */
export const toNetAmountProps = ({
  currency,
  verdict,
}: Pick<TotalsDashboardView, 'currency' | 'verdict'>): AmountProps => ({
  children: `${verdict.net} ${currency}`,
  tone: verdict.netSign === 'zero' ? 'plain' : verdict.netSign,
})
