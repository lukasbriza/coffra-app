import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { loadCurrentUser } from './load-current-user'
import type { CurrentUser } from './types'

type ApiAnswer = { data?: CurrentUser; response: Pick<Response, 'status'> }

const { get } = vi.hoisted(() => ({ get: vi.fn<(path: string) => Promise<ApiAnswer>>() }))

vi.mock('./get-api', () => ({ getApi: () => ({ fetchClient: { GET: get } }) }))

const user: CurrentUser = { id: '8f5c1c3e-0000-4000-8000-000000000001', email: 'dev@coffra.local' }

describe('loadCurrentUser', () => {
  const log = vi.fn<(message: string) => void>()

  beforeEach(() => {
    get.mockReset()
    log.mockReset()
    vi.spyOn(console, 'error').mockImplementation(log)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns the user of the token', async () => {
    get.mockResolvedValue({ data: user, response: { status: 200 } })

    await expect(loadCurrentUser()).resolves.toEqual(user)
    expect(get).toHaveBeenCalledExactlyOnceWith('/api/users/me')
    expect(log).not.toHaveBeenCalled()
  })

  it('returns nobody and logs the status when the API refuses the request', async () => {
    get.mockResolvedValue({ response: { status: 401 } })

    await expect(loadCurrentUser()).resolves.toBeUndefined()
    expect(log).toHaveBeenCalledExactlyOnceWith('GET /api/users/me answered 401')
  })

  it('returns nobody and logs only the kind of the error when the API cannot be reached', async () => {
    get.mockRejectedValue(new TypeError('fetch failed for Bearer secret'))

    await expect(loadCurrentUser()).resolves.toBeUndefined()
    expect(log).toHaveBeenCalledExactlyOnceWith('GET /api/users/me failed: TypeError')
  })
})
