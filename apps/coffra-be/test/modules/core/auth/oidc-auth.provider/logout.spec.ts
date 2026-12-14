import { ServiceUnavailableException } from '@nestjs/common'
import * as client from 'openid-client'
import { describe, expect, it, vi } from 'vitest'

import { build, ISSUER, useOidcProvider } from './setup'

const POST_LOGOUT_REDIRECT_URI = 'http://localhost:3001/login'

// See setup.ts: the mock is hoisted per file, so every spec of this folder repeats it.
vi.mock('openid-client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('openid-client')>()),
  discovery: vi.fn(),
  authorizationCodeGrant: vi.fn(),
  fetchUserInfo: vi.fn(),
}))

describe('OidcAuthProvider.logout', () => {
  const { withoutEndSession } = useOidcProvider()

  it('builds the end-session URL with the client id and nothing else', async () => {
    const { endSessionUrl } = await build().logout()
    const url = new URL(endSessionUrl ?? '')

    expect(`${url.origin}${url.pathname}`).toBe(`${ISSUER}/logout`)
    expect([...url.searchParams.keys()]).toEqual(['client_id'])
    expect(url.searchParams.get('client_id')).toBe('coffra-be')
  })

  it('adds the page to return to when one is configured', async () => {
    const { endSessionUrl } = await build({ OIDC_POST_LOGOUT_REDIRECT_URI: POST_LOGOUT_REDIRECT_URI }).logout()
    const url = new URL(endSessionUrl ?? '')

    expect(`${url.origin}${url.pathname}`).toBe(`${ISSUER}/logout`)
    expect(Object.fromEntries(url.searchParams)).toEqual({
      client_id: 'coffra-be',
      post_logout_redirect_uri: POST_LOGOUT_REDIRECT_URI,
    })
  })

  it('sends no ID token (it is not kept), with a page to return to or without', async () => {
    const without = await build().logout()
    const withPage = await build({ OIDC_POST_LOGOUT_REDIRECT_URI: POST_LOGOUT_REDIRECT_URI }).logout()

    expect(without.endSessionUrl).not.toContain('id_token_hint')
    expect(withPage.endSessionUrl).not.toContain('id_token_hint')
  })

  it.each([
    ['without a page to return to', ''],
    ['with a page to return to', POST_LOGOUT_REDIRECT_URI],
  ])('answers null when the identity provider has no end-session endpoint, %s', async (_name, uri) => {
    withoutEndSession()

    await expect(build({ OIDC_POST_LOGOUT_REDIRECT_URI: uri }).logout()).resolves.toEqual({ endSessionUrl: null })
  })

  it('reports an unreachable IdP as 503', async () => {
    vi.mocked(client.discovery).mockRejectedValueOnce(new Error('connect ECONNREFUSED 127.0.0.1:8080'))

    await expect(build().logout()).rejects.toBeInstanceOf(ServiceUnavailableException)
  })

  it('does not call the identity provider beyond discovery', async () => {
    await build().logout()

    expect(client.authorizationCodeGrant).not.toHaveBeenCalled()
    expect(client.fetchUserInfo).not.toHaveBeenCalled()
  })
})
