import type { Locale } from '@/i18n/config'

import { INTL_LOCALES, MONTH_STYLE_OPTIONS } from './constants'
import type { MonthStyle } from './types'

/**
 * Prints a month.
 *
 * @param locale - locale of the page
 * @param month - the month as `YYYY-MM`, UTC as the API counts it
 * @param style - how much of it is printed
 * @returns the month, for example `listopad 2026`
 */
export const formatMonth = (locale: Locale, month: string, style: MonthStyle = 'long'): string =>
  new Intl.DateTimeFormat(INTL_LOCALES[locale], { ...MONTH_STYLE_OPTIONS[style], timeZone: 'UTC' }).format(
    new Date(month),
  )
