import { describe, expect, it } from 'vitest'

import { formatAmount, parseAmount } from '../../src'

describe('formatAmount', () => {
  it.each([
    [0n, '0.0000'],
    [1n, '0.0001'],
    [-5000n, '-0.5000'],
    [10_000n, '1.0000'],
    [-1_588_420_000n, '-158842.0000'],
  ])('writes %s as %s', (amount, expected) => {
    expect(formatAmount(amount)).toBe(expected)
  })

  it.each(['1234567890123456789012345.6789', '-1234567890123456789012345.6789'])(
    'returns %s unchanged after reading it',
    (value) => {
      expect(formatAmount(parseAmount(value))).toBe(value)
    },
  )
})
