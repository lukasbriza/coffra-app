import { describe, expect, it } from 'vitest'

import { addAmounts } from '../../src'

describe('addAmounts', () => {
  it.each([
    ['nothing', [], 0n],
    ['positive and negative amounts', [10n, -4n, 1n], 7n],
    ['amounts longer than 20 digits', [10n ** 25n, 1n], 10_000_000_000_000_000_000_000_001n],
  ])('adds %s', (_, amounts, expected) => {
    expect(addAmounts(amounts)).toBe(expected)
  })
})
