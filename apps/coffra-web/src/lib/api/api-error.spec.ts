import { describe, expect, it } from 'vitest'

import { ApiError } from './api-error'

describe('ApiError', () => {
  it('carries the status and names the request without any answer of the server', () => {
    const error = new ApiError('GET /api/dashboard', 401)

    expect(error).toBeInstanceOf(Error)
    expect(error.status).toBe(401)
    expect(error.message).toBe('GET /api/dashboard answered 401')
    expect(error.name).toBe('ApiError')
  })
})
