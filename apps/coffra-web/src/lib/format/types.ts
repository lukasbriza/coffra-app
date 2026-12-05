/**
 * How an amount of money is printed.
 *
 * @property signed - prints the sign of a gain too (`+1,00 Kč`); zero stays without one
 * @property stripZeroDecimals - leaves the decimals out when they are all zero, as on an axis
 */
export type MoneyOptions = { signed?: boolean; stripZeroDecimals?: boolean }

/** A printed amount with its currency apart, for a headline that sets them in two sizes. */
export type MoneyParts = { value: string; unit: string }

/** A month with its year (`listopad 2026`), its name alone (`listopad`) or its short name (`lis`). */
export type MonthStyle = 'long' | 'name' | 'short'
