import { describe, expect, it } from 'vitest'

import { toDefaultPeriodPath } from './to-default-period-path'

describe('toDefaultPeriodPath', () => {
  it.each([
    ['cs', undefined, '/cs?period=6m'],
    ['en', 'EUR', '/en?period=6m&currency=EUR'],
    ['cs', ['CZK', 'EUR'], '/cs?period=6m'],
    ['cs', 'a&b=c', '/cs?period=6m&currency=a%26b%3Dc'],
  ] as const)('sends %s with the currency %j to %s', (locale, currency, path) => {
    expect(toDefaultPeriodPath(locale, currency as string | string[] | undefined)).toBe(path)
  })
})
