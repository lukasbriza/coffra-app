import { SERIES_COLORS, type ShareListProps } from '@lukasbriza/coffra-components'
import type { CategoryShare, Side, TotalsDashboardView } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatMoney, formatPercent } from '@/lib/format'

import { NO_BREAK_SPACE, PERMILLE_IN_PERCENT, SHARES_SEPARATOR } from '../constants'
import type { DashboardTranslate } from '../types'

import { toCategoryName } from './to-category-name'

/**
 * Keeps one share on one line, so the narrow column breaks between two shares and not inside one.
 *
 * @param share - the words of one share
 * @returns the same words joined by no-break spaces
 */
const toOneLine = (share: string): string => share.replaceAll(' ', NO_BREAK_SPACE)

/**
 * Words the shares of a category: an income by its share of the income, an expense by its share of the expenses and of
 * the income. Without income an expense has only the first.
 */
const toShares = (
  { shareOfSide, shareOfIncome }: CategoryShare,
  side: Side,
  locale: Locale,
  t: DashboardTranslate,
): string => {
  if (side === 'income') {
    return toOneLine(t('list.shareOfIncome', { share: formatPercent(locale, shareOfSide) }))
  }

  const ofExpense = toOneLine(t('list.shareOfExpense', { share: formatPercent(locale, shareOfSide) }))
  if (shareOfIncome === null) {
    return ofExpense
  }

  const ofIncome = toOneLine(t('list.shareOfIncome', { share: formatPercent(locale, shareOfIncome) }))
  return [ofExpense, ofIncome].join(SHARES_SEPARATOR)
}

/**
 * Turns one side of the dashboard into the props of `ShareList`.
 *
 * @param view - the dashboard in one currency
 * @param side - the side the list shows
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the title, the caption and a row for every category of the side, in the order of the view; a category has
 *   the colour of its slice in the ring
 */
export const toShareListProps = (
  { currency, period, verdict, lists }: TotalsDashboardView,
  side: Side,
  locale: Locale,
  t: DashboardTranslate,
): Omit<ShareListProps, 'className'> => {
  // No share is left of an income of nothing, and the caption of the expenses must not announce a share of it.
  const captionKey = side === 'expense' && verdict.shareLeft === null ? 'expenseOnly' : side

  return {
    title: t(`list.title.${side}`),
    caption: t(`list.caption.${captionKey}`, { period: t(`forPeriod.${period}`), currency }),
    emptyText: t(`ring.empty.${side}`),
    rows: lists[side].map((row) => ({
      id: row.kind === 'category' ? row.categoryId : row.kind,
      color: row.slice === null ? 'other' : SERIES_COLORS[row.slice - 1],
      uncategorized: row.kind === 'uncategorized',
      name: toCategoryName(row, t),
      amount: formatMoney(locale, row.amount, currency),
      fill: `${row.shareOfSide / PERMILLE_IN_PERCENT}%`,
      shares: toShares(row, side, locale, t),
    })),
  }
}
