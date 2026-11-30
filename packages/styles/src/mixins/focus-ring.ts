import type { WebTheme } from '@lukasbriza/coffra-theme'
import type { CSSObject } from '@mui/system'

/**
 * The focus ring of the design: an outline in the accent colour, offset from the element by its own width.
 *
 * It is the same ring the theme draws globally on `:focus-visible`. A component uses it where the global rule does not
 * reach, for example to ring a wrapper on `:focus-within`.
 *
 * @param theme - the theme to read the stroke width and the accent colour from
 * @returns the `outline` and `outlineOffset` of the ring
 */
export const focusRing = (theme: WebTheme): CSSObject => ({
  outline: `${theme.borderWidth.focus}px solid ${theme.palette.accent.primary}`,
  outlineOffset: `${theme.borderWidth.focus}px`,
})
