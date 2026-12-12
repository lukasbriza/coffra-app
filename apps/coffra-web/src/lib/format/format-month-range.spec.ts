import { describe, expect, it } from 'vitest'

import { formatMonthRange } from './format-month-range'

describe('formatMonthRange', () => {
  it.each([
    ['cs', '2026-06', '2026-11', 'červen – listopad 2026'],
    ['cs', '2025-12', '2026-11', 'prosinec 2025 – listopad 2026'],
    ['en', '2026-06', '2026-11', 'June – November 2026'],
    ['en', '2025-12', '2026-11', 'December 2025 – November 2026'],
  ] as const)('prints the %s window from %s to %s', (locale, from, to, text) => {
    expect(formatMonthRange(locale, from, to)).toBe(text)
  })
})
