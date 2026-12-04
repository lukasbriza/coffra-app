import { describe, expect, it } from 'vitest'

import { categoryShares } from '../../src'

import { briefTotals } from './brief-totals'
import { spendingTotals } from './spending-totals'

describe('categoryShares', () => {
  it('lists the expense of the brief, the row without a category last', () => {
    const rows = categoryShares(briefTotals, 'expense').map((row) => [
      row.kind === 'category' ? row.name : row.kind,
      row.amount,
      row.slice,
      row.shareOfSide,
      row.shareOfIncome,
    ])
    expect(rows).toEqual([
      ['Bydlení', '100800.0000', 1, 658, 323],
      ['Jídlo', '31300.0000', 2, 204, 100],
      ['Doprava', '11700.0000', 3, 76, 38],
      ['Zábava', '5050.0000', 4, 33, 16],
      ['Předplatná', '1968.0000', 5, 13, 6],
      ['Zdraví', '840.0000', null, 5, 3],
      ['uncategorized', '1500.0000', null, 10, 5],
    ])
  })

  it('lists the income of the brief', () => {
    expect(categoryShares(briefTotals, 'income')).toEqual([
      {
        kind: 'category',
        categoryId: 'salary',
        name: 'Mzda',
        amount: '312000.0000',
        slice: 1,
        shareOfSide: 1000,
        shareOfIncome: 1000,
      },
    ])
  })

  it('keeps the ring place of the row without a category and has no share of a zero income', () => {
    const totals = spendingTotals([
      ['A', '1.0000'],
      [null, '3.0000'],
    ])
    expect(categoryShares(totals, 'expense')).toEqual([
      {
        kind: 'category',
        categoryId: 'A',
        name: 'A',
        amount: '1.0000',
        slice: 2,
        shareOfSide: 250,
        shareOfIncome: null,
      },
      { kind: 'uncategorized', amount: '3.0000', slice: 1, shareOfSide: 750, shareOfIncome: null },
    ])
  })

  it('survives JSON', () => {
    const shares = categoryShares(briefTotals, 'expense')
    const json = JSON.stringify(shares)
    expect(JSON.parse(json)).toStrictEqual(shares)
  })
})
