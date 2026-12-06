import type { Dashboard, Period } from '@lukasbriza/coffra-logic'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/lib/api/api-error'
import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'

import { loadAnswer } from './load-answer'

const { loadDashboard } = vi.hoisted(() => ({ loadDashboard: vi.fn<(period: Period) => Promise<Dashboard>>() }))

vi.mock('@/lib/api', async () => {
  const { ApiError: Refusal } = await import('@/lib/api/api-error')

  return { loadDashboard, ApiError: Refusal }
})

describe('loadAnswer', () => {
  beforeEach(() => {
    loadDashboard.mockReset()
  })

  it('returns the data of the period', async () => {
    loadDashboard.mockResolvedValue(dashboardAnswer)

    await expect(loadAnswer('3m')).resolves.toEqual({ kind: 'loaded', dashboard: dashboardAnswer })
    expect(loadDashboard).toHaveBeenCalledExactlyOnceWith('3m')
  })

  it.each([400, 401, 500])('returns the refusal of status %i instead of throwing it', async (status) => {
    const error = new ApiError('GET /api/dashboard', status)
    loadDashboard.mockRejectedValue(error)

    await expect(loadAnswer('6m')).resolves.toEqual({ kind: 'refused', error })
  })

  it('throws what is not an answer of the API, such as a network failure', async () => {
    loadDashboard.mockRejectedValue(new TypeError('fetch failed'))

    await expect(loadAnswer('6m')).rejects.toThrow('fetch failed')
  })
})
