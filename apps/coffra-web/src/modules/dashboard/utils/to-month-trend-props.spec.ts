import type { Dashboard } from '@lukasbriza/coffra-logic'
import { describe, expect, it } from 'vitest'

import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'
import { translateDashboard } from '@/mocks/dashboard-translate.fixture'
import { totalsView } from '@/mocks/totals-view.fixture'

import { toMonthTrendProps } from './to-month-trend-props'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string) => text.replaceAll(/\s/g, ' ')

const t = translateDashboard('cs')

const trendOf = (...parameters: Parameters<typeof toMonthTrendProps>) => toMonthTrendProps(...parameters)

const figuresOf = ({ chart }: ReturnType<typeof toMonthTrendProps>) =>
  chart.months.map(({ short, name, income, expense, net }) => [
    short,
    name,
    plain(income),
    plain(expense),
    plain(net.value),
    net.tone,
  ])

/** A year that starts in December, with a month that earned exactly what it spent. */
const acrossYears: Dashboard = {
  ...dashboardAnswer,
  period: '1y',
  from: '2025-12-01',
  to: '2026-11-30',
  currencies: [
    {
      ...dashboardAnswer.currencies[0],
      trend: [
        { month: '2025-12', income: '100.0000', expense: '100.0000', net: '0.0000' },
        ...dashboardAnswer.currencies[0].trend,
      ],
    },
  ],
}

describe('toMonthTrendProps', () => {
  it('names the card, its months and currency and the marks of the chart', () => {
    const { title, caption, names, note } = trendOf(totalsView('CZK'), 'cs', t)

    expect({ title, caption, names, note: plain(note) }).toEqual({
      title: 'Po měsících',
      caption: 'červen – listopad 2026, CZK za měsíc',
      names: { income: 'Příjmy', expense: 'Výdaje', net: 'Rozdíl' },
      note: 'Součty zahrnují i plánované platby do 30. 11. 2026.',
    })
  })

  it('labels the axis of the brief without decimals', () => {
    const { chart } = trendOf(totalsView('CZK'), 'cs', t)

    expect(chart.axis.map((label) => plain(label))).toEqual(['60 000 Kč', '40 000 Kč', '20 000 Kč', '0 Kč'])
  })

  it('words every month with its figures', () => {
    expect(figuresOf(trendOf(totalsView('CZK'), 'cs', t)).at(-1)).toEqual([
      'lis',
      'listopad 2026',
      '52 000,00 Kč',
      '30 878,00 Kč',
      '+21 122,00 Kč',
      'positive',
    ])
  })

  it('draws the lines across the whole view box', () => {
    const { chart } = trendOf(totalsView('CZK'), 'cs', t)

    // The income of the brief is the same every month: 52 000 on an axis up to 60 000.
    expect(chart.income.line).toMatch(/^M0,26\.66/)
    expect(chart.income.line).toContain('600,26.66')
    expect(chart.expense.line).toMatch(/^M0,115\.3/)
  })

  it('lists the months in the accessible name, with the word for the gap', () => {
    const label = plain(trendOf(totalsView('CZK'), 'cs', t).chart.label)

    expect(label).toMatch(
      /^Příjmy, výdaje a rozdíl po měsících, CZK: červen 52 000,00 Kč \/ 25 398,00 Kč \/ \+26 602,00 Kč; /,
    )
    expect(label).toMatch(/; listopad 52 000,00 Kč \/ 30 878,00 Kč \/ \+21 122,00 Kč$/)
  })

  it('keeps a month of zeros and colours a month that spent more', () => {
    const months = figuresOf(trendOf(totalsView('EUR'), 'cs', t))

    expect(months).toHaveLength(6)
    expect(months[0].slice(2)).toEqual(['0,00 €', '0,00 €', '0,00 €', 'plain'])
    expect(months[5].slice(2)).toEqual(['0,00 €', '120,00 €', '-120,00 €', 'negative'])
  })

  it('names both years of a window that crosses one', () => {
    const trend = trendOf(totalsView('CZK', acrossYears), 'cs', t)

    expect(trend.caption).toBe('prosinec 2025 – listopad 2026, CZK za měsíc')
    expect(figuresOf(trend)[0]).toEqual(['pro', 'prosinec 2025', '100,00 Kč', '100,00 Kč', '0,00 Kč', 'plain'])
  })

  it('words the card in English', () => {
    const { title, names, chart } = trendOf(totalsView('CZK'), 'en', translateDashboard('en'))

    expect(title).toBe('By month')
    expect(names).toEqual({ income: 'Income', expense: 'Expenses', net: 'Net' })
    expect(chart.months[0].short).toBe('Jun')
    expect(chart.label).toContain('June ')
  })
})
