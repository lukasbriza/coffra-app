import type { Period } from '@lukasbriza/coffra-logic'

/**
 * What the change of the period gives the parts of the dashboard.
 *
 * @property isPending - whether the data of another period are being loaded
 * @property changePeriod - navigates to a period; the page stays on screen until its data arrive
 */
export type PeriodNavigationValue = {
  isPending: boolean
  changePeriod: (period: Period) => void
}
