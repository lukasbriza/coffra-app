import { describe, expect, it } from 'vitest'

import { parseDevAccessToken } from '../../../src/lib/env/parse-dev-access-token'

const TOKEN = 'header.payload.signature'

const parseInProduction = () => parseDevAccessToken({ COFFRA_DEV_ACCESS_TOKEN: TOKEN, NODE_ENV: 'production' })

describe('parseDevAccessToken', () => {
  it.each([
    ['missing', {}],
    ['empty', { COFFRA_DEV_ACCESS_TOKEN: '' }],
    ['only white space', { COFFRA_DEV_ACCESS_TOKEN: ' '.repeat(3) }],
  ])('returns undefined when the token is %s', (_name, env) => {
    expect(parseDevAccessToken(env)).toBeUndefined()
  })

  it.each([
    ['development', 'development'],
    ['test', 'test'],
    ['unset', undefined],
  ])('returns the trimmed token when NODE_ENV is %s', (_name, nodeEnv) => {
    expect(parseDevAccessToken({ COFFRA_DEV_ACCESS_TOKEN: `  ${TOKEN}\n`, NODE_ENV: nodeEnv })).toBe(TOKEN)
  })

  it('refuses a token in production, naming the variable and not the value', () => {
    expect(parseInProduction).toThrow('COFFRA_DEV_ACCESS_TOKEN is for development only')
    expect(parseInProduction).toThrow(/^(?!.*header\.payload)/u)
  })

  it.each([
    ['missing', {}],
    ['empty', { COFFRA_DEV_ACCESS_TOKEN: '' }],
  ])('lets production run when the token is %s', (_name, env) => {
    expect(parseDevAccessToken({ ...env, NODE_ENV: 'production' })).toBeUndefined()
  })
})
