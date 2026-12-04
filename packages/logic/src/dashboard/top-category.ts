import { formatAmount, parseAmount, shareOf } from '../money'

import { rankCategories } from './rank-categories'
import type { CategorySlice, CurrencyTotals, Side } from './types'

/**
 * Finds the largest category of one side, the transactions without a category included.
 *
 * @param totals - the totals of one currency
 * @param side - the side to look at
 * @returns the category with its share of the side; `null` when the side has no amount
 */
export const topCategory = (totals: CurrencyTotals, side: Side): CategorySlice | null => {
  const top = rankCategories(totals, side).at(0)

  if (!top) {
    return null
  }

  return {
    ...top.category,
    amount: formatAmount(top.amount),
    share: shareOf(top.amount, parseAmount(totals[side])),
  }
}
