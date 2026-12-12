'use client'

import { useContext } from 'react'

import { PeriodNavigationValueContext } from './period-navigation-context'
import type { PeriodNavigationValue } from './period-navigation-context.types'

/**
 * Gives the change of the period and re-renders when it starts or ends.
 *
 * @returns the change and whether it is on the way
 * @throws {Error} When there is no `PeriodNavigationContext` above.
 */
export const usePeriodNavigationContext = (): PeriodNavigationValue => {
  const value = useContext(PeriodNavigationValueContext)

  if (value === undefined) {
    throw new Error('usePeriodNavigationContext needs a PeriodNavigationContext above')
  }

  return value
}
