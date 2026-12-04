import { describe, expect, it } from 'vitest'

import { compareAmounts } from '../../src'

describe('compareAmounts', () => {
  it.each([
    [1n, 2n, -1],
    [2n, 1n, 1],
    [2n, 2n, 0],
    [-2n, 1n, -1],
    [10n ** 25n, 10n ** 25n + 1n, -1],
  ])('compares %s with %s', (a, b, expected) => {
    expect(compareAmounts(a, b)).toBe(expected)
  })
})
