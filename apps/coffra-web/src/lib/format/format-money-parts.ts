import type { Locale } from '@/i18n/config'

import { createMoneyFormat } from './create-money-format'
import type { MoneyOptions, MoneyParts } from './types'

/**
 * Prints an amount of money with its currency apart. The space between the two is left out: the caller places them.
 *
 * @param locale - locale of the page
 * @param amount - decimal string of the API
 * @param currency - three-letter code of the currency
 * @param options - how the amount is printed
 * @returns the number with its sign, and the currency as the locale writes it
 */
export const formatMoneyParts = (
  locale: Locale,
  amount: string,
  currency: string,
  options?: MoneyOptions,
): MoneyParts => {
  const parts = createMoneyFormat(locale, currency, options).formatToParts(amount as Intl.StringNumericLiteral)
  const unit = parts.find((part) => part.type === 'currency')?.value ?? currency
  // The only literals of a currency format are the spaces around the currency; digit groups have their own type.
  const value = parts
    .filter((part) => part.type !== 'currency' && part.type !== 'literal')
    .map((part) => part.value)
    .join('')

  return { value, unit }
}
