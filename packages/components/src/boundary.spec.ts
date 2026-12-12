import { readFileSync } from 'node:fs'
import path from 'node:path'

import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

const ROOT = path.join(import.meta.dirname, '..')

/** A path inside `src/`, so the linted text gets the rules of a component file. */
const COMPONENT_FILE = path.join(ROOT, 'src/amount/amount.tsx')

const LINT_TIMEOUT = 60_000

const eslint = new ESLint({ cwd: ROOT })

/**
 * Lints a text as if it were a component file in `src/`.
 *
 * @param code - the source to lint
 * @returns the ids of the rules that reported a problem
 */
const lintComponent = async (code: string) => {
  const results = await eslint.lintText(code, { filePath: COMPONENT_FILE })
  return results.flatMap(({ messages }) => messages.map(({ ruleId }) => ruleId))
}

describe('presentational boundary of src/', () => {
  it.each([
    ['next/*', "import Link from 'next/link'\n\nexport const NextLink = Link\n"],
    ['next', "import type { Metadata } from 'next'\n\nexport type PageMetadata = Metadata\n"],
    ['coffra-logic', "export * from '@lukasbriza/coffra-logic'\n"],
    ['coffra-logic subpath', "import { money } from '@lukasbriza/coffra-logic/money'\n\nexport const share = money\n"],
    ['coffra-api', "import type { paths } from '@lukasbriza/coffra-api'\n\nexport type Paths = paths\n"],
    ['MUI', "import { Box } from '@mui/material'\n\nexport const Frame = Box\n"],
    ['Emotion', "import styled from '@emotion/styled'\n\nexport const Frame = styled.div\n"],
  ])(
    'rejects an import of %s',
    async (_, code) => {
      expect(await lintComponent(code)).toContain('no-restricted-imports')
    },
    LINT_TIMEOUT,
  )

  it(
    'rejects formatting with Intl',
    async () => {
      expect(await lintComponent("export const format = new Intl.NumberFormat('cs-CZ').format\n")).toContain(
        'no-restricted-globals',
      )
    },
    LINT_TIMEOUT,
  )

  it(
    'rejects formatting with toLocaleString',
    async () => {
      expect(await lintComponent("export const format = (value: number) => value.toLocaleString('cs-CZ')\n")).toContain(
        'no-restricted-properties',
      )
    },
    LINT_TIMEOUT,
  )

  it(
    'accepts a component styled by a CSS module',
    async () => {
      expect(await lintComponent(readFileSync(COMPONENT_FILE, 'utf8'))).toEqual([])
    },
    LINT_TIMEOUT,
  )
})
