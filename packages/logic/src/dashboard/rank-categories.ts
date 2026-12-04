import { compareAmounts, parseAmount } from '../money'

import { toCategoryRef } from './to-category-ref'
import type { CurrencyTotals, RankedCategory, Side } from './types'

/**
 * Ranks the categories by their amount on one side, the largest first. The ring and the share list both start here, so
 * they cannot disagree on the order.
 *
 * Categories with nothing on that side are left out. The transactions without a category rank like any other row, and
 * equal amounts keep the order of the API.
 *
 * @param totals - the totals of one currency
 * @param side - the side to rank by
 */
export const rankCategories = (totals: CurrencyTotals, side: Side): RankedCategory[] =>
  totals.categories
    .map((row) => ({ category: toCategoryRef(row), amount: parseAmount(row[side]) }))
    .filter(({ amount }) => amount !== 0n)
    // eslint-disable-next-line unicorn/no-array-sort -- sorts a fresh array; toSorted is not in ES2022
    .sort((a, b) => compareAmounts(b.amount, a.amount))
