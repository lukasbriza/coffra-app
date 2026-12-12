import { describe, expect, it } from 'vitest'

import { topCategory } from '../../src'

import { briefTotals } from './brief-totals'
import { spendingTotals } from './spending-totals'

describe('topCategory', () => {
  it('finds the largest expense of the brief', () => {
    expect(topCategory(briefTotals, 'expense')).toEqual({
      kind: 'category',
      categoryId: 'housing',
      name: 'Bydlení',
      amount: '100800.0000',
      share: 658,
    })
  })

  it('finds the largest income of the brief', () => {
    expect(topCategory(briefTotals, 'income')).toEqual({
      kind: 'category',
      categoryId: 'salary',
      name: 'Mzda',
      amount: '312000.0000',
      share: 1000,
    })
  })

  it('counts the row without a category', () => {
    const totals = spendingTotals([
      ['A', '1.0000'],
      [null, '3.0000'],
    ])
    expect(topCategory(totals, 'expense')).toEqual({ kind: 'uncategorized', amount: '3.0000', share: 750 })
  })

  it('takes the first of equal categories, even when the rest adds up to more', () => {
    const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
    const totals = spendingTotals(names.map((name) => [name, '1.0000'] as const))
    expect(topCategory(totals, 'expense')).toMatchObject({ name: 'A', share: 125 })
  })

  it('is null when the side has no amount', () => {
    expect(topCategory(spendingTotals([]), 'expense')).toBeNull()
  })
})
