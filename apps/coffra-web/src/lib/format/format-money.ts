import type { Locale } from '@/i18n/config'

import { createMoneyFormat } from './create-money-format'
import type { MoneyOptions } from './types'

/**
 * Prints an amount of money, with no-break spaces. The decimal string goes to `Intl` as it is, so no digit is lost on
 * the way through a `number`.
 *
 * @param locale - locale of the page
 * @param amount - decimal string of the API
 * @param currency - three-letter code of the currency
 * @param options - how the amount is printed
 * @returns the amount, for example `312 000,00 Kč`
 */
export const formatMoney = (locale: Locale, amount: string, currency: string, options?: MoneyOptions): string =>
  createMoneyFormat(locale, currency, options).format(amount as Intl.StringNumericLiteral)
