import clsx from 'clsx'
import { useId } from 'react'

import styles from './ring-card.module.css'
import type { RingCardProps } from './ring-card.types'
import { RingChart } from './ring-chart'

/**
 * One side of the money split by category: its total, a ring of the largest categories and their legend. It sits on the
 * dark band. A side without an amount says so and draws no ring.
 */
export const RingCard = ({ title, caption, total, chart, emptyText, className }: RingCardProps) => {
  const titleId = useId()

  return (
    <article aria-labelledby={titleId} className={clsx(styles.card, className)}>
      <div className={styles.head}>
        <div className={styles.heading}>
          <h3 className={styles.title} id={titleId}>
            {title}
          </h3>
          <p className={styles.caption}>{caption}</p>
        </div>
        <p className={styles.total}>{total}</p>
      </div>
      {chart === null ? <p className={styles.empty}>{emptyText}</p> : <RingChart {...chart} />}
    </article>
  )
}
