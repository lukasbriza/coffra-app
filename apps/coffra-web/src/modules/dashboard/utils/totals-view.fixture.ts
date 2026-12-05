import { buildDashboardView, type Dashboard, type TotalsDashboardView } from '@lukasbriza/coffra-logic'

import { dashboardAnswer } from '@/lib/api/dashboard-answer.fixture'

/**
 * Builds the view of one currency of an answer.
 *
 * @param currency - code of the currency
 * @param dashboard - the answer of the API
 * @returns the view with totals
 * @throws {Error} When the answer has no currency at all.
 */
export const totalsView = (currency: string, dashboard: Dashboard = dashboardAnswer): TotalsDashboardView => {
  const view = buildDashboardView(dashboard, { currency })

  if (view.kind === 'empty') {
    throw new Error('the fixture has no totals')
  }

  return view
}

/**
 * Builds the view of an answer with a single currency whose totals are given.
 *
 * @param income - decimal string of the income
 * @param expense - decimal string of the expense
 * @param net - decimal string of the net
 * @returns the view in `CZK`
 */
export const czkView = (income: string, expense: string, net: string): TotalsDashboardView =>
  totalsView('CZK', { ...dashboardAnswer, currencies: [{ ...dashboardAnswer.currencies[0], income, expense, net }] })
