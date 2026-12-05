import type { Dashboard } from '../../src'

import { briefTotals } from './brief-totals'
import { spendingTotals } from './spending-totals'

/** The answer of the API for the design brief: the CZK totals, and a second currency with spending only. */
export const briefDashboard: Dashboard = {
  period: '6m',
  from: '2026-06-01',
  to: '2026-11-30',
  currencies: [briefTotals, { ...spendingTotals([['Cestování', '120.0000']]), currency: 'EUR' }],
}
