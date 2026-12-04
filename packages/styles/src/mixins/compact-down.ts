import type { WebTheme } from '@lukasbriza/coffra-theme'

/**
 * Media query of the compact layout: screens up to and including the `compact` breakpoint (`≤ 1024`). Use it as a key
 * of a style object: `{ [compactDown(theme)]: { … } }`.
 *
 * @param theme - the theme to read the breakpoint from
 * @returns the `@media` rule, for example `@media (max-width: 1024px)`
 */
export const compactDown = (theme: WebTheme): string => theme.breakpoints.atMost('compact')
