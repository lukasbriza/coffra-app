import type { WebTheme } from '@lukasbriza/coffra-theme'

/**
 * Media query of the narrow layout: screens up to and including the `narrow` breakpoint (`≤ 600`). Use it as a key of
 * a style object: `{ [narrowDown(theme)]: { … } }`.
 *
 * @param theme - the theme to read the breakpoint from
 * @returns the `@media` rule, for example `@media (max-width: 600px)`
 */
export const narrowDown = (theme: WebTheme): string => theme.breakpoints.atMost('narrow')
