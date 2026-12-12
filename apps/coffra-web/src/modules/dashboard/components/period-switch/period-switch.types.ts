import type { SegmentedOption } from '@lukasbriza/coffra-components'
import type { Period } from '@lukasbriza/coffra-logic'

/**
 * Props of {@link PeriodSwitch}.
 *
 * @property label - accessible name of the switch
 * @property options - the periods with their translated names
 * @property value - the period of the data on the page
 */
export type PeriodSwitchProps = {
  label: string
  options: readonly SegmentedOption<Period>[]
  value: Period
}
