import type { CurrencyTotals, Dashboard } from '@lukasbriza/coffra-logic'

const totals = (
  currency: string,
  income: string,
  expense: string,
  net: string,
  categories: CurrencyTotals['categories'],
): CurrencyTotals => ({ currency, income, expense, net, categories, trend: [] })

const earned = (categoryId: string, name: string, amount: string) => ({
  categoryId,
  name,
  income: amount,
  expense: '0.0000',
  net: amount,
})

const spent = (categoryId: string | null, name: string | null, amount: string) => ({
  categoryId,
  name,
  income: '0.0000',
  expense: amount,
  net: `-${amount}`,
})

/** The categories of the design brief, in the order the API sends them: the row without a category last. */
const BRIEF_CATEGORIES = [
  earned('salary', 'Mzda', '312000.0000'),
  spent('housing', 'Bydlení', '100800.0000'),
  spent('food', 'Jídlo', '31300.0000'),
  spent('transport', 'Doprava', '11700.0000'),
  spent('fun', 'Zábava', '5050.0000'),
  spent('subscriptions', 'Předplatná', '1968.0000'),
  spent('health', 'Zdraví', '840.0000'),
  spent(null, null, '1500.0000'),
]

/** An answer of `GET /api/dashboard` with two currencies; the second one has no income. */
export const dashboardAnswer: Dashboard = {
  period: '6m',
  from: '2026-06-01',
  to: '2026-11-30',
  currencies: [
    totals('CZK', '312000.0000', '153158.0000', '158842.0000', BRIEF_CATEGORIES),
    totals('EUR', '0.0000', '120.0000', '-120.0000', [spent('travel', 'Cestování', '120.0000')]),
  ],
}
