import clsx from 'clsx'
import { useId } from 'react'

import { Amount } from '../amount'

import styles from './verdict.module.css'
import type { VerdictProps } from './verdict.types'

/**
 * Answers whether more was earned than spent: the answer in words, the net at display size and the window it covers.
 * It sits on the dark band.
 */
export const Verdict = ({ text, amount, caption, children, className }: VerdictProps) => {
  const textId = useId()

  return (
    <section aria-labelledby={textId} className={clsx(styles.verdict, className)}>
      <div className={styles.main}>
        <h2 className={styles.text} id={textId}>
          {text}
        </h2>
        <p className={styles.net}>
          <Amount surface="band" tone={amount.tone} unit={amount.unit}>
            {amount.value}
          </Amount>
        </p>
        <p className={styles.caption}>{caption}</p>
      </div>
      {children}
    </section>
  )
}
