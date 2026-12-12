import type { VerdictProps } from '@lukasbriza/coffra-components'
import type { TotalsDashboardView } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatDateRange, formatMoneyParts } from '@/lib/format'

import type { DashboardTranslate } from '../types'

import { toAmountTone } from './to-amount-tone'

/**
 * Turns the answer of the dashboard into the props of `Verdict`.
 *
 * @param view - the dashboard in one currency
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the answer in words, the signed net with its currency apart and the window it covers
 */
export const toVerdictProps = (
  { currency, period, from, to, verdict }: TotalsDashboardView,
  locale: Locale,
  t: DashboardTranslate,
): Pick<VerdictProps, 'text' | 'amount' | 'caption'> => ({
  text: t(`verdict.${verdict.netSign}`),
  amount: {
    ...formatMoneyParts(locale, verdict.net, currency, { signed: true }),
    tone: toAmountTone(verdict.netSign),
  },
  caption: t('verdict.net', { period: t(`forPeriod.${period}`), range: formatDateRange(locale, from, to) }),
})
