import { formatAmount, parseAmount, shareOf } from '../money'

import { rankCategories } from './rank-categories'
import type { CategorySlice, CurrencyTotals } from './types'

/**
 * Finds the category that took the most money, the transactions without a category included.
 *
 * @param totals - the totals of one currency
 * @returns the category with its share of the expense; `null` when nothing was spent
 */
export const topSpendingCategory = (totals: CurrencyTotals): CategorySlice | null => {
  const top = rankCategories(totals, 'expense').at(0)

  if (!top) {
    return null
  }

  return {
    ...top.category,
    amount: formatAmount(top.amount),
    share: shareOf(top.amount, parseAmount(totals.expense)),
  }
}
