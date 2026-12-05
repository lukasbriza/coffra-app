'use client'

import { SegmentedControl } from '@lukasbriza/coffra-components'
import { pickCurrency } from '@lukasbriza/coffra-logic'
import { useSearchParams } from 'next/navigation'

import { usePeriodNavigationContext } from '@/shared/context/period-navigation'
import { toQueryWith } from '@/shared/utils'

import type { CurrencySwitchProps } from './currency-switch.types'

/**
 * Chooses the currency of the page. It only rewrites `?currency=` in the history, without the router: the page already
 * holds every currency, so neither the server nor the API is called. With a single currency it still shows, so the page
 * always says which currency it is in; without any it renders nothing.
 * While another period is loading, a click does nothing.
 */
export const CurrencySwitch = ({ label, currencies }: CurrencySwitchProps) => {
  const searchParams = useSearchParams()
  const { isPending } = usePeriodNavigationContext()
  const selected = pickCurrency(
    currencies.map((currency) => ({ currency })),
    searchParams.get('currency'),
  )

  if (selected === undefined) {
    return null
  }

  const handleChange = (currency: string) => {
    // The router drops a pending navigation when the history changes under it: the new period would be lost.
    if (isPending) return

    globalThis.history.replaceState(null, '', toQueryWith(searchParams, 'currency', currency))
  }

  return (
    <SegmentedControl
      label={label}
      options={currencies.map((currency) => ({ value: currency, label: currency }))}
      value={selected.currency}
      onChange={handleChange}
    />
  )
}
