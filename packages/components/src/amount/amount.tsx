import clsx from 'clsx'

import styles from './amount.module.css'
import type { AmountProps } from './amount.types'

/**
 * One money figure with its currency, the smallest unit the other components are built from. The app formats the
 * text (locale, sign, currency); the component only sets it on one line and colours a signed net amount. In a headline
 * the currency comes apart as `unit`, and only the figure takes the colour of the sign.
 */
export const Amount = ({ children, unit, tone = 'plain', surface = 'light', className }: AmountProps) => {
  if (unit === undefined) {
    return (
      <span className={clsx(styles.amount, className)} data-surface={surface} data-tone={tone}>
        {children}
      </span>
    )
  }

  return (
    <span className={clsx(styles.headline, className)}>
      <span className={clsx(styles.amount, styles.value)} data-surface={surface} data-tone={tone}>
        {children}
      </span>{' '}
      {/* The space is for the text of the headline; the flex row sets the gap between the two. */}
      <span className={styles.unit} data-surface={surface}>
        {unit}
      </span>
    </span>
  )
}
