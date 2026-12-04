import { formatAmount, parseAmount } from '../money'

import { axisTicks } from './axis-ticks'

/**
 * Picks four round labels for an axis that holds every value. Zero is always one of them.
 *
 * @param values - four-decimal strings, may be negative
 * @returns four-decimal strings, evenly spaced, the highest first
 */
export const trendAxis = (values: readonly string[]): string[] => {
  const amounts = values.map((value) => parseAmount(value))
  return axisTicks(amounts).map((tick) => formatAmount(tick))
}
