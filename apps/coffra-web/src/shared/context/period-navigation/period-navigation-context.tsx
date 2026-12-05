'use client'

import type { Period } from '@lukasbriza/coffra-logic'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { createContext, type PropsWithChildren, useMemo, useTransition } from 'react'

import { toQueryWith } from '@/shared/utils'

import type { PeriodNavigationValue } from './period-navigation-context.types'

/** Holds the change of the period. Read it through `usePeriodNavigationContext`. */
export const PeriodNavigationValueContext = createContext<PeriodNavigationValue | undefined>(undefined)

/**
 * Changes the period of the dashboard and shares whether the new data are still on the way. It renders no element, so
 * the page parts inside it stay direct children of the page grid.
 *
 * A change replaces the history entry, like a change of the currency, and keeps the rest of the query.
 */
export const PeriodNavigationContext = ({ children }: PropsWithChildren) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  const value = useMemo(
    () => ({
      isPending,
      changePeriod: (period: Period) => {
        const url = `${pathname}${toQueryWith(searchParams, 'period', period)}`

        startTransition(() => {
          router.replace(url, { scroll: false })
        })
      },
    }),
    [isPending, pathname, router, searchParams],
  )

  return <PeriodNavigationValueContext.Provider value={value}>{children}</PeriodNavigationValueContext.Provider>
}
