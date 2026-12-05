import { type MonthTrendProps, TREND_SIZE } from '@lukasbriza/coffra-components'
import { type TotalsDashboardView, trendCurve } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatDate, formatMoney, formatMonth, formatMonthRange } from '@/lib/format'

import type { DashboardTranslate } from '../types'

import { toAmountTone } from './to-amount-tone'

/**
 * Turns the months of the dashboard into the props of `MonthTrend`.
 *
 * @param view - the dashboard in one currency
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the card: its texts, the paths of the trend with the labels of its axis, the figures of every month and the
 *   note that the totals count planned payments up to the end of the window
 */
export const toMonthTrendProps = (
  { currency, from, to, trend }: TotalsDashboardView,
  locale: Locale,
  t: DashboardTranslate,
): Omit<MonthTrendProps, 'className'> => {
  const { axis, income, expense } = trendCurve(trend, TREND_SIZE)
  const months = trend.map((month) => ({
    id: month.month,
    short: formatMonth(locale, month.month, 'short'),
    name: formatMonth(locale, month.month),
    income: formatMoney(locale, month.income, currency),
    expense: formatMoney(locale, month.expense, currency),
    net: { value: formatMoney(locale, month.net, currency, { signed: true }), tone: toAmountTone(month.netSign) },
  }))
  // The window never holds a month name twice, so the list of the text alternative leaves the years out.
  const listed = months.map(
    (month) => `${formatMonth(locale, month.id, 'name')} ${month.income} / ${month.expense} / ${month.net.value}`,
  )

  return {
    title: t('trend.title'),
    caption: t('trend.caption', {
      months: formatMonthRange(locale, from.slice(0, 7), to.slice(0, 7)),
      currency,
    }),
    names: { income: t('trend.income'), expense: t('trend.expense'), net: t('trend.net') },
    chart: {
      label: t('trend.label', { currency, months: listed.join('; ') }),
      axis: axis.map((amount) => formatMoney(locale, amount, currency, { stripZeroDecimals: true })),
      income,
      expense,
      months,
    },
    note: t('trend.note', { date: formatDate(locale, to) }),
  }
}
