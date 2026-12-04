import { describe, expect, it } from 'vitest'

import { formatMonth } from './format-month'

const MONTHS = ['2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11']

describe('formatMonth', () => {
  it('prints a month with its year by default', () => {
    expect(formatMonth('cs', '2026-11')).toBe('listopad 2026')
  })

  it('prints the names of the months', () => {
    expect(MONTHS.map((month) => formatMonth('cs', month, 'name'))).toEqual([
      'červen',
      'červenec',
      'srpen',
      'září',
      'říjen',
      'listopad',
    ])
  })

  it('prints the short names of the months', () => {
    expect(MONTHS.map((month) => formatMonth('cs', month, 'short'))).toEqual(['čvn', 'čvc', 'srp', 'zář', 'říj', 'lis'])
  })

  it.each([
    ['long', 'November 2026'],
    ['name', 'November'],
    ['short', 'Nov'],
  ] as const)('prints the %s style in English', (style, text) => {
    expect(formatMonth('en', '2026-11', style)).toBe(text)
  })
})
