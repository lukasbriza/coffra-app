import { AMOUNT_SCALE } from './constants'

/**
 * Writes an amount the way the API does. It is the reverse of `parseAmount`, not a text for the user.
 *
 * @param amount - the amount in ten-thousandths of the currency unit
 * @returns a decimal string with exactly four decimal places
 */
export const formatAmount = (amount: bigint): string => {
  const sign = amount < 0n ? '-' : ''
  const size = amount < 0n ? -amount : amount
  const digits = size.toString().padStart(AMOUNT_SCALE + 1, '0')
  return `${sign}${digits.slice(0, -AMOUNT_SCALE)}.${digits.slice(-AMOUNT_SCALE)}`
}
