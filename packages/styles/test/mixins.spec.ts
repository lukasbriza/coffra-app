import { webTheme } from '@lukasbriza/coffra-theme'
import type { CSSObject } from '@mui/system'
import { describe, expect, it } from 'vitest'

import { amountText, compactDown, focusRing, narrowDown } from '../src'

/**
 * Resolves the global styles the theme adds to `CssBaseline`.
 *
 * @returns the CSS object of the override
 */
const baselineOverrides = (): CSSObject => {
  const overrides = webTheme.components?.MuiCssBaseline?.styleOverrides
  expect(overrides).toBeTypeOf('function')
  return (overrides as (theme: typeof webTheme) => CSSObject)(webTheme)
}

describe('focusRing', () => {
  it('draws the outline from the focus width and the accent colour of the theme', () => {
    expect(focusRing(webTheme)).toEqual({
      outline: `${webTheme.borderWidth.focus}px solid ${webTheme.palette.accent.primary}`,
      outlineOffset: `${webTheme.borderWidth.focus}px`,
    })
  })

  it('is the same ring the theme draws globally on :focus-visible', () => {
    expect(focusRing(webTheme)).toEqual(baselineOverrides()[':focus-visible'])
  })
})

describe('amountText', () => {
  it('keeps an amount on one line in tabular numerals', () => {
    expect(amountText()).toEqual({ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' })
  })
})

describe('media queries', () => {
  it('include the edge of the breakpoint', () => {
    expect(compactDown(webTheme)).toBe('@media (max-width: 1024px)')
    expect(narrowDown(webTheme)).toBe('@media (max-width: 600px)')
  })

  it('come from the theme breakpoints', () => {
    expect(compactDown(webTheme)).toBe(webTheme.breakpoints.atMost('compact'))
    expect(narrowDown(webTheme)).toBe(webTheme.breakpoints.atMost('narrow'))
  })
})
