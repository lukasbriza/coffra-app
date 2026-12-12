import type { SumProps } from '@lukasbriza/coffra-components'
import type { TotalsDashboardView } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatMoney, formatPercent } from '@/lib/format'

import type { DashboardTranslate } from '../types'

/**
 * Turns the terms behind the net into the props of `Sum`.
 *
 * @param view - the dashboard in one currency
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns income, expense and the share of the income left, each with its period; the share is `null` without income
 */
export const toSumProps = (
  { currency, period, verdict }: TotalsDashboardView,
  locale: Locale,
  t: DashboardTranslate,
): Pick<SumProps, 'income' | 'expense' | 'investable'> => {
  const forPeriod = t(`forPeriod.${period}`)

  return {
    income: { name: t('sum.income'), caption: forPeriod, value: formatMoney(locale, verdict.income, currency) },
    expense: { name: t('sum.expense'), caption: forPeriod, value: formatMoney(locale, verdict.expense, currency) },
    investable: {
      name: t('sum.investable'),
      caption: t('sum.investableCaption', { period: forPeriod }),
      value: verdict.shareLeft === null ? null : formatPercent(locale, verdict.shareLeft),
    },
  }
}
