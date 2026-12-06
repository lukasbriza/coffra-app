import 'server-only'

import type { Dashboard, Period } from '@lukasbriza/coffra-logic'

import { ApiError } from './api-error'
import { getApi } from './get-api'

/**
 * Loads the totals of the signed-in user for a period, in every currency.
 *
 * @param period - how far back the dashboard goes
 * @returns the answer of the API
 * @throws {ApiError} When the API refuses the request. The message has only the status, never the token or the answer.
 */
export const loadDashboard = async (period: Period): Promise<Dashboard> => {
  const { data, response } = await getApi().fetchClient.GET('/api/dashboard', { params: { query: { period } } })

  if (data === undefined) {
    throw new ApiError('GET /api/dashboard', response.status)
  }

  return data
}
