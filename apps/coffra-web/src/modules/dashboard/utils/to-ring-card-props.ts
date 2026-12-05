import type { RingCardProps } from '@lukasbriza/coffra-components'
import type { Side, TotalsDashboardView } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatMoney } from '@/lib/format'

import type { DashboardTranslate } from '../types'

import { toRingChart } from './to-ring-chart'

/**
 * Turns one side of the dashboard into the props of `RingCard`.
 *
 * @param view - the dashboard in one currency
 * @param side - the side the card shows
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the title with the period, the currency, the total and the ring; the ring is `null` for a side without an
 *   amount
 */
export const toRingCardProps = (
  { currency, period, verdict, rings }: TotalsDashboardView,
  side: Side,
  locale: Locale,
  t: DashboardTranslate,
): Omit<RingCardProps, 'className'> => {
  const { slices, centre } = rings[side]

  return {
    title: t(`ring.title.${side}`, { period: t(`forPeriod.${period}`) }),
    caption: t('ring.caption', { currency }),
    total: formatMoney(locale, verdict[side], currency),
    emptyText: t(`ring.empty.${side}`),
    chart: centre === null ? null : toRingChart({ side, slices, centre }, currency, locale, t),
  }
}
