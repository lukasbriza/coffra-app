import { describe, expect, it } from 'vitest'

import { toQueryWith } from './to-query-with'

describe('toQueryWith', () => {
  it.each([
    ['', '?period=3m'],
    ['period=1y', '?period=3m'],
    ['period=1y&period=6m', '?period=3m'],
    ['currency=EUR', '?currency=EUR&period=3m'],
    ['currency=EUR&period=1y', '?currency=EUR&period=3m'],
  ])('sets the period in "%s": %s', (search, query) => {
    expect(toQueryWith(new URLSearchParams(search), 'period', '3m')).toBe(query)
  })

  it('leaves the current query as it was', () => {
    const searchParams = new URLSearchParams('period=1y')

    toQueryWith(searchParams, 'period', '3m')

    expect(searchParams.toString()).toBe('period=1y')
  })
})
