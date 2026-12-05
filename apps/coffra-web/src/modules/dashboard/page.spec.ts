// @vitest-environment jsdom
import type { Dashboard, Period } from '@lukasbriza/coffra-logic'
import { render, screen } from '@testing-library/react'
import type { ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { dashboardAnswer } from '@/lib/api/dashboard-answer.fixture'
import type { WebSearchPageProps } from '@/shared/types'

import { DashboardPage } from './page'

const { loadDashboard, query } = vi.hoisted(() => ({
  loadDashboard: vi.fn<(period: Period) => Promise<Dashboard>>(),
  query: { current: new URLSearchParams() },
}))

vi.mock('@/lib/api', () => ({ loadDashboard }))
vi.mock('@/i18n/server', () => ({ getScopedI18n: () => Promise.resolve((key: string) => key) }))
vi.mock('next/navigation', () => ({ useSearchParams: () => query.current }))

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
    ['', '+158 842,00 Kč'],
    ['currency=XXX', '+158 842,00 Kč'],
    ['currency=eur', '+158 842,00 Kč'],
    ['currency=EUR', '-120,00 €'],
  ])('shows only the currency of "%s": %s', async (search, amount) => {
    await openPage(search)

    expect(screen.getByText(amount)).toBeInTheDocument()
    expect(screen.getAllByText(/Kč|€/)).toHaveLength(1)
  })

  it('puts the title and the primary action above the main content', async () => {
    await openPage()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
    // The stylesheet of the test window can hide the action of the wide layout.
    expect(screen.getByRole('link', { name: 'addTransaction', hidden: true })).toHaveAttribute('aria-disabled', 'true')
    expect(screen.getByRole('main')).toHaveTextContent(/^$/)
  })

  it('shows no amount when no currency has a transaction', async () => {
    loadDashboard.mockResolvedValue({ ...dashboardAnswer, currencies: [] })

    await openPage()

    expect(screen.queryByText(/Kč|€/)).not.toBeInTheDocument()
  })
})
