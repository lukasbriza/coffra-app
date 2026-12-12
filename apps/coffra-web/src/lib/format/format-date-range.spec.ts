import { describe, expect, it } from 'vitest'

import { formatDateRange } from './format-date-range'

describe('formatDateRange', () => {
  it.each([
    ['cs', '2026-06-01', '2026-11-30', '1. 6. – 30. 11. 2026'],
    ['cs', '2025-12-01', '2026-11-30', '1. 12. 2025 – 30. 11. 2026'],
    ['en', '2026-06-01', '2026-11-30', '1 Jun – 30 Nov 2026'],
    ['en', '2025-12-01', '2026-11-30', '1 Dec 2025 – 30 Nov 2026'],
  ] as const)('prints the %s window from %s to %s', (locale, from, to, text) => {
    expect(formatDateRange(locale, from, to)).toBe(text)
  })
})
