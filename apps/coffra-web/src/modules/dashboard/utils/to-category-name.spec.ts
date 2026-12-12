import type { CategoryRef, OtherSlice } from '@lukasbriza/coffra-logic'
import { describe, expect, it } from 'vitest'

import cs from '@/i18n/locales/cs'

import type { DashboardTranslate } from '../types'

import { toCategoryName } from './to-category-name'

// The real function needs a request of Next; this one reads the texts of the category markers the same way.
const t = ((key: 'category.uncategorized' | 'category.otherCount', parameters?: { count: number }) => {
  const text = key === 'category.uncategorized' ? cs.dashboard.category.uncategorized : cs.dashboard.category.otherCount

  return text.replace('{count}', String(parameters?.count))
}) as DashboardTranslate

describe('toCategoryName', () => {
  it.each<[CategoryRef | OtherSlice, string]>([
    [{ kind: 'category', categoryId: 'housing', name: 'Bydlení' }, 'Bydlení'],
    [{ kind: 'uncategorized' }, 'Bez kategorie'],
    [{ kind: 'other', count: 2, amount: '2340.0000', share: 15 }, 'Ostatní (2)'],
  ])('names %o: %s', (category, name) => {
    expect(toCategoryName(category, t)).toBe(name)
  })
})
