import type { Locale } from '@/i18n/config'

import type { MonthStyle } from './types'

/** The language tag `Intl` formats each locale of the app with. */
export const INTL_LOCALES: Record<Locale, string> = {
  cs: 'cs-CZ',
  en: 'en-GB',
}

/** The parts of a date each style of a month prints. */
export const MONTH_STYLE_OPTIONS: Record<MonthStyle, Intl.DateTimeFormatOptions> = {
  long: { month: 'long', year: 'numeric' },
  name: { month: 'long' },
  short: { month: 'short' },
}

/** Shares come in tenths of a percent, so this many make the whole. */
export const PERMILLE_IN_WHOLE = 1000

/** What stands between the two ends of a window. */
export const RANGE_SEPARATOR = ' – '
