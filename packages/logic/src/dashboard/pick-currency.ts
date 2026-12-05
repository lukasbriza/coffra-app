/**
 * Picks the currency to show from an untrusted value, such as a query parameter.
 *
 * @param currencies - anything that carries a currency code, in the alphabetical order of the API
 * @param requested - the raw value; anything that is not the code of one of `currencies` counts as missing
 * @returns the requested entry, or the first one; `undefined` only when there is none
 */
export const pickCurrency = <T extends { currency: string }>(
  currencies: readonly T[],
  requested: unknown,
): T | undefined => currencies.find(({ currency }) => currency === requested) ?? currencies.at(0)
