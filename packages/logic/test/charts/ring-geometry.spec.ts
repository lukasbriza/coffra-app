import { describe, expect, it } from 'vitest'

import { ringGeometry, ringSlices } from '../../src'
import { briefTotals } from '../dashboard/brief-totals'

import { designExpenseRing } from './design-paths'
import { pathNumbers } from './path-numbers'

const SIZE = { outer: 88, inner: 60, gap: 2 }
const FULL_CIRCLE = 2 * Math.PI

/** Reads the angles at which the outer arc of a drawn slice starts and ends, clockwise from the top. */
const drawnAngles = (path: string, centre: number) => {
  const numbers = pathNumbers(path)
  // M x y A radius radius rotation large-arc sweep x y
  return [numbers.slice(0, 2), numbers.slice(7, 9)].map(
    ([x, y]) => (Math.atan2(x - centre, centre - y) + FULL_CIRCLE) % FULL_CIRCLE,
  )
}

describe('ringGeometry', () => {
  it('draws the expense of the brief at the angles of the design', () => {
    const arcs = ringGeometry(ringSlices(briefTotals, 'expense'), SIZE)
    expect(arcs).toHaveLength(designExpenseRing.length)
    for (const [index, { d }] of arcs.entries()) {
      const [start, end] = drawnAngles(d, 0)
      const [designStart, designEnd] = drawnAngles(designExpenseRing[index], 88)
      // The gap of the design is a little wider at the outer edge, by a fifth of a pixel.
      expect(start).toBeCloseTo(designStart, 2)
      expect(end).toBeCloseTo(designEnd, 2)
    }
  })

  it('fills the whole circle, each slice where the previous one ended', () => {
    const arcs = ringGeometry(ringSlices(briefTotals, 'expense'), SIZE)
    const sum = arcs.reduce((total, { startAngle, endAngle }) => total + endAngle - startAngle, 0)
    expect(sum).toBeCloseTo(FULL_CIRCLE, 10)
    expect(arcs.map(({ startAngle }) => startAngle)).toEqual([0, ...arcs.slice(0, -1).map(({ endAngle }) => endAngle)])
  })

  it('draws a single slice as a full ring without a gap', () => {
    const [{ startAngle, endAngle, d }] = ringGeometry(ringSlices(briefTotals, 'income'), SIZE)
    expect([startAngle, endAngle]).toEqual([0, FULL_CIRCLE])
    // Two half circles outside, two inside.
    expect(d.match(/A/g)).toHaveLength(4)
  })

  it('keeps the order of the slices when the last one is the largest', () => {
    const [first, last] = ringGeometry([{ amount: '1.0000' }, { amount: '3.0000' }], SIZE)
    expect(first.startAngle).toBe(0)
    expect(last.startAngle).toBeCloseTo(FULL_CIRCLE / 4, 10)
  })

  it('is empty without slices', () => {
    expect(ringGeometry([], SIZE)).toEqual([])
  })
})
