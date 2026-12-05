import type { CurrencyTotals, Dashboard } from '@lukasbriza/coffra-logic'

const totals = (
  currency: string,
  income: string,
  expense: string,
  net: string,
  categories: CurrencyTotals['categories'],
  trend: CurrencyTotals['trend'],
): CurrencyTotals => ({ currency, income, expense, net, categories, trend })

const monthly = (month: string, income: string, expense: string, net: string) => ({ month, income, expense, net })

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

/** The months of the design brief. */
const BRIEF_TREND = [
  monthly('2026-06', '52000.0000', '25398.0000', '26602.0000'),
  monthly('2026-07', '52000.0000', '24338.0000', '27662.0000'),
  monthly('2026-08', '52000.0000', '23878.0000', '28122.0000'),
  monthly('2026-09', '52000.0000', '24698.0000', '27302.0000'),
  monthly('2026-10', '52000.0000', '23968.0000', '28032.0000'),
  monthly('2026-11', '52000.0000', '30878.0000', '21122.0000'),
]

/** Five months without a transaction and one that only spent. */
const SPENDING_TREND = [
  ...['2026-06', '2026-07', '2026-08', '2026-09', '2026-10'].map((month) =>
    monthly(month, '0.0000', '0.0000', '0.0000'),
  ),
  monthly('2026-11', '0.0000', '120.0000', '-120.0000'),
]

/** An answer of `GET /api/dashboard` with two currencies; the second one has no income. */
export const dashboardAnswer: Dashboard = {
  period: '6m',
  from: '2026-06-01',
  to: '2026-11-30',
  currencies: [
    totals('CZK', '312000.0000', '153158.0000', '158842.0000', BRIEF_CATEGORIES, BRIEF_TREND),
    totals('EUR', '0.0000', '120.0000', '-120.0000', [spent('travel', 'Cestování', '120.0000')], SPENDING_TREND),
  ],
}
