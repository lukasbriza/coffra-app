import { describe, expect, it } from 'vitest'

import { pickCurrency } from '../../src'

const CZK = { currency: 'CZK' }
const EUR = { currency: 'EUR' }

describe('pickCurrency', () => {
  it.each([CZK, EUR])('picks the requested $currency', (entry) => {
    expect(pickCurrency([CZK, EUR], entry.currency)).toBe(entry)
  })

  it.each([
    ['undefined', undefined],
    ['null', null],
    ['an empty string', ''],
    ['an unknown currency', 'USD'],
    ['a different case', 'eur'],
    ['an array', ['EUR']],
  ])('falls back to the first currency for %s', (_, requested) => {
    expect(pickCurrency([CZK, EUR], requested)).toBe(CZK)
  })

  it('is undefined when there is no currency', () => {
    const currencies: (typeof CZK)[] = []
    expect(pickCurrency(currencies, 'CZK')).toBeUndefined()
  })
})
