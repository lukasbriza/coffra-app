import type { paths } from '@lukasbriza/coffra-api'

/** The answer of `GET /api/dashboard`. */
export type Dashboard = paths['/api/dashboard']['get']['responses'][200]['content']['application/json']

/** The totals of one currency, as the API sends them. */
export type CurrencyTotals = Dashboard['currencies'][number]

/** The totals of one category, as the API sends them. */
export type CategoryTotals = CurrencyTotals['categories'][number]

/** One side of the money. */
export type Side = 'income' | 'expense'

/**
 * Says which category a figure belongs to. The transactions without a category have no name: the app words them.
 */
export type CategoryRef = { kind: 'category'; categoryId: string; name: string } | { kind: 'uncategorized' }

/**
 * A category with its exact amount on one side, for the calculations inside this package.
 *
 * @property category - the category the amount belongs to
 * @property amount - the amount in ten-thousandths of the currency unit, always positive
 */
export type RankedCategory = { category: CategoryRef; amount: bigint }

/**
 * A category as a row of the share list. Shares are in tenths of a percent.
 *
 * @property amount - the amount of the category on the side, a four-decimal string
 * @property slice - the place of the category in the ring, from 1; `null` when the ring folds it into `other`
 * @property shareOfSide - the share of the total of the side
 * @property shareOfIncome - the share of the income; `null` when there is no income
 */
export type CategoryShare = CategoryRef & {
  amount: string
  slice: number | null
  shareOfSide: number
  shareOfIncome: number | null
}

/**
 * A ring slice of one category.
 *
 * @property amount - a four-decimal string
 * @property share - the share of the total of the side, in tenths of a percent
 */
export type CategorySlice = CategoryRef & { amount: string; share: number }

/**
 * The ring slice of every category that has none of its own.
 *
 * @property count - how many categories it holds
 * @property amount - their sum, a four-decimal string
 * @property share - the share of the total of the side, in tenths of a percent
 */
export type OtherSlice = { kind: 'other'; count: number; amount: string; share: number }

/** A slice of a ring. */
export type RingSlice = CategorySlice | OtherSlice
