import type { CurrencyTotals } from '../../src'
import { addAmounts, formatAmount, parseAmount } from '../../src'

/**
 * Builds the totals of a currency with spending only.
 *
 * @param rows - name and expense of each category, in the order of the API; a `null` name is the row without a category
 */
export const spendingTotals = (rows: readonly (readonly [name: string | null, expense: string])[]): CurrencyTotals => {
  const expense = addAmounts(rows.map(([, amount]) => parseAmount(amount)))
  return {
    currency: 'CZK',
    income: '0.0000',
    expense: formatAmount(expense),
    net: formatAmount(-expense),
    categories: rows.map(([name, amount]) => ({
      categoryId: name,
      name,
      income: '0.0000',
      expense: amount,
      net: formatAmount(-parseAmount(amount)),
    })),
    trend: [],
  }
}
