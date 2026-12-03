import { Urbanist } from 'next/font/google'

/**
 * Urbanist, the font of the design, downloaded at build time and served by the app itself. `variable` has to equal
 * `FONT_FAMILY_VARIABLE` of `@lukasbriza/coffra-theme`; it is repeated here because `next/font` accepts only literals.
 */
export const urbanist = Urbanist({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-urbanist',
  display: 'swap',
})
