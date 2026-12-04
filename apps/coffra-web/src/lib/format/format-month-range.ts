import type { Locale } from '@/i18n/config'

import { RANGE_SEPARATOR } from './constants'
import { formatMonth } from './format-month'

/**
 * Prints a window of months. A window within one year names the year once, at its end.
 *
 * @param locale - locale of the page
 * @param from - the first month as `YYYY-MM`
 * @param to - the last month as `YYYY-MM`
 * @returns the window, for example `červen – listopad 2026`
 */
export const formatMonthRange = (locale: Locale, from: string, to: string): string => {
  const isOneYear = from.slice(0, 4) === to.slice(0, 4)
  const start = formatMonth(locale, from, isOneYear ? 'name' : 'long')

  return `${start}${RANGE_SEPARATOR}${formatMonth(locale, to)}`
}
