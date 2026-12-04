import { AMOUNT_PATTERN } from './constants'

/**
 * Reads an amount of the API into an exact whole number of ten-thousandths.
 *
 * @param value - a decimal string with exactly four decimal places, such as `'-1250.5000'`
 * @returns the amount in ten-thousandths of the currency unit
 * @throws RangeError when the value is written in any other way
 */
export const parseAmount = (value: string): bigint => {
  if (!AMOUNT_PATTERN.test(value)) {
    throw new RangeError(`Not an amount with four decimal places: "${value}"`)
  }
  return BigInt(value.replace('.', ''))
}
