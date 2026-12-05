'use client'

import { SegmentedControl } from '@lukasbriza/coffra-components'

import { usePeriodNavigationContext } from '@/shared/context/period-navigation'

import type { PeriodSwitchProps } from './period-switch.types'

/**
 * Chooses the period of the dashboard. The selected one comes from the server, which read it from the URL, so the
 * switch cannot differ from the data on the page. It moves once the data of the new period arrive.
 */
export const PeriodSwitch = ({ label, options, value }: PeriodSwitchProps) => {
  const { changePeriod } = usePeriodNavigationContext()

  return <SegmentedControl grow label={label} options={options} value={value} onChange={changePeriod} />
}
