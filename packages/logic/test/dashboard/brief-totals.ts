import type { CurrencyTotals } from '../../src'

/**
 * The CZK totals of the design brief (`apps/coffra-web/design/brief.md`), in the order the API sends them: by
 * `income + expense`, the row without a category last.
 */
export const briefTotals: CurrencyTotals = {
  currency: 'CZK',
  income: '312000.0000',
  expense: '153158.0000',
  net: '158842.0000',
  categories: [
    { categoryId: 'salary', name: 'Mzda', income: '312000.0000', expense: '0.0000', net: '312000.0000' },
    { categoryId: 'housing', name: 'Bydlení', income: '0.0000', expense: '100800.0000', net: '-100800.0000' },
    { categoryId: 'food', name: 'Jídlo', income: '0.0000', expense: '31300.0000', net: '-31300.0000' },
    { categoryId: 'transport', name: 'Doprava', income: '0.0000', expense: '11700.0000', net: '-11700.0000' },
    { categoryId: 'fun', name: 'Zábava', income: '0.0000', expense: '5050.0000', net: '-5050.0000' },
    { categoryId: 'subscriptions', name: 'Předplatná', income: '0.0000', expense: '1968.0000', net: '-1968.0000' },
    { categoryId: 'health', name: 'Zdraví', income: '0.0000', expense: '840.0000', net: '-840.0000' },
    { categoryId: null, name: null, income: '0.0000', expense: '1500.0000', net: '-1500.0000' },
  ],
  trend: [
    { month: '2026-06', income: '52000.0000', expense: '25398.0000', net: '26602.0000' },
    { month: '2026-07', income: '52000.0000', expense: '24338.0000', net: '27662.0000' },
    { month: '2026-08', income: '52000.0000', expense: '23878.0000', net: '28122.0000' },
    { month: '2026-09', income: '52000.0000', expense: '24698.0000', net: '27302.0000' },
    { month: '2026-10', income: '52000.0000', expense: '23968.0000', net: '28032.0000' },
    { month: '2026-11', income: '52000.0000', expense: '30878.0000', net: '21122.0000' },
  ],
}
