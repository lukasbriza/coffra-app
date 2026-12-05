import { describe, expect, it } from 'vitest'

import { formatMoneyParts } from './format-money-parts'

describe('formatMoneyParts', () => {
  it('keeps the sign and the digit groups in the value', () => {
    expect(formatMoneyParts('cs', '158842.0000', 'CZK', { signed: true })).toEqual({
      value: '+158 842,00',
      unit: 'Kč',
    })
  })

  it('keeps the minus of a loss in the value', () => {
    expect(formatMoneyParts('cs', '-120.0000', 'EUR', { signed: true })).toEqual({ value: '-120,00', unit: '€' })
  })

  it('leaves out the space after a currency that comes first', () => {
    expect(formatMoneyParts('en', '-120.0000', 'CZK', { signed: true })).toEqual({ value: '-120.00', unit: 'CZK' })
  })
})
