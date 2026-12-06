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
} from '@lukasbriza/coffra-tokens'
import { describe, expect, it } from 'vitest'

import { FONT_FAMILY_VARIABLE, SPACING_STEPS } from '../src/constants'
import { buildThemeCss } from '../src/theme-css'

const css = buildThemeCss()
const properties = new Map(
  [...css.matchAll(/--([\da-z-]+): ([^;]+);/g)].map(([, name, value]) => [name, value] as const),
)

/**
 * Lists the values of a group of tokens, nested groups included.
 *
 * @param group - the tokens
 * @returns every value of the group
 */
const leaves = (group: Record<string, unknown>): unknown[] =>
  Object.values(group).flatMap((value) =>
    typeof value === 'object' ? leaves(value as Record<string, unknown>) : [value],
  )

describe('buildThemeCss', () => {
  it.each([
    ['color-bg-page', color.bg.page],
    ['color-text-on-accent', color.text.onAccent],
    ['color-band-text-on-selected', color.band.text.onSelected],
    ['color-chart-series-1', color.chart.series1],
    ['color-chart-expense-area', color.chart.expenseArea],
    ['space-4', '16px'],
    ['space-12', '48px'],
    ['radius-lg', `${radius.lg}px`],
    ['border-width-focus', `${borderWidth.focus}px`],
    ['size-ring-narrow', `${size.ringNarrow}px`],
    ['opacity-busy', String(opacity.busy)],
    ['duration-pulse', `${duration.pulse}ms`],
    ['font-size-display-narrow', `${fontSize.displayNarrow / 16}rem`],
    ['line-height-display', '4.25rem'],
    ['letter-spacing-tight', '-1.5px'],
    ['font-weight-semibold', '600'],
  ])('publishes --%s as %s', (name, value) => {
    expect(properties.get(name)).toBe(value)
  })

  it('publishes one property per token and the font stack, nothing else', () => {
    const groups = [
      color,
      radius,
      borderWidth,
      size,
      opacity,
      duration,
      fontSize,
      lineHeight,
      letterSpacing,
      fontWeight,
    ]
    const tokens = groups.flatMap((group) => leaves(group)).length

    expect(properties.size).toBe(tokens + SPACING_STEPS.length + 1)
  })

  it('publishes every colour of the tokens unchanged', () => {
    const colours = [...properties].filter(([name]) => name.startsWith('color-')).map(([, value]) => value)

    expect(colours).toEqual(leaves(color))
  })

  it('sets Urbanist first, read from the variable of the app with the family name as fallback', () => {
    expect(properties.get('font-family-text')).toBe(
      `var(${FONT_FAMILY_VARIABLE}, "Urbanist"), "Segoe UI", system-ui, sans-serif`,
    )
  })

  it('declares the order of the layers', () => {
    expect(css.startsWith('@layer base, shared;')).toBe(true)
  })
})
