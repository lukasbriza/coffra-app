import { arc, pie } from 'd3-shape'

import { parseAmount } from '../money'

import type { RingArc, RingSize } from './types'

/**
 * Draws the slices of a ring. The angles come from the amounts, because rounded shares need not fill the ring.
 *
 * @param slices - the slices in drawing order, each with a positive amount
 * @param size - the size of the ring
 * @returns one arc for each slice, in the same order
 */
export const ringGeometry = (slices: readonly { amount: string }[], { outer, inner, gap }: RingSize): RingArc[] => {
  const amounts = slices.map(({ amount }) => Number(parseAmount(amount)))
  const toPath = arc()
    .padRadius(outer)
    .padAngle(gap / outer)

  // Without `sort(null)` the largest slice comes first, even when it is the rest.
  return pie()
    .sort(null)(amounts)
    .map(({ startAngle, endAngle }) => ({
      startAngle,
      endAngle,
      d: toPath({ startAngle, endAngle, innerRadius: inner, outerRadius: outer }) ?? '',
    }))
}
