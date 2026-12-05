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

  it('prints a share in English', () => {
    expect(formatPercent('en', 509)).toBe('50.9%')
  })
})
