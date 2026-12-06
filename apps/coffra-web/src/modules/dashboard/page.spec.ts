// @vitest-environment jsdom
import type { Dashboard, Period } from '@lukasbriza/coffra-logic'
import { render, screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'
import type { WebSearchPageProps } from '@/shared/types'

import { DashboardPage } from './page'

const { loadDashboard, query } = vi.hoisted(() => ({
  loadDashboard: vi.fn<(period: Period) => Promise<Dashboard>>(),
  query: { current: new URLSearchParams() },
}))

vi.mock('@/lib/api', () => ({ loadDashboard }))
vi.mock('@/i18n/server', () => ({ getScopedI18n: () => Promise.resolve((key: string) => key) }))
vi.mock('next/navigation', () => ({
  usePathname: () => '/cs',
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => query.current,
}))

// `NextPage` also allows a class, so the type of the page cannot be called.
const callPage = DashboardPage as (props: WebSearchPageProps) => Promise<ReactElement>

/**
 * Opens the dashboard the way Next does: the server gets the parsed query, the client the URL.
 *
 * @param search - the query of the URL
 */
const openPage = async (search = '') => {
  query.current = new URLSearchParams(search)
  const searchParams: Record<string, string | string[]> = {}
  for (const name of query.current.keys()) {
    const values = query.current.getAll(name)
    searchParams[name] = values.length === 1 ? values[0] : values
  }

  const page = await callPage({
    params: Promise.resolve({ locale: 'cs' }),
    searchParams: Promise.resolve(searchParams),
  })
  render(page)
}

const getSwitch = (name: string) => screen.getByRole('group', { name })

const getPressed = (name: string) => within(getSwitch(name)).getByRole('button', { pressed: true })

describe('DashboardPage', () => {
  beforeEach(() => {
    loadDashboard.mockReset()
    loadDashboard.mockResolvedValue(dashboardAnswer)
  })

  it.each([
    ['', '6m'],
    ['period=2y', '6m'],
    ['period=3m&period=1y', '6m'],
    ['period=3m', '3m'],
    ['period=1y', '1y'],
  ])('loads the data once for the period of "%s": %s', async (search, period) => {
    await openPage(search)

    expect(loadDashboard).toHaveBeenCalledExactlyOnceWith(period)
  })

  // `getByText` reads the no-break spaces of the format as plain ones.
  it.each([
    ['', '+158 842,00', 'Kč', '€'],
    ['currency=XXX', '+158 842,00', 'Kč', '€'],
    ['currency=eur', '+158 842,00', 'Kč', '€'],
    ['currency=EUR', '-120,00', '€', 'Kč'],
  ])('shows only the currency of "%s": %s %s', async (search, net, unit, other) => {
    await openPage(search)

    expect(screen.getByText(net)).toBeInTheDocument()
    expect(screen.getByText(unit)).toBeInTheDocument()
    expect(screen.queryByText(new RegExp(other))).not.toBeInTheDocument()
    // The verdict, the trend and the two lists.
    expect(screen.getAllByRole('region')).toHaveLength(4)
  })

  it('answers in words with the terms behind the net', async () => {
    await openPage()

    const verdict = screen.getByRole('region', { name: 'verdict.positive' })

    expect(verdict).toHaveTextContent('verdict.net')
    expect(verdict).toHaveTextContent('312 000,00 Kč')
    expect(verdict).toHaveTextContent('153 158,00 Kč')
    expect(verdict).toHaveTextContent('50,9 %')
  })

  it.each([
    ['', 'Bydlení', 'Cestování'],
    ['currency=EUR', 'Cestování', 'Bydlení'],
  ])('splits expense and then income of "%s" into rings', async (search, category, other) => {
    await openPage(search)

    const [expense, income, ...rest] = screen.getAllByRole('article')

    expect(rest).toEqual([])
    expect(expense).toHaveAccessibleName('ring.title.expense')
    expect(expense).toHaveTextContent(category)
    expect(income).toHaveAccessibleName('ring.title.income')
    expect(screen.queryByText(other)).not.toBeInTheDocument()
  })

  it('draws no ring for a side without an amount', async () => {
    await openPage('currency=EUR')

    const [expense, income] = screen.getAllByRole('article')

    expect(within(expense).getByRole('img')).toBeInTheDocument()
    expect(within(income).queryByRole('img')).not.toBeInTheDocument()
    expect(income).toHaveTextContent('ring.empty.income')
  })

  it.each([
    ['', 'CZK', '30 878,00 Kč'],
    ['currency=EUR', 'EUR', '-120,00 €'],
  ])('shows below the band the months of "%s": %s', async (search, currency, figure) => {
    await openPage(search)

    const trend = within(screen.getByRole('main')).getByRole('region', { name: 'trend.title' })
    const months = within(trend).getAllByRole('button')

    expect(months).toHaveLength(6)
    expect(months[5]).toHaveTextContent(figure)
    expect(within(trend).getByRole('img')).toHaveAccessibleName('trend.label')
    expect(trend).toHaveTextContent(currency === 'CZK' ? 'Kč' : '€')
  })

  it.each([
    ['', 'Mzda', 'Bydlení'],
    ['currency=EUR', 'ring.empty.income', 'Cestování'],
  ])('lists the categories of "%s" after the trend, income first', async (search, income, expense) => {
    await openPage(search)

    const [trend, incomeList, expenseList, ...rest] = within(screen.getByRole('main')).getAllByRole('region')

    expect(rest).toEqual([])
    expect(trend).toHaveAccessibleName('trend.title')
    expect(incomeList).toHaveAccessibleName('list.title.income')
    expect(incomeList).toHaveTextContent(income)
    expect(expenseList).toHaveAccessibleName('list.title.expense')
    expect(expenseList).toHaveTextContent(expense)
  })

  it.each([
    ['', 'CZK', 'period.6m'],
    ['currency=EUR&period=3m', 'EUR', 'period.3m'],
    ['currency=XXX&period=2y', 'CZK', 'period.6m'],
    ['currency=eur&period=1y', 'CZK', 'period.1y'],
    ['period=3m&period=1y', 'CZK', 'period.6m'],
  ])('presses the segments of "%s": %s, %s', async (search, currency, period) => {
    await openPage(search)

    expect(getPressed('controls.currency')).toHaveTextContent(currency)
    expect(getPressed('controls.period')).toHaveTextContent(period)
  })

  it('keeps the currency switch with a single currency', async () => {
    loadDashboard.mockResolvedValue({ ...dashboardAnswer, currencies: dashboardAnswer.currencies.slice(0, 1) })

    await openPage()

    expect(within(getSwitch('controls.currency')).getAllByRole('button')).toHaveLength(1)
  })

  it('puts the title and the primary action above the main content', async () => {
    await openPage()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
    expect(screen.getByText('window')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'addTransaction' })).toHaveAttribute('aria-disabled', 'true')
    expect(screen.getByRole('main')).not.toHaveTextContent('addTransaction')
  })

  it('shows the window and no amount when no currency has a transaction', async () => {
    loadDashboard.mockResolvedValue({ ...dashboardAnswer, currencies: [] })

    await openPage()

    expect(screen.getByText('window')).toBeInTheDocument()
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent(/^$/)
    expect(screen.queryByText(/Kč|€/)).not.toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'controls.currency' })).not.toBeInTheDocument()
    expect(getSwitch('controls.period')).toBeInTheDocument()
  })
})
