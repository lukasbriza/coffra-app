/**
 * What the colour of an amount says.
 *
 * - `plain` — income, expense or a net of zero: no colour of its own, it takes the colour of its parent role.
 * - `positive` — a net amount where more was earned than spent.
 * - `negative` — a net amount where more was spent than earned.
 */
export type AmountTone = 'plain' | 'positive' | 'negative'

/**
 * The surface an amount sits on. A signed amount has its own colours on the dark band.
 */
export type AmountSurface = 'light' | 'band'

/**
 * Props of {@link Amount}.
 *
 * @property children - the amount formatted by the app with its sign and currency (`+158 842,00 Kč`), printed as is;
 *   with `unit`, the figure without its currency (`+158 842,00`)
 * @property unit - the currency of a headline, set smaller beside the figure; with it the amount is a headline of
 *   display size
 * @property tone - the colour of the amount; `plain` by default
 * @property surface - the surface the amount sits on; `light` by default
 * @property className - extra class, merged after the base one
 */
export type AmountProps = {
  children: string
  unit?: string
  tone?: AmountTone
  surface?: AmountSurface
  className?: string
}
