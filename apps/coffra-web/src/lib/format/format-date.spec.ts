import { describe, expect, it } from 'vitest'

import { formatDate } from './format-date'

describe('formatDate', () => {
  it.each([
    ['cs', '2026-11-21', '21. 11. 2026'],
    ['cs', '2026-01-01', '1. 1. 2026'],
    ['en', '2026-11-21', '21 Nov 2026'],
  ] as const)('prints the %s day %s', (locale, date, text) => {
    expect(formatDate(locale, date)).toBe(text)
  })
})
