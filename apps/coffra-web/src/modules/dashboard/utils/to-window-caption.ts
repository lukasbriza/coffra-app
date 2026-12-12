import type { DashboardWindow } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'
import { formatDateRange, formatMonth } from '@/lib/format'

import type { DashboardTranslate } from '../types'

/**
 * Words the window under the title of the dashboard. Its last month is the current one, which counts planned payments
 * too, so the line names it.
 *
 * @param window - first and last day of the period
 * @param locale - locale of the page
 * @param t - translation function of the dashboard
 * @returns the window and the note about its last month
 */
export const toWindowCaption = (
  { from, to }: Pick<DashboardWindow, 'from' | 'to'>,
  locale: Locale,
  t: DashboardTranslate,
): string =>
  t('window', { range: formatDateRange(locale, from, to), month: formatMonth(locale, to.slice(0, 7), 'name') })
