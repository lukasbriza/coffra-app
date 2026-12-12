import type { fontSize, fontWeight } from '@lukasbriza/coffra-tokens'

/**
 * One typography variant shown in the Storybook typography page.
 *
 * @property variant - the class of `typography.module.css`
 * @property weight - the weight the variant has by default
 * @property use - where the design uses it
 */
type VariantDefinition = {
  variant: keyof typeof fontSize
  weight: keyof typeof fontWeight
  use: string
}

/**
 * Typography variants of the design from the largest to the smallest, with their use from `design/DESIGN.md`.
 */
export const variantsDefinition: VariantDefinition[] = [
  { variant: 'display', weight: 'bold', use: 'the net amount in the band' },
  { variant: 'displayNarrow', weight: 'bold', use: 'the net amount on a narrow screen' },
  { variant: 'title', weight: 'bold', use: 'the page title' },
  { variant: 'figure', weight: 'bold', use: 'an amount that leads a card, the currency beside the display' },
  { variant: 'heading', weight: 'bold', use: 'a card heading' },
  { variant: 'body', weight: 'regular', use: 'running text and list rows' },
  { variant: 'label', weight: 'semibold', use: 'controls and legends' },
  { variant: 'caption', weight: 'regular', use: 'the period, a share and a unit' },
]
