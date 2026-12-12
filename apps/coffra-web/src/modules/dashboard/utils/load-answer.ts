import type { Period } from '@lukasbriza/coffra-logic'

import { ApiError, loadDashboard } from '@/lib/api'

import type { DashboardAnswer } from '../types'

/**
 * Asks the API for the dashboard and tells a refusal from a failure: the API that answers with a status is a state of
 * the screen (a lapsed session), anything else (the network, a bug) is an error the boundary of the route shows.
 *
 * @param period - how far back the dashboard goes
 * @returns the data, or the refusal with its status
 * @throws {Error} When the request fails without an answer of the API.
 */
export const loadAnswer = async (period: Period): Promise<DashboardAnswer> => {
  try {
    return { kind: 'loaded', dashboard: await loadDashboard(period) }
  } catch (error) {
    if (error instanceof ApiError) {
      return { kind: 'refused', error }
    }

    throw error
  }
}
