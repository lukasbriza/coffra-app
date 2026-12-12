// @vitest-environment jsdom
import type { Dashboard, Period } from '@lukasbriza/coffra-logic'
import { render, screen, within } from '@testing-library/react'
import type { ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/lib/api/api-error'
import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'
import type { WebSearchPageProps } from '@/shared/types'

import { DashboardPage } from './page'

const { loadDashboard, query, redirect } = vi.hoisted(() => ({
  loadDashboard: vi.fn<(period: Period) => Promise<Dashboard>>(),
  query: { current: new URLSearchParams() },
  redirect: vi.fn<(path: string) => never>(),
}))

vi.mock('@/lib/api', async () => {
  const { ApiError: Refusal } = await import('@/lib/api/api-error')

  return { loadDashboard, ApiError: Refusal }
})
vi.mock('@/i18n/server', () => ({ getScopedI18n: () => Promise.resolve((key: string) => key) }))
vi.mock('@/i18n/client', () => import('@/mocks/i18n-client.fixture'))
vi.mock('next/navigation', () => ({
  redirect,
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
const getPage = async (search = '') => {
  query.current = new URLSearchParams(search)
  const searchParams: Record<string, string | string[]> = {}
  for (const name of query.current.keys()) {
    const values = query.current.getAll(name)
    searchParams[name] = values.length === 1 ? values[0] : values
  }

  return callPage({
    params: Promise.resolve({ locale: 'cs' }),
    searchParams: Promise.resolve(searchParams),
  })
}

const openPage = async (search = '') => {
  render(await getPage(search))
}

const getSwitch = (name: string) => screen.getByRole('group', { name })

const getPressed = (name: string) => within(getSwitch(name)).getByRole('button', { pressed: true })

describe('DashboardPage', () => {
  beforeEach(() => {
    loadDashboard.mockReset()
    loadDashboard.mockResolvedValue(dashboardAnswer)
    redirect.mockReset()
    redirect.mockImplementation((path) => {
      throw new Error(`NEXT_REDIRECT ${path}`)
    })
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

    // The first region of the page is the verdict in the band, the rest are the cards below it.
    const [, trend, incomeList, expenseList, ...rest] = within(screen.getByRole('main')).getAllByRole('region')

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

    // Both are in the band, not in the content below it; the band and the content are in the one main landmark.
    const band = screen.getByRole('link', { name: 'addTransaction' }).closest('[aria-busy]')
    const trend = screen.getByRole('region', { name: 'trend.title' })

    expect(band).toContainElement(screen.getByRole('heading', { level: 1 }))
    expect(band).not.toContainElement(trend)
    expect(screen.getByRole('main')).toContainElement(band as HTMLElement)
    expect(screen.getByRole('main')).toContainElement(trend)
  })

  describe('without a transaction in the window', () => {
    beforeEach(() => {
      loadDashboard.mockResolvedValue({ ...dashboardAnswer, currencies: [] })
    })

    it('tells so in a notice under the real header and shows no amount', async () => {
      await openPage()

      expect(screen.getByRole('status', { name: 'states.empty.title' })).toHaveTextContent('states.empty.text')
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
      expect(screen.queryByRole('region', { name: /^(?!states)/ })).not.toBeInTheDocument()
      expect(screen.queryByRole('article')).not.toBeInTheDocument()
      // There is nothing below the band: it is the only part of the main landmark.
      expect(screen.getByRole('main').children).toHaveLength(1)
      expect(screen.queryByText(/Kč|€/)).not.toBeInTheDocument()
    })

    it('names the window and keeps only the period control and the primary action', async () => {
      await openPage('period=3m')

      expect(screen.getByText(/2026/)).toBeInTheDocument()
      expect(screen.queryByRole('group', { name: 'controls.currency' })).not.toBeInTheDocument()
      expect(getPressed('controls.period')).toHaveTextContent('period.3m')
      expect(screen.getByRole('link', { name: 'addTransaction' })).toBeInTheDocument()
    })
  })

  describe('when the session has lapsed (401)', () => {
    beforeEach(() => {
      loadDashboard.mockRejectedValue(new ApiError('GET /api/dashboard', 401))
    })

    it('says so in an alert with the way back, under the real header', async () => {
      await openPage('period=1y')

      expect(screen.getByRole('alert', { name: 'states.expired.title' })).toHaveTextContent('states.expired.text')
      expect(screen.getByRole('link', { name: 'states.expired.action' })).toHaveAttribute('href', '/cs')
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
      expect(getPressed('controls.period')).toHaveTextContent('period.1y')
    })

    it('shows no figure, no status and nothing the server answered', async () => {
      const { container } = render(await getPage())

      expect(container).not.toHaveTextContent(/401|answered|Bearer|Kč|€/)
      expect(screen.queryByRole('group', { name: 'controls.currency' })).not.toBeInTheDocument()
    })
  })

  describe('when the API does not offer the period (400)', () => {
    it.each([
      ['period=3m', '/cs?period=6m'],
      ['period=1y&currency=EUR', '/cs?period=6m&currency=EUR'],
    ])('sends "%s" back to the default period: %s', async (search, path) => {
      loadDashboard.mockRejectedValue(new ApiError('GET /api/dashboard', 400))

      await expect(getPage(search)).rejects.toThrow(`NEXT_REDIRECT ${path}`)
      expect(redirect).toHaveBeenCalledExactlyOnceWith(path)
    })

    it.each(['', 'period=6m', 'period=2y'])(
      'does not loop when the default period is refused ("%s")',
      async (search) => {
        const error = new ApiError('GET /api/dashboard', 400)
        loadDashboard.mockRejectedValue(error)

        await expect(getPage(search)).rejects.toBe(error)
        expect(redirect).not.toHaveBeenCalled()
      },
    )
  })

  describe('when the load fails otherwise', () => {
    it.each([
      new ApiError('GET /api/dashboard', 500),
      new ApiError('GET /api/dashboard', 403),
      new TypeError('fetch failed'),
    ])('throws it to the error page of the route: %s', async (error) => {
      loadDashboard.mockRejectedValue(error)

      await expect(getPage()).rejects.toBe(error)
      expect(redirect).not.toHaveBeenCalled()
    })
  })

  it('moves from a state to the dashboard once the API answers again', async () => {
    loadDashboard.mockRejectedValueOnce(new ApiError('GET /api/dashboard', 401))

    const { unmount } = render(await getPage())

    expect(screen.getByRole('alert')).toBeInTheDocument()

    unmount()
    render(await getPage())

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getByText('+158 842,00')).toBeInTheDocument()
  })
})
