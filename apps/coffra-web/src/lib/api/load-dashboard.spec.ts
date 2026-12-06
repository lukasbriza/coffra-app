import type { Dashboard } from '@lukasbriza/coffra-logic'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { dashboardAnswer } from '@/mocks/dashboard-answer.fixture'

import { loadDashboard } from './load-dashboard'

type ApiAnswer = { data?: Dashboard; response: Pick<Response, 'status'> }

const { get } = vi.hoisted(() => ({ get: vi.fn<(path: string, init: unknown) => Promise<ApiAnswer>>() }))

vi.mock('./get-api', () => ({ getApi: () => ({ fetchClient: { GET: get } }) }))

describe('loadDashboard', () => {
  beforeEach(() => {
    get.mockReset()
  })

  it('returns the answer of the API for the period', async () => {
    get.mockResolvedValue({ data: dashboardAnswer, response: { status: 200 } })

    await expect(loadDashboard('3m')).resolves.toEqual(dashboardAnswer)
    expect(get).toHaveBeenCalledExactlyOnceWith('/api/dashboard', { params: { query: { period: '3m' } } })
  })

  it('fails with the status when the API refuses the request', async () => {
    get.mockResolvedValue({ response: { status: 401 } })

    await expect(loadDashboard('6m')).rejects.toThrow('GET /api/dashboard answered 401')
    await expect(loadDashboard('6m')).rejects.toMatchObject({ name: 'ApiError', status: 401 })
  })
})
