import type { AmountTone } from '../amount'

/**
 * One line of the trend as SVG paths drawn to `TREND_SIZE`.
 *
 * @property line - the line itself
 * @property below - the area between the line and zero
 * @property above - the area between the line and the top of the plot
 */
export type MonthTrendPaths = { line: string; below: string; above: string }

/**
 * One month of the trend, worded and formatted by the app.
 *
 * @property id - key of the month, unique in its trend
 * @property short - label under the plot (`lis`)
 * @property name - the month in the tooltip (`listopad 2026`)
 * @property income - the income with its currency
 * @property expense - the expense with its currency
 * @property net - the gap between the two with its sign and currency; a `negative` tone draws the legend of a loss
 */
export type MonthTrendMonth = {
  id: string
  short: string
  name: string
  income: string
  expense: string
  net: { value: string; tone: AmountTone }
}

/** What the three marks of the chart are called, in the legend and in the tooltip. */
export type MonthTrendNames = { income: string; expense: string; net: string }

/**
 * The chart of a trend.
 *
 * @property label - accessible name of the drawing; it lists the months
 * @property axis - the four labels of the amount axis, the highest first
 * @property income - paths of the income
 * @property expense - paths of the expense
 * @property months - the months from the oldest, at least two, spread over the width as in the paths
 */
export type MonthTrendChart = {
  label: string
  axis: readonly string[]
  income: MonthTrendPaths
  expense: MonthTrendPaths
  months: readonly MonthTrendMonth[]
}

/**
 * Props of {@link MonthTrend}.
 *
 * @property title - what the card shows (`Po měsících`)
 * @property caption - the months and the currency (`červen – listopad 2026, CZK za měsíc`)
 * @property names - names of the income, the expense and the gap
 * @property chart - the drawn trend
 * @property note - what the reader has to know about the figures
 * @property className - extra class, merged after the base one
 */
export type MonthTrendProps = {
  title: string
  caption: string
  names: MonthTrendNames
  chart: MonthTrendChart
  note: string
  className?: string
}
