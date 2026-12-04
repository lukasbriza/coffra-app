import type { CSSObject } from '@mui/system'

/**
 * Text of an amount: kept on one line and set in tabular numerals, so digits of amounts line up in columns.
 *
 * The body text has tabular numerals already; the mixin repeats them so an amount stays aligned outside the baseline
 * too (a portal, a story without the theme provider).
 *
 * @returns the `whiteSpace` and `fontVariantNumeric` of an amount
 */
export const amountText = (): CSSObject => ({
  whiteSpace: 'nowrap',
  fontVariantNumeric: 'tabular-nums',
})
