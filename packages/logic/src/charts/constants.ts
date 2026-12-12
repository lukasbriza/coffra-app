import { parseAmount } from '../money'

/** The smallest step between two labels of an axis: one whole unit of the currency. */
export const AXIS_SMALLEST_STEP = parseAmount('1.0000')

/** The first digits a step between two labels may have. The rest of the step are zeros. */
export const AXIS_STEP_DIGITS = [1n, 2n, 3n, 4n, 5n]
