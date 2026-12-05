import { describe, expect, it } from 'vitest'

import { translateDashboard } from '@/mocks/dashboard-translate.fixture'
import { czkView, totalsView } from '@/mocks/totals-view.fixture'

import { toVerdictProps } from './to-verdict-props'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string) => text.replaceAll(/\s/g, ' ')

const t = translateDashboard('cs')

describe('toVerdictProps', () => {
  it.each([
    ['312000.0000', '153158.0000', '158842.0000', 'Vydělali jste víc, než jste utratili', '+158 842,00', 'positive'],
    ['100.0000', '12500.0000', '-12400.0000', 'Utratili jste víc, než jste vydělali', '-12 400,00', 'negative'],
    ['100.0000', '100.0000', '0.0000', 'Utratili jste přesně tolik, kolik jste vydělali', '0,00', 'plain'],
  ])('answers for income %s and expense %s', (income, expense, net, text, value, tone) => {
    const props = toVerdictProps(czkView(income, expense, net), 'cs', t)

    expect(props.text).toBe(text)
    expect(plain(props.amount.value)).toBe(value)
    expect(props.amount).toMatchObject({ unit: 'Kč', tone })
  })

  it('names the period and the window of the net', () => {
    const props = toVerdictProps(totalsView('CZK'), 'cs', t)

    expect(plain(props.caption)).toBe('Rozdíl za 6 měsíců, 1. 6. – 30. 11. 2026')
  })
})
