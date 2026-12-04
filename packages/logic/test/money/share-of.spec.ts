import { describe, expect, it } from 'vitest'

import { shareOf } from '../../src'

describe('shareOf', () => {
  it.each([
    ['the whole', 7n, 7n, 1000],
    ['nothing', 0n, 7n, 0],
    ['a third', 1n, 3n, 333],
    ['exactly half of a tenth, up', 5n, 10_000n, 1],
    ['just under half of a tenth, down', 49_999n, 100_000_000n, 0],
    ['half of a tenth of an odd total, up', 1225n, 10_000n, 123],
    ['a negative half, by its size', -1225n, 10_000n, -123],
    ['more than the whole', 15n, 10n, 1500],
  ])('gives the share of %s', (_, part, total, expected) => {
    expect(shareOf(part, total)).toBe(expected)
  })

  it('never returns a negative zero', () => {
    expect(Object.is(shareOf(-4n, 10_000n), 0)).toBe(true)
  })

  it('rejects a total of zero', () => {
    expect(() => shareOf(1n, 0n)).toThrow(RangeError)
  })
})
