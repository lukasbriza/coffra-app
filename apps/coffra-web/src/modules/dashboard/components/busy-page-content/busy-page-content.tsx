'use client'

import type { PropsWithChildren } from 'react'

import { PageContent } from '@/layout/page-frame'
import { usePeriodNavigationContext } from '@/shared/context/period-navigation'

/** The content of the dashboard, busy and dimmed while the data of another period are on the way. */
export const BusyPageContent = ({ children }: PropsWithChildren) => {
  const { isPending } = usePeriodNavigationContext()

  return (
    <PageContent busy={isPending} stale={isPending}>
      {children}
    </PageContent>
  )
}
