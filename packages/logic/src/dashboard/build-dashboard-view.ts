import { parseAmount, signOf } from '../money'

import { categoryShares } from './category-shares'
import { pickCurrency } from './pick-currency'
import { ringSlices } from './ring-slices'
import { shareOfIncomeLeft } from './share-of-income-left'
import { topCategory } from './top-category'
import type { Dashboard, DashboardView } from './types'

/**
 * Turns the answer of the API into what the dashboard shows in one currency.
 *
 * The result has no language and no number format and survives JSON, so a server can send it to a client.
 *
 * @param dashboard - the answer of the API
 * @param options - `currency` is the requested currency, as untrusted as in `pickCurrency`
 * @returns the view of the currency; the `empty` one when no currency has a transaction in the window
 */
export const buildDashboardView = (dashboard: Dashboard, options: { currency?: unknown } = {}): DashboardView => {
  const { period, from, to, currencies } = dashboard
  const totals = pickCurrency(currencies, options.currency)

  if (!totals) {
    return { kind: 'empty', period, from, to }
  }

  const { currency, income, expense, net, trend } = totals
  return {
    kind: 'totals',
    period,
    from,
    to,
    currency,
    currencies: currencies.map((entry) => entry.currency),
    verdict: { net, netSign: signOf(parseAmount(net)), income, expense, shareLeft: shareOfIncomeLeft(totals) },
    rings: {
      income: { slices: ringSlices(totals, 'income'), centre: topCategory(totals, 'income') },
      expense: { slices: ringSlices(totals, 'expense'), centre: topCategory(totals, 'expense') },
    },
    trend: trend.map((month) => ({ ...month, netSign: signOf(parseAmount(month.net)) })),
    lists: { income: categoryShares(totals, 'income'), expense: categoryShares(totals, 'expense') },
  }
}
