import type { Locale } from '@/i18n/config'

import { RANGE_SEPARATOR } from './constants'
import { formatDate } from './format-date'
import { formatDayMonth } from './format-day-month'

/**
 * Prints a window of days. The range is put together here rather than by `Intl`, so it does not change with the version
 * of ICU. A window within one year names the year once, at its end.
 *
 * @param locale - locale of the page
 * @param from - the first day as `YYYY-MM-DD`
 * @param to - the last day as `YYYY-MM-DD`
 * @returns the window, for example `1. 6. – 30. 11. 2026`
 */
export const formatDateRange = (locale: Locale, from: string, to: string): string => {
  const isOneYear = from.slice(0, 4) === to.slice(0, 4)
  const start = isOneYear ? formatDayMonth(locale, from) : formatDate(locale, from)

  return `${start}${RANGE_SEPARATOR}${formatDate(locale, to)}`
}
