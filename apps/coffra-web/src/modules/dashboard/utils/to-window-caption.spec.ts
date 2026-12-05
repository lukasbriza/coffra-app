import { describe, expect, it } from 'vitest'

import { translateDashboard } from '@/mocks/dashboard-translate.fixture'

import { toWindowCaption } from './to-window-caption'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string) => text.replaceAll(/\s/g, ' ')

describe('toWindowCaption', () => {
  it.each([
    ['cs', '2026-06-01', '2026-11-30', '1. 6. – 30. 11. 2026 · listopad včetně plánovaných plateb'],
    ['cs', '2025-12-01', '2026-11-30', '1. 12. 2025 – 30. 11. 2026 · listopad včetně plánovaných plateb'],
    ['en', '2026-06-01', '2026-11-30', '1 Jun – 30 Nov 2026 · November includes planned payments'],
  ] as const)('words the window in %s: %s to %s', (locale, from, to, caption) => {
    expect(plain(toWindowCaption({ from, to }, locale, translateDashboard(locale)))).toBe(caption)
  })
})
