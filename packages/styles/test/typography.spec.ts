import { readFileSync } from 'node:fs'
import path from 'node:path'

import { fontSize } from '@lukasbriza/coffra-tokens'
import type { fontWeight, letterSpacing } from '@lukasbriza/coffra-tokens'
import { describe, expect, it } from 'vitest'

const css = readFileSync(path.join(import.meta.dirname, '../src/typography.module.css'), 'utf8')
const classes = [...css.matchAll(/^ {2}\.(\w+) \{/gm)].map(([, name]) => name)

// Weight and letter spacing of each variant, as `design/DESIGN.md` → Web gives them.
const DESIGN: [keyof typeof fontSize, keyof typeof fontWeight, keyof typeof letterSpacing][] = [
  ['caption', 'regular', 'normal'],
  ['label', 'semibold', 'normal'],
  ['body', 'regular', 'normal'],
  ['heading', 'bold', 'normal'],
  ['figure', 'bold', 'snug'],
  ['title', 'bold', 'snug'],
  ['displayNarrow', 'bold', 'snug'],
  ['display', 'bold', 'tight'],
]

/**
 * Reads the declarations of one class of the stylesheet.
 *
 * @param name - the class
 * @returns its declarations, one per entry
 */
const declarations = (name: string) =>
  new RegExp(String.raw`\.${name} \{([^}]+)\}`)
    .exec(css)?.[1]
    ?.split(';')
    .map((line) => line.trim())
    .filter(Boolean)

describe('typography.module.css', () => {
  it('has a class for every font size token and no other', () => {
    expect(classes.toSorted()).toEqual(Object.keys(fontSize).toSorted())
  })

  it.each(DESIGN)('builds %s from its tokens', (variant, weight, tracking) => {
    const name = variant.replaceAll(/([A-Z])/g, '-$1').toLowerCase()

    expect(declarations(variant)).toEqual([
      'font-family: var(--font-family-text)',
      `font-size: var(--font-size-${name})`,
      `line-height: var(--line-height-${name})`,
      `letter-spacing: var(--letter-spacing-${tracking})`,
      `font-weight: var(--font-weight-${weight})`,
    ])
  })
})
