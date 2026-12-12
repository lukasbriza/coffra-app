/** Root font size the `rem` values of the type scale are counted from: the browser default, which the app keeps. */
export const HTML_FONT_SIZE = 16

/**
 * CSS custom property an app sets to the font family it loaded for Urbanist (for example through `next/font`).
 * The font stack reads it first, so the loaded font wins over a system copy of Urbanist.
 */
export const FONT_FAMILY_VARIABLE = '--font-urbanist'

/**
 * Font stack of the design: Urbanist, and the platform's sans serif while it loads or when it is missing. Without the
 * custom property the stack falls back to a font named `Urbanist` (a Google Fonts stylesheet, as in Storybook).
 */
export const FONT_FAMILY = `var(${FONT_FAMILY_VARIABLE}, "Urbanist"), "Segoe UI", system-ui, sans-serif`

/** Steps of the 4 px grid the design uses, each published as `--space-<step>`. */
export const SPACING_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12] as const
