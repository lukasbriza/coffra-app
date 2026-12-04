import type { DashboardMonth } from '../dashboard'

/**
 * The size of a ring.
 *
 * @property outer - the outer radius
 * @property inner - the radius of the hole
 * @property gap - the space between two slices
 */
export type RingSize = { outer: number; inner: number; gap: number }

/**
 * A drawn slice of a ring. Angles are in radians, clockwise from the top, and do not leave the gap out.
 *
 * @property d - the SVG path of the slice, with the centre of the ring at `0 0`
 */
export type RingArc = { startAngle: number; endAngle: number; d: string }

/** The size of the view box the trend is drawn in. */
export type PlotSize = { width: number; height: number }

/** The amounts of one month the trend draws. */
export type TrendMonth = Pick<DashboardMonth, 'income' | 'expense'>

/**
 * One line of the trend as SVG paths.
 *
 * @property line - the line itself
 * @property below - the area between the line and zero
 * @property above - the area between the line and the top of the plot
 */
export type TrendSeries = { line: string; below: string; above: string }

/**
 * The drawn trend.
 *
 * The gain is `income.below` clipped by `expense.above`, the loss is `expense.below` clipped by `income.above`.
 *
 * @property axis - the labels of the axis the paths are drawn to, see `trendAxis`
 */
export type TrendCurve = { axis: string[]; income: TrendSeries; expense: TrendSeries }
