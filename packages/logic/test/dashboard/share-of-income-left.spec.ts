import { describe, expect, it } from 'vitest'

import { shareOfIncomeLeft } from '../../src'

import { briefTotals } from './brief-totals'

describe('shareOfIncomeLeft', () => {
  it('gives 50.9 % for the totals of the brief', () => {
    expect(shareOfIncomeLeft(briefTotals)).toBe(509)
  })

  it('is negative when more was spent than earned', () => {
    expect(shareOfIncomeLeft({ income: '1000.0000', net: '-250.0000' })).toBe(-250)
  })

  it('is null without an income', () => {
    expect(shareOfIncomeLeft({ income: '0.0000', net: '-250.0000' })).toBeNull()
  })
})
