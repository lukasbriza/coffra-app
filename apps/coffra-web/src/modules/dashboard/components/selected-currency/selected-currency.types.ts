import type { ReactNode } from 'react'

/**
 * The part of the page that shows one currency.
 *
 * @property currency - code of the currency
 * @property content - the part, rendered by the server
 */
export type CurrencyPanel = { currency: string; content: ReactNode }

/**
 * Props of {@link SelectedCurrency}.
 *
 * @property panels - one panel per currency, in the order of the API
 */
export type SelectedCurrencyProps = { panels: CurrencyPanel[] }
