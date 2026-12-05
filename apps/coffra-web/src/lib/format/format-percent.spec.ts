import { describe, expect, it } from 'vitest'

import { formatPercent } from './format-percent'

describe('formatPercent', () => {
  it.each([
    [509, '50,9 %'],
    [658, '65,8 %'],
    [15, '1,5 %'],
    [1000, '100,0 %'],
    [0, '0,0 %'],
    [-505, '-50,5 %'],
  ])('prints %i tenths of a percent with one decimal place', (permille, text) => {
    expect(formatPercent('cs', permille)).toBe(text)
  })

  it.each([
    [1000, '100 %'],
    [500, '50 %'],
    [658, '65,8 %'],
    [0, '0 %'],
  ])('leaves a zero decimal place of %i tenths of a percent out on request', (permille, text) => {
    expect(formatPercent('cs', permille, { trimZero: true })).toBe(text)
  })

  it('prints a share in English', () => {
    expect(formatPercent('en', 509)).toBe('50.9%')
  })
})
