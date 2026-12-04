import { formatAmount, parseAmount, shareOf } from '../money'

import { RING_SLICE_LIMIT } from './constants'
import { rankCategories } from './rank-categories'
import type { CategoryShare, CurrencyTotals, Side } from './types'

/**
 * Lists every category of one side with its shares, the largest first and the transactions without a category last.
 *
 * `slice` still follows the ring, where the transactions without a category rank by their amount.
 *
 * @param totals - the totals of one currency
 * @param side - the side to list; a category with nothing on it is left out
 */
export const categoryShares = (totals: CurrencyTotals, side: Side): CategoryShare[] => {
  const total = parseAmount(totals[side])
  const income = parseAmount(totals.income)
  const shares = rankCategories(totals, side).map(({ category, amount }, index) => ({
    ...category,
    amount: formatAmount(amount),
    slice: index < RING_SLICE_LIMIT ? index + 1 : null,
    shareOfSide: shareOf(amount, total),
    shareOfIncome: income === 0n ? null : shareOf(amount, income),
  }))

  return [...shares.filter(({ kind }) => kind === 'category'), ...shares.filter(({ kind }) => kind === 'uncategorized')]
}
