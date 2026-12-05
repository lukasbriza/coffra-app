'use client'

import type { PropsWithChildren } from 'react'

import { PageBand } from '@/layout/page-frame'
import { usePeriodNavigationContext } from '@/shared/context/period-navigation'

/** The band of the dashboard, busy while the data of another period are on the way. */
export const BusyPageBand = ({ children }: PropsWithChildren) => {
  const { isPending } = usePeriodNavigationContext()

  return <PageBand busy={isPending}>{children}</PageBand>
}
