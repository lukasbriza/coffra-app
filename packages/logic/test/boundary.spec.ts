import { readFileSync } from 'node:fs'
import path from 'node:path'

import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

const ROOT = path.join(import.meta.dirname, '..')

/** A path inside `src/`, so the linted text gets the rules of a source file. */
const SOURCE_FILE = path.join(ROOT, 'src/period/parse-period.ts')

const LINT_TIMEOUT = 60_000

const eslint = new ESLint({ cwd: ROOT })

/**
 * Lints a text as if it were a source file in `src/`.
 *
 * @param code - the source to lint
 * @returns the ids of the rules that reported a problem, without the formatting rule: the snippets have LF line
 * endings and the repo formats with CRLF, which says nothing about the boundary
 */
const lintSource = async (code: string) => {
  const results = await eslint.lintText(code, { filePath: SOURCE_FILE })
  return results.flatMap(({ messages }) =>
    messages.map(({ ruleId }) => ruleId).filter((ruleId) => ruleId !== 'prettier/prettier'),
  )
}

describe('boundary of src/', () => {
  it.each([
    ['react', "import { useState } from 'react'\n\nexport const state = useState\n"],
    ['react subpath', "import { createRoot } from 'react-dom/client'\n\nexport const root = createRoot\n"],
    ['next', "import Link from 'next/link'\n\nexport const NextLink = Link\n"],
    ['react-native', "import { Platform } from 'react-native'\n\nexport const platform = Platform\n"],
    ['node:*', "import { readFileSync } from 'node:fs'\n\nexport const read = readFileSync\n"],
    ['coffra-api at runtime', "import { createApi } from '@lukasbriza/coffra-api'\n\nexport const api = createApi\n"],
  ])(
    'rejects an import of %s',
    async (_, code) => {
      expect(await lintSource(code)).toContain('@typescript-eslint/no-restricted-imports')
    },
    LINT_TIMEOUT,
  )

  it.each([
    ['Intl', "export const format = new Intl.NumberFormat('cs-CZ').format\n"],
    ['window', 'export const width = window.innerWidth\n'],
    ['document', 'export const title = document.title\n'],
  ])(
    'rejects the global %s',
    async (_, code) => {
      expect(await lintSource(code)).toContain('no-restricted-globals')
    },
    LINT_TIMEOUT,
  )

  it(
    'rejects formatting with toLocaleString',
    async () => {
      expect(await lintSource("export const format = (value: number) => value.toLocaleString('cs-CZ')\n")).toContain(
        'no-restricted-properties',
      )
    },
    LINT_TIMEOUT,
  )

  it(
    'accepts a type import of coffra-api',
    async () => {
      const code = "import type { paths } from '@lukasbriza/coffra-api'\n\nexport type Paths = paths\n"
      expect(await lintSource(code)).toEqual([])
    },
    LINT_TIMEOUT,
  )

  it(
    'accepts a real source file',
    async () => {
      expect(await lintSource(readFileSync(SOURCE_FILE, 'utf8'))).toEqual([])
    },
    LINT_TIMEOUT,
  )
})
