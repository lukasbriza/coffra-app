import { describe, expect, it } from 'vitest'

import { translateDashboard } from '@/mocks/dashboard-translate.fixture'
import { czkView, totalsView } from '@/mocks/totals-view.fixture'

import { toSumProps } from './to-sum-props'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string | null) => text?.replaceAll(/\s/g, ' ') ?? null

const t = translateDashboard('cs')

describe('toSumProps', () => {
  it('gives every term its currency and its period', () => {
    const { income, expense, investable } = toSumProps(totalsView('CZK'), 'cs', t)

    expect({ ...income, value: plain(income.value) }).toEqual({
      name: 'Příjmy',
      caption: 'za 6 měsíců',
      value: '312 000,00 Kč',
    })
    expect({ ...expense, value: plain(expense.value) }).toEqual({
      name: 'Výdaje',
      caption: 'za 6 měsíců',
      value: '153 158,00 Kč',
    })
    expect({ ...investable, value: plain(investable.value) }).toEqual({
      name: 'Lze investovat',
      caption: 'z příjmů za 6 měsíců',
      value: '50,9 %',
    })
  })

  it('prints the amounts in the currency of the view', () => {
    expect(plain(toSumProps(totalsView('EUR'), 'cs', t).expense.value)).toBe('120,00 €')
  })

  it('has no share without income', () => {
    expect(toSumProps(totalsView('EUR'), 'cs', t).investable.value).toBeNull()
  })

  it('prints a negative share when more was spent than earned', () => {
    const view = czkView('1000.0000', '1120.0000', '-120.0000')

    expect(plain(toSumProps(view, 'cs', t).investable.value)).toBe('-12,0 %')
  })
})
