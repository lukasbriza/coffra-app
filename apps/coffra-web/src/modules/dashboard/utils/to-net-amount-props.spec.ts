import { buildDashboardView, type Dashboard } from '@lukasbriza/coffra-logic'
import { describe, expect, it } from 'vitest'

import { dashboardAnswer } from '@/lib/api/dashboard-answer.fixture'

import { toNetAmountProps } from './to-net-amount-props'

const netAmountProps = (dashboard: Dashboard, currency: string) => {
  const view = buildDashboardView(dashboard, { currency })

  if (view.kind === 'empty') {
    throw new Error('the fixture has no totals')
  }

  return toNetAmountProps(view, 'cs')
}

describe('toNetAmountProps', () => {
  it('signs a net above zero and marks it positive', () => {
    expect(netAmountProps(dashboardAnswer, 'CZK')).toEqual({
      children: '+158 842,00 Kč',
      tone: 'positive',
      surface: 'band',
    })
  })

  it('marks a net below zero as negative', () => {
    expect(netAmountProps(dashboardAnswer, 'EUR')).toEqual({ children: '-120,00 €', tone: 'negative', surface: 'band' })
  })

  it('leaves a net of zero plain', () => {
    const [czk] = dashboardAnswer.currencies
    const even = { ...dashboardAnswer, currencies: [{ ...czk, expense: czk.income, net: '0.0000' }] }

    expect(netAmountProps(even, 'CZK')).toEqual({ children: '0,00 Kč', tone: 'plain', surface: 'band' })
  })
})
