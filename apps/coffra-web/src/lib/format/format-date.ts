import type { Locale } from '@/i18n/config'

import { createDateFormat } from './create-date-format'

/**
 * Prints a calendar day.
 *
 * @param locale - locale of the page
 * @param date - the day as `YYYY-MM-DD`
 * @returns the day, for example `21. 11. 2026`
 */
export const formatDate = (locale: Locale, date: string): string => createDateFormat(locale).format(new Date(date))
