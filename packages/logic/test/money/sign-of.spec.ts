import { describe, expect, it } from 'vitest'

import { signOf } from '../../src'

describe('signOf', () => {
  it.each([
    [1n, 'positive'],
    [-1n, 'negative'],
    [0n, 'zero'],
  ])('reads %s as %s', (amount, expected) => {
    expect(signOf(amount)).toBe(expected)
  })
})
