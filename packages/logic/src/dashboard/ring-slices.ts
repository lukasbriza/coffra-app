import { addAmounts, formatAmount, parseAmount, shareOf } from '../money'

import { RING_SLICE_LIMIT } from './constants'
import { rankCategories } from './rank-categories'
import type { CurrencyTotals, RingSlice, Side } from './types'

/**
 * Splits one side of the money into the slices of its ring: the largest categories, then one slice for the rest.
 *
 * Every share is rounded on its own, so the shares need not add up to exactly 100 %. Draw the slices from `amount`.
 *
 * @param totals - the totals of one currency
 * @param side - the side the ring shows
 * @returns the slices, the largest category first and `other` last; empty when the side has no amount
 */
export const ringSlices = (totals: CurrencyTotals, side: Side): RingSlice[] => {
  const total = parseAmount(totals[side])
  const ranked = rankCategories(totals, side)
  const slices = ranked
    .slice(0, RING_SLICE_LIMIT)
    .map(({ category, amount }) => ({ ...category, amount: formatAmount(amount), share: shareOf(amount, total) }))

  const rest = ranked.slice(RING_SLICE_LIMIT)
  if (rest.length === 0) {
    return slices
  }

  const restAmount = addAmounts(rest.map(({ amount }) => amount))
  return [
    ...slices,
    { kind: 'other', count: rest.length, amount: formatAmount(restAmount), share: shareOf(restAmount, total) },
  ]
}
