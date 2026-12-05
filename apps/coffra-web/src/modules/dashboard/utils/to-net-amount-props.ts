import type { AmountProps } from '@lukasbriza/coffra-components'
import type { TotalsDashboardView } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatMoney } from '@/lib/format'

/**
 * Turns the net amount of the period into the props of `Amount`.
 *
 * @param view - the dashboard in one currency
 * @param locale - locale of the page
 * @returns the signed text and the tone of the amount, on the dark band
 */
export const toNetAmountProps = (
  { currency, verdict }: Pick<TotalsDashboardView, 'currency' | 'verdict'>,
  locale: Locale,
): AmountProps => ({
  children: formatMoney(locale, verdict.net, currency, { signed: true }),
  tone: verdict.netSign === 'zero' ? 'plain' : verdict.netSign,
  surface: 'band',
})
