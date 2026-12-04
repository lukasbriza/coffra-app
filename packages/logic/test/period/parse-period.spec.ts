import { describe, expect, expectTypeOf, it } from 'vitest'

import type { Period } from '../../src'
import { DEFAULT_PERIOD, parsePeriod, PERIODS } from '../../src'

describe('PERIODS', () => {
  it('lists every period of the API and nothing else', () => {
    expectTypeOf<(typeof PERIODS)[number]>().toEqualTypeOf<Period>()
    expect([...PERIODS]).toEqual(['3m', '6m', '1y'])
  })
})

describe('parsePeriod', () => {
  it.each(['3m', '6m', '1y'] as const)('accepts %s', (value) => {
    expect(parsePeriod(value)).toBe(value)
  })

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['an empty string', ''],
    ['an unknown period', '2y'],
    ['a different case', '3M'],
    ['a number', 3],
    ['an array', ['3m']],
  ])('falls back to the default for %s', (_, value) => {
    expect(parsePeriod(value)).toBe(DEFAULT_PERIOD)
  })
})
