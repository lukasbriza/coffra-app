import { type RingCardChart, RING_SIZE, SERIES_COLORS } from '@lukasbriza/coffra-components'
import { type CategorySlice, ringGeometry, type RingSlice, type Side } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatMoney, formatPercent } from '@/lib/format'

import type { DashboardTranslate } from '../types'

import { toCategoryName } from './to-category-name'

/**
 * Turns the ring of one side into the drawn chart of `RingCard`.
 *
 * The slices come in the order of their rank, so the place of a slice gives its colour. The text alternative names the
 * slice of the rest without its count.
 *
 * @param ring - the side, its slices and its largest category
 * @param currency - currency of the amounts
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the chart: the text alternative, the centre and a path with its legend row for every slice
 */
export const toRingChart = (
  { side, slices, centre }: { side: Side; slices: RingSlice[]; centre: CategorySlice },
  currency: string,
  locale: Locale,
  t: DashboardTranslate,
): RingCardChart => {
  const arcs = ringGeometry(slices, RING_SIZE)
  const listed = slices.map((slice) => {
    const name = slice.kind === 'other' ? t('category.other') : toCategoryName(slice, t)
    return `${name} ${formatPercent(locale, slice.share, { trimZero: true })}`
  })

  return {
    label: t(`ring.label.${side}`, { slices: listed.join(', ') }),
    centre: { name: toCategoryName(centre, t), share: formatPercent(locale, centre.share, { trimZero: true }) },
    slices: slices.map((slice, index) => ({
      id: slice.kind === 'category' ? slice.categoryId : slice.kind,
      color: slice.kind === 'other' ? 'other' : SERIES_COLORS[index],
      d: arcs[index].d,
      name: toCategoryName(slice, t),
      amount: formatMoney(locale, slice.amount, currency),
      share: formatPercent(locale, slice.share),
    })),
  }
}
