/** Decimal places of every amount the API sends, and so of every amount this package returns. */
export const AMOUNT_SCALE = 4

/** An amount as the API writes it: an optional minus, digits, and exactly `AMOUNT_SCALE` decimal places. */
export const AMOUNT_PATTERN = /^-?\d+\.\d{4}$/
