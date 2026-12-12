import { readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'

import { findStylesheetProblems } from '@lukasbriza/coffra-theme'
import { describe, expect, it } from 'vitest'

const files = readdirSync(import.meta.dirname, { recursive: true, encoding: 'utf8' }).filter((file) =>
  file.endsWith('.css'),
)

describe('stylesheets', () => {
  it.each(files)('%s keeps the rules of the design', (file) => {
    expect(findStylesheetProblems(readFileSync(path.join(import.meta.dirname, file), 'utf8'))).toEqual([])
  })
})
