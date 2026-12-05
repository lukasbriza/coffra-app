/**
 * The view box of the trend of the design. The paths of the lines and areas have to be drawn to it; the drawing then
 * stretches to the width of its card.
 */
export const TREND_SIZE = { width: 600, height: 200 } as const

/** The view box of a trend of {@link TREND_SIZE}. */
export const TREND_VIEW_BOX = `0 0 ${TREND_SIZE.width} ${TREND_SIZE.height}`

/** The four grid lines, one at the height of every label of the axis. */
export const TREND_GRID = [0, 1, 2, 3]
  .map((line) => `M0 ${Number(((TREND_SIZE.height * line) / 3).toFixed(2))}H${TREND_SIZE.width}`)
  .join('')

/** With more months than this a narrow screen writes the name of every second one only. */
export const MONTH_LABELS_ON_NARROW = 6
