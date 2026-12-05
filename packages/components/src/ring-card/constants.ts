/**
 * The size of the ring of the design: the outer radius, the radius of the hole and the space between two slices. The
 * paths of the slices have to be drawn to it, with the centre of the ring at `0 0`.
 */
export const RING_SIZE = { outer: 88, inner: 60, gap: 2 } as const

/** The view box of a ring of {@link RING_SIZE}. */
export const RING_VIEW_BOX = `${-RING_SIZE.outer} ${-RING_SIZE.outer} ${RING_SIZE.outer * 2} ${RING_SIZE.outer * 2}`

/** The colours of the ranked slices, the largest first. The slice of the rest has the colour `other`. */
export const SERIES_COLORS = [1, 2, 3, 4, 5] as const
