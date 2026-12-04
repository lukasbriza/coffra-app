import type { AmountSign } from './types'

/**
 * Tells the sign of an amount.
 *
 * @param amount - the amount in ten-thousandths of the currency unit
 */
export const signOf = (amount: bigint): AmountSign => {
  if (amount === 0n) {
    return 'zero'
  }
  return amount > 0n ? 'positive' : 'negative'
}
