/**
 * Adds amounts of one currency up.
 *
 * @param amounts - the amounts in ten-thousandths of the currency unit
 * @returns the exact sum, `0n` for an empty list
 */
export const addAmounts = (amounts: readonly bigint[]): bigint => amounts.reduce((sum, amount) => sum + amount, 0n)
