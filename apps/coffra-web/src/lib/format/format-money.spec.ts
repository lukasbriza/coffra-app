import { describe, expect, it } from 'vitest'

import { formatMoney } from './format-money'

describe('formatMoney', () => {
  it.each([
    ['312000.0000', '312 000,00 Kč'],
    ['153158.0000', '153 158,00 Kč'],
    ['840.0000', '840,00 Kč'],
    ['-120.0000', '-120,00 Kč'],
    ['12345678901234567890.1200', '12 345 678 901 234 567 890,12 Kč'],
  ])('prints %s in Czech with no-break spaces', (amount, text) => {
    expect(formatMoney('cs', amount, 'CZK')).toBe(text)
  })

  it.each([
    ['158842.0000', '+158 842,00 Kč'],
    ['-120.0000', '-120,00 Kč'],
    ['0.0000', '0,00 Kč'],
    ['-0.0040', '0,00 Kč'],
  ])('signs %s when asked to', (amount, text) => {
    expect(formatMoney('cs', amount, 'CZK', { signed: true })).toBe(text)
  })

  it.each([
    ['60000.0000', '60 000 Kč'],
    ['0.0000', '0 Kč'],
    ['0.5000', '0,50 Kč'],
  ])('drops only zero decimals of %s when asked to', (amount, text) => {
    expect(formatMoney('cs', amount, 'CZK', { stripZeroDecimals: true })).toBe(text)
  })

  it('writes another currency', () => {
    expect(formatMoney('cs', '1500.5000', 'EUR')).toBe('1 500,50 €')
  })

  it.each([
    ['CZK', '312000.0000', 'CZK 312,000.00'],
    ['EUR', '-120.0000', '-€120.00'],
  ])('prints %s in English', (currency, amount, text) => {
    expect(formatMoney('en', amount, currency)).toBe(text)
  })
})
