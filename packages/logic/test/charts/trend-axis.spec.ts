import { describe, expect, it } from 'vitest'

import { trendAxis } from '../../src'

describe('trendAxis', () => {
  it.each([
    { name: 'the brief', values: ['52000.0000', '30878.0000'], axis: [60_000, 40_000, 20_000, 0] },
    { name: 'a value on the highest label', values: ['60000.0000'], axis: [60_000, 40_000, 20_000, 0] },
    { name: 'a value just above a label', values: ['60000.0001'], axis: [90_000, 60_000, 30_000, 0] },
    { name: 'only zeros', values: ['0.0000', '0.0000'], axis: [3, 2, 1, 0] },
    { name: 'no values', values: [], axis: [3, 2, 1, 0] },
    { name: 'negative values only', values: ['-10.0000'], axis: [0, -4, -8, -12] },
    { name: 'values on both sides of zero', values: ['5.0000', '-40.0000'], axis: [20, 0, -20, -40] },
  ])('picks round labels for $name', ({ values, axis }) => {
    expect(trendAxis(values)).toEqual(axis.map((label) => `${label}.0000`))
  })
})
