import { color } from '@lukasbriza/coffra-tokens'

const { accent, amount, band, bg, chart, text } = color

/**
 * One row of the Storybook palette page.
 *
 * @property title - the name of the group
 * @property subtitle - the custom properties of the group
 * @property colors - the colours of the group by key
 */
type ColorGroup = {
  title: string
  subtitle: string
  colors: Record<string, string>
}

/**
 * Colours of the design, grouped as `design/DESIGN.md` describes them, for the Storybook palette page.
 */
export const colorDefinition: ColorGroup[] = [
  { title: 'Background', subtitle: '--color-bg-*', colors: bg },
  { title: 'Text', subtitle: '--color-text-*', colors: text },
  { title: 'Accent', subtitle: '--color-accent-*', colors: accent },
  { title: 'Amount', subtitle: '--color-amount-*', colors: amount },
  {
    title: 'Band',
    subtitle: '--color-band-*',
    colors: { bg: band.bg, surface: band.surface, track: band.track, selected: band.selected },
  },
  { title: 'Band text', subtitle: '--color-band-text-*', colors: band.text },
  { title: 'Band amount', subtitle: '--color-band-amount-*', colors: band.amount },
  {
    title: 'Chart categories',
    subtitle: '--color-chart-*',
    colors: {
      series1: chart.series1,
      series2: chart.series2,
      series3: chart.series3,
      series4: chart.series4,
      series5: chart.series5,
      other: chart.other,
    },
  },
  {
    title: 'Chart trend',
    subtitle: '--color-chart-*',
    colors: {
      income: chart.income,
      expense: chart.expense,
      expenseArea: chart.expenseArea,
      gainArea: chart.gainArea,
      lossArea: chart.lossArea,
      grid: chart.grid,
      track: chart.track,
    },
  },
]
