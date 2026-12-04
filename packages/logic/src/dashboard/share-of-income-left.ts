import { parseAmount, shareOf } from '../money'

import type { CurrencyTotals } from './types'

/**
 * Works out what share of the income was not spent.
 *
 * @param totals - the totals of one currency
 * @returns the share in tenths of a percent, negative when more was spent than earned; `null` when there is no income
 */
export const shareOfIncomeLeft = (totals: Pick<CurrencyTotals, 'income' | 'net'>): number | null => {
  const income = parseAmount(totals.income)
  return income === 0n ? null : shareOf(parseAmount(totals.net), income)
}
