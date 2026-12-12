/**
 * Props of {@link CurrencySwitch}.
 *
 * @property label - accessible name of the switch
 * @property currencies - codes of the currencies the page holds, in the order of the API
 */
export type CurrencySwitchProps = {
  label: string
  currencies: readonly string[]
}
