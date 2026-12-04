'use client'

import { pickCurrency } from '@lukasbriza/coffra-logic'
import { useSearchParams } from 'next/navigation'

import type { SelectedCurrencyProps } from './selected-currency.types'

/**
 * Shows the panel of the currency in the URL (`?currency=`), or the first one when it is missing or unknown. It runs on
 * the client, so a change of the currency calls neither the server nor the API.
 */
export const SelectedCurrency = ({ panels }: SelectedCurrencyProps) => {
  const searchParams = useSearchParams()

  return pickCurrency(panels, searchParams.get('currency'))?.content
}
