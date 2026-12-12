import type { Locale } from '@/i18n/config'

import { INTL_LOCALES, PERMILLE_IN_WHOLE } from './constants'
import type { PercentOptions } from './types'

/**
 * Prints a share with one decimal place.
 *
 * @param locale - locale of the page
 * @param permille - the share in whole tenths of a percent, as the view model gives it
 * @param options - how to print it
 * @returns the share, for example `50,9 %`
 */
export const formatPercent = (locale: Locale, permille: number, { trimZero = false }: PercentOptions = {}): string =>
  new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: 'percent',
    minimumFractionDigits: trimZero ? 0 : 1,
    maximumFractionDigits: 1,
  }).format(permille / PERMILLE_IN_WHOLE)
