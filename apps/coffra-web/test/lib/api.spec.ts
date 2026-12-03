import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const TOKEN = 'header.payload.signature'

/**
 * Loads a fresh `getApi` (the client is a singleton bound to the environment at first use) and returns what the API
 * received on one call.
 *
 * @param token - the value of `COFFRA_DEV_ACCESS_TOKEN`
 * @returns the request the stubbed `fetch` got
 */
const callApi = async (token: string): Promise<Request> => {
  vi.stubEnv('API_BASE_URL', 'http://localhost:3000')
  vi.stubEnv('COFFRA_DEV_ACCESS_TOKEN', token)
  vi.resetModules()

  const fetchStub = vi.fn<(request: Request) => Promise<Response>>(() =>
    Promise.resolve(new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } })),
  )
  vi.stubGlobal('fetch', fetchStub)

  const { getApi } = await import('../../src/lib/api')
  await getApi().fetchClient.GET('/api/users/me')

  expect(fetchStub).toHaveBeenCalledTimes(1)

  return fetchStub.mock.calls[0][0]
}

describe('getApi', () => {
  beforeEach(() => {
    vi.stubEnv('NODE_ENV', 'test')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it('sends the development token as a Bearer header', async () => {
    const request = await callApi(TOKEN)

    expect(request.url).toBe('http://localhost:3000/api/users/me')
    expect(request.headers.get('Authorization')).toBe(`Bearer ${TOKEN}`)
  })

  it('leaves the Authorization header out when there is no token', async () => {
    const request = await callApi('')

    expect(request.headers.has('Authorization')).toBe(false)
  })
})
