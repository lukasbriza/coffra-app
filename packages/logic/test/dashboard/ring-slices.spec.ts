import { describe, expect, it } from 'vitest'

import { ringSlices } from '../../src'

import { briefTotals } from './brief-totals'
import { spendingTotals } from './spending-totals'

describe('ringSlices', () => {
  it('splits the expense of the brief into five categories and the rest', () => {
    expect(ringSlices(briefTotals, 'expense')).toEqual([
      { kind: 'category', categoryId: 'housing', name: 'Bydlení', amount: '100800.0000', share: 658 },
      { kind: 'category', categoryId: 'food', name: 'Jídlo', amount: '31300.0000', share: 204 },
      { kind: 'category', categoryId: 'transport', name: 'Doprava', amount: '11700.0000', share: 76 },
      { kind: 'category', categoryId: 'fun', name: 'Zábava', amount: '5050.0000', share: 33 },
      { kind: 'category', categoryId: 'subscriptions', name: 'Předplatná', amount: '1968.0000', share: 13 },
      { kind: 'other', count: 2, amount: '2340.0000', share: 15 },
    ])
  })

  it('makes the income of the brief a single slice', () => {
    expect(ringSlices(briefTotals, 'income')).toEqual([
      { kind: 'category', categoryId: 'salary', name: 'Mzda', amount: '312000.0000', share: 1000 },
    ])
  })

  it('is empty for a side without an amount', () => {
    expect(ringSlices(spendingTotals([['A', '1.0000']]), 'income')).toEqual([])
  })

  it('has no other slice for exactly five categories', () => {
    const totals = spendingTotals(['A', 'B', 'C', 'D', 'E'].map((name) => [name, '1.0000'] as const))
    expect(ringSlices(totals, 'expense').map(({ kind }) => kind)).toEqual(Array.from({ length: 5 }, () => 'category'))
  })

  it('folds the sixth category even when it is the only one left', () => {
    const totals = spendingTotals(['A', 'B', 'C', 'D', 'E', 'F'].map((name) => [name, '1.0000'] as const))
    expect(ringSlices(totals, 'expense').at(-1)).toEqual({ kind: 'other', count: 1, amount: '1.0000', share: 167 })
  })

  it('ranks the row without a category like any other', () => {
    const totals = spendingTotals([
      ['A', '3.0000'],
      ['B', '1.0000'],
      [null, '2.0000'],
    ])
    expect(ringSlices(totals, 'expense')).toEqual([
      { kind: 'category', categoryId: 'A', name: 'A', amount: '3.0000', share: 500 },
      { kind: 'uncategorized', amount: '2.0000', share: 333 },
      { kind: 'category', categoryId: 'B', name: 'B', amount: '1.0000', share: 167 },
    ])
  })

  it('adds the rest up exactly above 20 digits', () => {
    const large = '1000000000000000000000000.0000'
    const totals = spendingTotals([
      ...['A', 'B', 'C', 'D', 'E', 'F'].map((name) => [name, large] as const),
      ['G', '0.0001'],
    ])
    expect(ringSlices(totals, 'expense').at(-1)).toMatchObject({ count: 2, amount: '1000000000000000000000000.0001' })
  })

  it('survives JSON', () => {
    const slices = ringSlices(briefTotals, 'expense')
    const json = JSON.stringify(slices)
    expect(JSON.parse(json)).toStrictEqual(slices)
  })
})
