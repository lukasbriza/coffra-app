import { DEFAULT_PERIOD } from '@lukasbriza/coffra-logic'

import type { Locale } from '@/i18n/config'

/**
 * Words where a refused period sends the reader: the dashboard with the default period, still in the currency they had.
 *
 * @param locale - locale of the page
 * @param currency - the `currency` of the query as Next gives it; only a single value is kept
 * @returns the path with its query
 */
export const toDefaultPeriodPath = (locale: Locale, currency: string | string[] | undefined): string => {
  const query = new URLSearchParams({ period: DEFAULT_PERIOD })

  if (typeof currency === 'string') {
    query.set('currency', currency)
  }

  return `/${locale}?${query.toString()}`
}
