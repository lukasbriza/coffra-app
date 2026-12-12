import {
  borderWidth,
  color,
  duration,
  fontSize,
  fontWeight,
  letterSpacing,
  lineHeight,
  opacity,
  radius,
  size,
  spacing,
} from '@lukasbriza/coffra-tokens'

import { FONT_FAMILY, HTML_FONT_SIZE, SPACING_STEPS } from './constants'

/** A group of tokens: values, or further groups of them. */
type TokenGroup = { readonly [name: string]: string | number | TokenGroup }

/**
 * Turns a token name into a part of a CSS custom property: `onAccent` → `on-accent`, `series1` → `series-1`.
 *
 * @param name - the key of a token
 * @returns the name in kebab case
 */
const toKebab = (name: string): string => name.replaceAll(/([a-z])([\dA-Z])/g, '$1-$2').toLowerCase()

/**
 * Lists the custom properties of a group of tokens, nested groups included.
 *
 * @param prefix - the name the properties start with
 * @param group - the tokens
 * @param print - writes one value as CSS
 * @returns one declaration per token
 */
const declare = (prefix: string, group: TokenGroup, print: (value: string | number) => string): string[] =>
  Object.entries(group).flatMap(([name, value]) => {
    const property = `${prefix}-${toKebab(name)}`

    return typeof value === 'object' ? declare(property, value, print) : [`  --${property}: ${print(value)};`]
  })

const asIs = String
const inPx = (value: string | number): string => `${value}px`
const inMs = (value: string | number): string => `${value}ms`
// The type scale is in `rem`, so it follows the font size of the reader's browser.
const inRem = (value: string | number): string => `${Number(value) / HTML_FONT_SIZE}rem`

/**
 * Builds the stylesheet that publishes the design tokens as CSS custom properties. The names are those of the design
 * (`design/screens/dashboard.html`).
 *
 * @returns the CSS of `theme.css`
 */
export const buildThemeCss = (): string => {
  const steps = Object.fromEntries(SPACING_STEPS.map((step) => [String(step), spacing(step)]))

  return [
    '@layer base, shared;',
    '',
    ':root {',
    ...declare('color', color, asIs),
    ...declare('space', steps, inPx),
    ...declare('radius', radius, inPx),
    ...declare('border-width', borderWidth, inPx),
    ...declare('size', size, inPx),
    ...declare('opacity', opacity, asIs),
    ...declare('duration', duration, inMs),
    ...declare('font-size', fontSize, inRem),
    ...declare('line-height', lineHeight, inRem),
    ...declare('letter-spacing', letterSpacing, inPx),
    ...declare('font-weight', fontWeight, asIs),
    `  --font-family-text: ${FONT_FAMILY};`,
    '}',
    '',
  ].join('\n')
}
