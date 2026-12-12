import { area, curveMonotoneX, line } from 'd3-shape'

import { parseAmount } from '../money'

import { trendAxis } from './trend-axis'
import type { PlotSize, TrendCurve, TrendMonth, TrendSeries } from './types'

/**
 * Draws the income and the expense month by month, as smooth lines that never overshoot a month.
 *
 * @param months - the months from the oldest, at least two; they spread evenly over the whole width
 * @param size - the size of the view box
 */
export const trendCurve = (months: readonly TrendMonth[], { width, height }: PlotSize): TrendCurve => {
  const axis = trendAxis(months.flatMap(({ income, expense }) => [income, expense]))
  const top = parseAmount(axis[0])
  const bottom = parseAmount(axis[3])

  const toX = (_: string, index: number) => (width * index) / (months.length - 1)
  const toY = (value: string) => (height * Number(top - parseAmount(value))) / Number(top - bottom)
  const toSeries = (values: string[]): TrendSeries => ({
    line: line(toX, toY).curve(curveMonotoneX)(values) ?? '',
    below: area(toX, toY('0.0000'), toY).curve(curveMonotoneX)(values) ?? '',
    above: area(toX, 0, toY).curve(curveMonotoneX)(values) ?? '',
  })

  return {
    axis,
    income: toSeries(months.map(({ income }) => income)),
    expense: toSeries(months.map(({ expense }) => expense)),
  }
}
