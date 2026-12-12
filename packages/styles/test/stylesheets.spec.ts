import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { findStylesheetProblems } from '@lukasbriza/coffra-theme'
import { describe, expect, it } from 'vitest'

const SRC = path.join(import.meta.dirname, '../src')

const files = readdirSync(SRC, { recursive: true, encoding: 'utf8' }).filter((file) => file.endsWith('.css'))

const read = (file: string) => readFileSync(path.join(SRC, file), 'utf8')

describe('stylesheets', () => {
  it.each(files)('%s keeps the rules of the design', (file) => {
    expect(findStylesheetProblems(read(file))).toEqual([])
  })

  it('shares amounts that stay on one line, in tabular numerals', () => {
    expect(read('utilities.module.css')).toMatch(
      /\.amount \{\s+white-space: nowrap;\s+font-variant-numeric: tabular-nums;\s+\}/,
    )
  })
})
