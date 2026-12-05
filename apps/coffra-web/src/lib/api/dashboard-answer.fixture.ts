import type { CurrencyTotals, Dashboard } from '@lukasbriza/coffra-logic'

const totals = (currency: string, income: string, expense: string, net: string): CurrencyTotals => ({
  currency,
  income,
  expense,
  net,
  categories: [],
  trend: [],
})

/** An answer of `GET /api/dashboard` with two currencies. */
export const dashboardAnswer: Dashboard = {
  period: '6m',
  from: '2026-06-01',
  to: '2026-11-30',
  currencies: [
    totals('CZK', '312000.0000', '153158.0000', '158842.0000'),
    totals('EUR', '0.0000', '120.0000', '-120.0000'),
  ],
}
