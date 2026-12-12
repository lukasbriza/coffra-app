import { readFileSync } from 'node:fs'
import path from 'node:path'

import { describe, expect, it } from 'vitest'

import { findStylesheetProblems } from '../src/find-stylesheet-problems'

const css = readFileSync(path.join(import.meta.dirname, '../src/base.css'), 'utf8')

describe('base.css', () => {
  it('keeps the rules of the design', () => {
    expect(findStylesheetProblems(css)).toEqual([])
  })

  it('stays below the styles of components', () => {
    expect(css).toMatch(/@layer base, shared;\s+@layer base \{/)
  })

  it('sets the body text to the body variant with tabular numerals', () => {
    for (const declaration of [
      'font-family: var(--font-family-text)',
      'font-size: var(--font-size-body)',
      'line-height: var(--line-height-body)',
      'letter-spacing: var(--letter-spacing-normal)',
      'font-weight: var(--font-weight-regular)',
      'font-variant-numeric: tabular-nums',
    ]) {
      expect(css).toContain(declaration)
    }
  })

  it('draws the focus ring of the design', () => {
    expect(css).toMatch(
      /:focus-visible \{\s+outline: var\(--border-width-focus\) solid var\(--color-accent-primary\);\s+outline-offset: var\(--border-width-focus\);/,
    )
  })

  it('draws the focus ring in the text colour of the band on the dark band, where the accent is too dim', () => {
    expect(css).toMatch(
      /\[data-surface='band'\] :focus-visible,\s+\[data-surface='band'\]:focus-visible \{\s+outline-color: var\(--color-band-text-primary\);/,
    )
  })
})
