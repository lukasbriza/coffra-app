/**
 * How an amount of money is printed.
 *
 * @property signed - prints the sign of a gain too (`+1,00 Kč`); zero stays without one
 * @property stripZeroDecimals - leaves the decimals out when they are all zero, as on an axis
 */
export type MoneyOptions = { signed?: boolean; stripZeroDecimals?: boolean }

/** A printed amount with its currency apart, for a headline that sets them in two sizes. */
export type MoneyParts = { value: string; unit: string }

/**
 * How a share is printed.
 *
 * @property trimZero - leaves the decimal place out when it is zero (`100 %`), as in the hole of a ring
 */
export type PercentOptions = { trimZero?: boolean }

/** A month with its year (`listopad 2026`), its name alone (`listopad`) or its short name (`lis`). */
export type MonthStyle = 'long' | 'name' | 'short'
