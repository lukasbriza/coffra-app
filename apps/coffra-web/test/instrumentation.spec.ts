import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { register } from '../src/instrumentation'

describe('register', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.stubEnv('NEXT_RUNTIME', 'nodejs')
    vi.stubEnv('API_BASE_URL', 'http://localhost:3000')
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('refuses to start in production with a development token', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('COFFRA_DEV_ACCESS_TOKEN', 'header.payload.signature')

    await expect(register()).rejects.toThrow('COFFRA_DEV_ACCESS_TOKEN is for development only')
  })

  it('starts in production without a token', async () => {
    vi.stubEnv('NODE_ENV', 'production')
    vi.stubEnv('COFFRA_DEV_ACCESS_TOKEN', '')

    await expect(register()).resolves.toBeUndefined()
  })

  it('starts in development with a token', async () => {
    vi.stubEnv('NODE_ENV', 'development')
    vi.stubEnv('COFFRA_DEV_ACCESS_TOKEN', 'header.payload.signature')

    await expect(register()).resolves.toBeUndefined()
  })
})
