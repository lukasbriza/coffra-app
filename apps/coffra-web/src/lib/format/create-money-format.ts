import type { Locale } from '@/i18n/config'

import { INTL_LOCALES } from './constants'
import type { MoneyOptions } from './types'

/**
 * Builds the number format of one currency in a locale.
 *
 * @param locale - locale of the page
 * @param currency - three-letter code of the currency
 * @param options - how the amount is printed
 * @returns the format
 */
export const createMoneyFormat = (
  locale: Locale,
  currency: string,
  { signed = false, stripZeroDecimals = false }: MoneyOptions = {},
): Intl.NumberFormat =>
  new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: 'currency',
    currency,
    signDisplay: signed ? 'exceptZero' : 'auto',
    trailingZeroDisplay: stripZeroDecimals ? 'stripIfInteger' : 'auto',
  })
