import { AXIS_SMALLEST_STEP, AXIS_STEP_DIGITS } from './constants'

/**
 * Finds the four closest round amounts that hold every given amount and zero.
 *
 * @param amounts - in ten-thousandths of the currency unit
 * @param magnitude - the power of ten to try first
 * @returns the highest first, evenly spaced
 */
export const axisTicks = (amounts: readonly bigint[], magnitude = AXIS_SMALLEST_STEP): bigint[] => {
  const ticks = AXIS_STEP_DIGITS.map((digit) => digit * magnitude)
    .flatMap((step) => [0n, 1n, 2n, 3n].map((below) => [3n, 2n, 1n, 0n].map((steps) => (steps - below) * step)))
    .find((candidate) => amounts.every((amount) => amount <= candidate[0] && amount >= candidate[3]))

  return ticks ?? axisTicks(amounts, magnitude * 10n)
}
