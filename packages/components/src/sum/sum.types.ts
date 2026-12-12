/**
 * One term of the sum, formatted by the app.
 *
 * @property name - what the figure is (`Příjmy`)
 * @property caption - the period the figure covers (`za 6 měsíců`)
 * @property value - the figure: an amount with its currency or a share (`312 000,00 Kč`, `50,9 %`)
 */
export type SumTerm = {
  name: string
  caption: string
  value: string
}

/**
 * Props of {@link Sum}.
 *
 * @property income - the income of the period
 * @property expense - the expense of the period
 * @property investable - the share of the income left; its value is `null` when there is no income
 * @property className - extra class, merged after the base one
 */
export type SumProps = {
  income: SumTerm
  expense: SumTerm
  investable: Omit<SumTerm, 'value'> & { value: string | null }
  className?: string
}
