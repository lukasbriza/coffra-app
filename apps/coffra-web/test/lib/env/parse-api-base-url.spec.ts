import { describe, expect, it } from 'vitest'

import { parseApiBaseUrl } from '../../../src/lib/env/parse-api-base-url'

describe('parseApiBaseUrl', () => {
  it.each([
    ['without a trailing slash', 'http://localhost:3000', 'http://localhost:3000'],
    ['with a trailing slash', 'http://localhost:3000/', 'http://localhost:3000'],
    ['with surrounding white space', '  https://api.example.com  ', 'https://api.example.com'],
  ])('returns the origin of a valid value %s', (_name, value, expected) => {
    expect(parseApiBaseUrl(value)).toBe(expected)
  })

  it.each([
    ['missing', undefined],
    ['empty', ''],
    ['only white space', ' '.repeat(3)],
  ])('requires the variable when it is %s', (_name, value) => {
    expect(() => parseApiBaseUrl(value)).toThrow('API_BASE_URL is required')
  })

  it('refuses a relative value', () => {
    expect(() => parseApiBaseUrl('/api')).toThrow('must be an absolute URL')
  })

  it('refuses a protocol other than http and https', () => {
    expect(() => parseApiBaseUrl('ftp://localhost:3000')).toThrow('must use http or https')
  })

  it.each([
    ['a path', 'http://localhost:3000/api'],
    ['a query', 'http://localhost:3000/?a=1'],
    ['a hash', 'http://localhost:3000/#top'],
  ])('refuses a value with %s', (_name, value) => {
    expect(() => parseApiBaseUrl(value)).toThrow('must be an origin only')
  })

  it('names the variable in an error, never the value', () => {
    expect(() => parseApiBaseUrl('http://user:secret@localhost:3000/api')).toThrow(/^(?!.*secret).*API_BASE_URL/u)
  })
})
