import { DEFAULT_PERIOD, PERIODS } from './constants'
import type { Period } from './types'

/**
 * Reads the period of the dashboard from an untrusted value, such as a query parameter.
 *
 * @param value - The raw value; anything that is not one of `PERIODS` counts as missing.
 * @returns The period, or `DEFAULT_PERIOD` when the value is not a known period.
 */
export const parsePeriod = (value: unknown): Period => PERIODS.find((period) => period === value) ?? DEFAULT_PERIOD
