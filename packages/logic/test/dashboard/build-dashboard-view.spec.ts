import { describe, expect, it } from 'vitest'

import { buildDashboardView, categoryShares, ringSlices } from '../../src'

import { briefDashboard } from './brief-dashboard'
import { briefTotals } from './brief-totals'

describe('buildDashboardView', () => {
  it('builds the view of the brief', () => {
    expect(buildDashboardView(briefDashboard, { currency: 'CZK' })).toEqual({
      kind: 'totals',
      period: '6m',
      from: '2026-06-01',
      to: '2026-11-30',
      currency: 'CZK',
      currencies: ['CZK', 'EUR'],
      verdict: {
        net: '158842.0000',
        netSign: 'positive',
        income: '312000.0000',
        expense: '153158.0000',
        shareLeft: 509,
      },
      rings: {
        income: {
          slices: ringSlices(briefTotals, 'income'),
          centre: { kind: 'category', categoryId: 'salary', name: 'Mzda', amount: '312000.0000', share: 1000 },
        },
        expense: {
          slices: ringSlices(briefTotals, 'expense'),
          centre: { kind: 'category', categoryId: 'housing', name: 'Bydlení', amount: '100800.0000', share: 658 },
        },
      },
      trend: [
        { month: '2026-06', income: '52000.0000', expense: '25398.0000', net: '26602.0000', netSign: 'positive' },
        { month: '2026-07', income: '52000.0000', expense: '24338.0000', net: '27662.0000', netSign: 'positive' },
        { month: '2026-08', income: '52000.0000', expense: '23878.0000', net: '28122.0000', netSign: 'positive' },
        { month: '2026-09', income: '52000.0000', expense: '24698.0000', net: '27302.0000', netSign: 'positive' },
        { month: '2026-10', income: '52000.0000', expense: '23968.0000', net: '28032.0000', netSign: 'positive' },
        { month: '2026-11', income: '52000.0000', expense: '30878.0000', net: '21122.0000', netSign: 'positive' },
      ],
      lists: { income: categoryShares(briefTotals, 'income'), expense: categoryShares(briefTotals, 'expense') },
    })
  })

  it('lists the expense from the largest category, the row without a category last', () => {
    expect(buildDashboardView(briefDashboard)).toMatchObject({
      lists: {
        expense: [
          { name: 'Bydlení' },
          { name: 'Jídlo' },
          { name: 'Doprava' },
          { name: 'Zábava' },
          { name: 'Předplatná' },
          { name: 'Zdraví' },
          { kind: 'uncategorized' },
        ],
      },
    })
  })

  it('shows the requested currency, here one without an income', () => {
    expect(buildDashboardView(briefDashboard, { currency: 'EUR' })).toMatchObject({
      currency: 'EUR',
      currencies: ['CZK', 'EUR'],
      verdict: { net: '-120.0000', netSign: 'negative', shareLeft: null },
      rings: { income: { slices: [], centre: null }, expense: { centre: { name: 'Cestování', share: 1000 } } },
      lists: { income: [] },
    })
  })

  it('falls back to the first currency', () => {
    expect(buildDashboardView(briefDashboard, { currency: 'USD' })).toMatchObject({ currency: 'CZK' })
  })

  it('keeps the window when there is nothing to show', () => {
    expect(buildDashboardView({ ...briefDashboard, currencies: [] }, { currency: 'CZK' })).toEqual({
      kind: 'empty',
      period: '6m',
      from: '2026-06-01',
      to: '2026-11-30',
    })
  })

  it('survives JSON', () => {
    const view = buildDashboardView(briefDashboard)
    const json = JSON.stringify(view)
    expect(JSON.parse(json)).toStrictEqual(view)
  })

  it('has numbers only for shares, places and counts, never for amounts', () => {
    const numberKeys = new Set<string>()
    JSON.stringify(buildDashboardView(briefDashboard), (key, value: unknown) => {
      if (typeof value === 'number') {
        numberKeys.add(key)
      }
      return value
    })
    expect(numberKeys).toEqual(new Set(['count', 'share', 'shareLeft', 'shareOfIncome', 'shareOfSide', 'slice']))
  })
})
