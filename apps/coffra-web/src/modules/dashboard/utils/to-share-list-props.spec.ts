import type { Dashboard } from '@lukasbriza/coffra-logic'
import { describe, expect, it } from 'vitest'

import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'
import { translateDashboard } from '@/mocks/dashboard-translate.fixture'
import { totalsView } from '@/mocks/totals-view.fixture'

import { toShareListProps } from './to-share-list-props'

// The formats print no-break spaces; the expected texts are written with plain ones.
const plain = (text: string) => text.replaceAll(/\s/g, ' ')

const t = translateDashboard('cs')

const rowsOf = (...parameters: Parameters<typeof toShareListProps>) =>
  toShareListProps(...parameters).rows.map(({ id, color, name, amount, fill, shares }) => [
    id,
    color,
    name,
    plain(amount),
    fill,
    plain(shares),
  ])

/** Expenses where the transactions without a category are the second largest. */
const largeUncategorized: Dashboard = {
  ...dashboardAnswer,
  currencies: [
    {
      ...dashboardAnswer.currencies[0],
      income: '0.0000',
      expense: '300.0000',
      categories: [
        { categoryId: 'food', name: 'Jídlo', income: '0.0000', expense: '200.0000', net: '-200.0000' },
        { categoryId: null, name: null, income: '0.0000', expense: '100.0000', net: '-100.0000' },
      ],
    },
  ],
}

describe('toShareListProps', () => {
  it('names the side, the period, the currency and what the shares are of', () => {
    const { title, caption, emptyText } = toShareListProps(totalsView('CZK'), 'expense', 'cs', t)

    expect({ title, caption, emptyText }).toEqual({
      title: 'Kategorie výdajů',
      caption: 'za 6 měsíců, CZK, podíl na výdajích a na příjmech',
      emptyText: 'Žádné výdaje',
    })
  })

  it('lists every expense of the brief, in the colour of its slice and the row without a category last', () => {
    expect(rowsOf(totalsView('CZK'), 'expense', 'cs', t)).toEqual([
      ['housing', 1, 'Bydlení', '100 800,00 Kč', '65.8%', '65,8 % výdajů · 32,3 % příjmů'],
      ['food', 2, 'Jídlo', '31 300,00 Kč', '20.4%', '20,4 % výdajů · 10,0 % příjmů'],
      ['transport', 3, 'Doprava', '11 700,00 Kč', '7.6%', '7,6 % výdajů · 3,8 % příjmů'],
      ['fun', 4, 'Zábava', '5 050,00 Kč', '3.3%', '3,3 % výdajů · 1,6 % příjmů'],
      ['subscriptions', 5, 'Předplatná', '1 968,00 Kč', '1.3%', '1,3 % výdajů · 0,6 % příjmů'],
      ['health', 'other', 'Zdraví', '840,00 Kč', '0.5%', '0,5 % výdajů · 0,3 % příjmů'],
      ['uncategorized', 'other', 'Bez kategorie', '1 500,00 Kč', '1%', '1,0 % výdajů · 0,5 % příjmů'],
    ])
  })

  it('shows an income by its share of the income alone', () => {
    expect(toShareListProps(totalsView('CZK'), 'income', 'cs', t).caption).toBe('za 6 měsíců, CZK, podíl na příjmech')
    expect(rowsOf(totalsView('CZK'), 'income', 'cs', t)).toEqual([
      ['salary', 1, 'Mzda', '312 000,00 Kč', '100%', '100,0 % příjmů'],
    ])
  })

  it('says nothing of the income when there is none', () => {
    const view = totalsView('EUR')

    expect(toShareListProps(view, 'expense', 'cs', t).caption).toBe('za 6 měsíců, EUR, podíl na výdajích')
    expect(rowsOf(view, 'expense', 'cs', t)).toEqual([['travel', 1, 'Cestování', '120,00 €', '100%', '100,0 % výdajů']])
  })

  it('has no row for a side without an amount', () => {
    const { rows, emptyText, caption } = toShareListProps(totalsView('EUR'), 'income', 'cs', t)

    expect({ rows, emptyText, caption }).toEqual({
      rows: [],
      emptyText: 'Žádné příjmy',
      caption: 'za 6 měsíců, EUR, podíl na příjmech',
    })
  })

  it('marks the row without a category and keeps the colour of its rank', () => {
    const { rows } = toShareListProps(totalsView('CZK', largeUncategorized), 'expense', 'cs', t)

    expect(rows.map(({ id, color, uncategorized }) => [id, color, uncategorized])).toEqual([
      ['food', 1, false],
      ['uncategorized', 2, true],
    ])
  })

  it('words the list in English', () => {
    const { title, rows } = toShareListProps(totalsView('CZK'), 'expense', 'en', translateDashboard('en'))

    expect(title).toBe('Expense categories')
    expect(plain(rows[0].shares)).toBe('65.8% of expenses · 32.3% of income')
    expect(rows.at(-1)?.name).toBe('Uncategorized')
  })

  it.each(['cs', 'en'] as const)('lets the shares break only after the separator in %s', (locale) => {
    const { rows } = toShareListProps(totalsView('CZK'), 'expense', locale, translateDashboard(locale))

    for (const { shares } of rows) {
      // The one plain space is the one after the dot: the line breaks there, never inside a share.
      expect(shares.match(/ /g)).toHaveLength(1)
      expect(shares).toContain(' · ')
    }
  })
})
