import { describe, expect, it } from 'vitest'

import type { TrendMonth } from '../../src'
import { trendCurve } from '../../src'
import { briefTotals } from '../dashboard/brief-totals'

import { designExpenseLine } from './design-paths'
import { pathNumbers } from './path-numbers'

const SIZE = { width: 600, height: 200 }

/** Reads the points of a path: control points and month points, in order. */
const pathPoints = (path: string) => {
  const numbers = pathNumbers(path)
  return Array.from({ length: numbers.length / 2 }, (_, index) => ({
    x: numbers[2 * index],
    y: numbers[2 * index + 1],
  }))
}

/** Reads the points of a line that belong to a month. */
const monthPoints = (path: string) => pathPoints(path).filter((_, index) => index % 3 === 0)

describe('trendCurve', () => {
  it('draws the months of the brief where the design does', () => {
    const { axis, expense } = trendCurve(briefTotals.trend, SIZE)
    const design = monthPoints(designExpenseLine)
    expect(axis).toEqual(['60000.0000', '40000.0000', '20000.0000', '0.0000'])
    expect(monthPoints(expense.line)).toHaveLength(design.length)
    for (const [index, { x, y }] of monthPoints(expense.line).entries()) {
      expect(x).toBeCloseTo(design[index].x, 1)
      expect(y).toBeCloseTo(design[index].y, 1)
    }
  })

  it('never overshoots a month', () => {
    const months: TrendMonth[] = [0, 1, 60, 59, 59, 0, 30].map((value) => ({
      income: '0.0000',
      expense: `${value}.0000`,
    }))
    const { line } = trendCurve(months, SIZE).expense
    const points = pathPoints(line)
    const ends = monthPoints(line)
    expect(ends).toHaveLength(months.length)
    // A cubic curve stays inside the range of its control points.
    for (const [index, { y: end }] of ends.slice(1).entries()) {
      const start = ends[index].y
      const controls = points.slice(index * 3 + 1, index * 3 + 3).map(({ y }) => y)
      expect(Math.min(...controls)).toBeGreaterThanOrEqual(Math.min(start, end))
      expect(Math.max(...controls)).toBeLessThanOrEqual(Math.max(start, end))
    }
  })

  it('bounds the areas by the line itself, so the gain turns into a loss exactly where the lines cross', () => {
    const months: TrendMonth[] = [
      { income: '30.0000', expense: '0.0000' },
      { income: '0.0000', expense: '30.0000' },
    ]
    const { income, expense } = trendCurve(months, SIZE)
    for (const { line, below, above } of [income, expense]) {
      expect(below.startsWith(line)).toBe(true)
      expect(above.startsWith(line)).toBe(true)
      expect(pathPoints(below).at(-1)?.y).toBe(200)
      expect(pathPoints(above).at(-1)?.y).toBe(0)
    }
  })

  it('draws months of zeros on the zero line', () => {
    const zeros: TrendMonth = { income: '0.0000', expense: '0.0000' }
    const { income, expense } = trendCurve([zeros, zeros, zeros], SIZE)
    expect(pathPoints(income.line).every(({ y }) => y === 200)).toBe(true)
    expect(expense).toEqual(income)
  })
})
