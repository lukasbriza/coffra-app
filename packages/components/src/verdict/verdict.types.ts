import type { ReactNode } from 'react'

import type { AmountTone } from '../amount'

/**
 * The net amount of a verdict, formatted by the app.
 *
 * @property value - the signed figure without its currency (`+158 842,00`)
 * @property unit - the currency (`Kč`)
 * @property tone - the colour of the figure, given by its sign
 */
export type VerdictAmount = {
  value: string
  unit: string
  tone: AmountTone
}

/**
 * Props of {@link Verdict}.
 *
 * @property text - the answer in words (`Vydělali jste víc, než jste utratili`)
 * @property amount - the net of the period
 * @property caption - what the net is and the window it covers (`Rozdíl za 6 měsíců, 1. 6. – 30. 11. 2026`)
 * @property children - what stands beside the verdict, the sum on the dashboard; it wraps under when both do not fit
 * @property className - extra class, merged after the base one
 */
export type VerdictProps = {
  text: string
  amount: VerdictAmount
  caption: string
  children?: ReactNode
  className?: string
}
