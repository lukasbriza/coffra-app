import type { Locale } from '@/i18n/config'

import { INTL_LOCALES } from './constants'

/**
 * Builds the format of a calendar day in a locale. The days of the API are UTC, so they are printed in UTC.
 *
 * @param locale - locale of the page
 * @returns the format
 */
export const createDateFormat = (locale: Locale): Intl.DateTimeFormat =>
  new Intl.DateTimeFormat(INTL_LOCALES[locale], { dateStyle: 'medium', timeZone: 'UTC' })
