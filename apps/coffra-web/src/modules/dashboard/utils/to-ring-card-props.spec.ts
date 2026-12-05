import type { Dashboard } from '@lukasbriza/coffra-logic'
import { describe, expect, it } from 'vitest'

import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'
import { translateDashboard } from '@/mocks/dashboard-translate.fixture'
import { totalsView } from '@/mocks/totals-view.fixture'

import { toRingCardProps } from './to-ring-card-props'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string) => text.replaceAll(/\s/g, ' ')

const t = translateDashboard('cs')

const chartOf = (...parameters: Parameters<typeof toRingCardProps>) => {
  const { chart } = toRingCardProps(...parameters)

  if (chart === null) {
    throw new Error('the card has no ring')
  }

  return chart
}

/** The brief without its salary and with a large row of transactions without a category. */
const uncategorized: Dashboard = {
  ...dashboardAnswer,
  currencies: [
    {
      ...dashboardAnswer.currencies[0],
      categories: [{ categoryId: null, name: null, income: '0.0000', expense: '500.0000', net: '-500.0000' }],
      expense: '500.0000',
    },
  ],
}

describe('toRingCardProps', () => {
  it('names the side, the period, the currency and the total', () => {
    const { title, caption, total, emptyText } = toRingCardProps(totalsView('CZK'), 'expense', 'cs', t)

    expect({ title, caption, total: plain(total), emptyText }).toEqual({
      title: 'Výdaje za 6 měsíců',
      caption: 'podle kategorií, CZK',
      total: '153 158,00 Kč',
      emptyText: 'Žádné výdaje',
    })
  })

  it('gives the slices of the brief their colour by rank and the rest its own', () => {
    const { slices } = chartOf(totalsView('CZK'), 'expense', 'cs', t)

    expect(slices.map(({ id, color, name, amount, share }) => [id, color, name, plain(amount), plain(share)])).toEqual([
      ['housing', 1, 'Bydlení', '100 800,00 Kč', '65,8 %'],
      ['food', 2, 'Jídlo', '31 300,00 Kč', '20,4 %'],
      ['transport', 3, 'Doprava', '11 700,00 Kč', '7,6 %'],
      ['fun', 4, 'Zábava', '5 050,00 Kč', '3,3 %'],
      ['subscriptions', 5, 'Předplatná', '1 968,00 Kč', '1,3 %'],
      ['other', 'other', 'Ostatní (2)', '2 340,00 Kč', '1,5 %'],
    ])
  })

  it('draws a different path for every slice around the centre of the ring', () => {
    const paths = chartOf(totalsView('CZK'), 'expense', 'cs', t).slices.map(({ d }) => d)

    expect(new Set(paths).size).toBe(6)
    // The first slice starts at the top of the ring, one outer radius above its centre.
    expect(paths[0]).toMatch(/^M[\d.]+,-8[78]/)
  })

  it('writes the largest category in the centre and lists the slices in the text alternative', () => {
    const { centre, label } = chartOf(totalsView('CZK'), 'expense', 'cs', t)

    expect({ ...centre, share: plain(centre.share) }).toEqual({ name: 'Bydlení', share: '65,8 %' })
    expect(plain(label)).toBe(
      'Výdaje podle kategorií: Bydlení 65,8 %, Jídlo 20,4 %, Doprava 7,6 %, Zábava 3,3 %, Předplatná 1,3 %, Ostatní 1,5 %',
    )
  })

  it('drops the zero decimal place of a single slice in the centre and keeps it in the legend', () => {
    const { centre, label, slices } = chartOf(totalsView('CZK'), 'income', 'cs', t)

    expect(plain(centre.share)).toBe('100 %')
    expect(plain(label)).toBe('Příjmy podle kategorií: Mzda 100 %')
    expect(slices.map(({ share }) => plain(share))).toEqual(['100,0 %'])
  })

  it('has no ring for a side without an amount', () => {
    const { chart, total, emptyText } = toRingCardProps(totalsView('EUR'), 'income', 'cs', t)

    expect({ chart, total: plain(total), emptyText }).toEqual({
      chart: null,
      total: '0,00 €',
      emptyText: 'Žádné příjmy',
    })
  })

  it('words the row without a category as a slice of its own rank', () => {
    const { centre, slices } = chartOf(totalsView('CZK', uncategorized), 'expense', 'cs', t)

    expect(centre.name).toBe('Bez kategorie')
    expect(slices.map(({ id, color, name }) => [id, color, name])).toEqual([['uncategorized', 1, 'Bez kategorie']])
  })

  it('words the card in English', () => {
    const english = translateDashboard('en')
    const { title, chart } = toRingCardProps(totalsView('CZK'), 'expense', 'en', english)

    expect(title).toBe('Expenses over 6 months')
    expect(chart?.slices.at(-1)?.name).toBe('Other (2)')
  })
})
