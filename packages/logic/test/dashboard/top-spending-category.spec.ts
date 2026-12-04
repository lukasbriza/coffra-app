import { describe, expect, it } from 'vitest'

import { topSpendingCategory } from '../../src'

import { briefTotals } from './brief-totals'
import { spendingTotals } from './spending-totals'

describe('topSpendingCategory', () => {
  it('finds the largest expense of the brief', () => {
    expect(topSpendingCategory(briefTotals)).toEqual({
      kind: 'category',
      categoryId: 'housing',
      name: 'Bydlení',
      amount: '100800.0000',
      share: 658,
    })
  })

  it('counts the row without a category', () => {
    const totals = spendingTotals([
      ['A', '1.0000'],
      [null, '3.0000'],
    ])
    expect(topSpendingCategory(totals)).toEqual({ kind: 'uncategorized', amount: '3.0000', share: 750 })
  })

  it('takes the first of two equal categories', () => {
    const totals = spendingTotals([
      ['A', '1.0000'],
      ['B', '1.0000'],
    ])
    expect(topSpendingCategory(totals)).toMatchObject({ name: 'A' })
  })

  it('is null when nothing was spent', () => {
    expect(topSpendingCategory(spendingTotals([]))).toBeNull()
  })
})
