import type { Locale } from '@/i18n/config'

import { createDateFormat } from './create-date-format'

/**
 * Prints a calendar day without its year: everything the full date has before it. Every locale of the app writes the
 * year last.
 *
 * @param locale - locale of the page
 * @param date - the day as `YYYY-MM-DD`
 * @returns the day and the month, for example `1. 6.`
 */
export const formatDayMonth = (locale: Locale, date: string): string => {
  const parts = createDateFormat(locale).formatToParts(new Date(date))
  const year = parts.findIndex((part) => part.type === 'year')

  return parts
    .slice(0, year)
    .map((part) => part.value)
    .join('')
    .trim()
}
