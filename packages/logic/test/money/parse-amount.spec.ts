import { describe, expect, it } from 'vitest'

import { parseAmount } from '../../src'

describe('parseAmount', () => {
  it.each([
    ['153158.0000', 1_531_580_000n],
    ['0.0001', 1n],
    ['-0.5000', -5000n],
    ['-12000.0000', -120_000_000n],
    ['0.0000', 0n],
    ['-0.0000', 0n],
    ['1234567890123456789012345.6789', 12_345_678_901_234_567_890_123_456_789n],
  ])('reads %s', (value, expected) => {
    expect(parseAmount(value)).toBe(expected)
  })

  it.each(['', '12', '1.5', '1.00000', '.5000', '1,5000', '1e3', '+1.0000', ' 1.0000', '1.0000\n', '--1.0000', 'NaN'])(
    'rejects %j',
    (value) => {
      expect(() => parseAmount(value)).toThrow(RangeError)
    },
  )
})
