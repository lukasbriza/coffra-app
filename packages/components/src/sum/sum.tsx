import clsx from 'clsx'

import { Icon } from '../icon'
import { IconTile } from '../icon-tile'

import { NO_VALUE, SUM_TERMS } from './constants'
import styles from './sum.module.css'
import type { SumProps } from './sum.types'

/**
 * The terms behind the net of a period: income, expense and the share of the income left. It sits on the dark band,
 * beside the verdict.
 */
export const Sum = ({ income, expense, investable, className }: SumProps) => {
  const terms = { income, expense, investable }

  return (
    <div className={clsx(styles.sum, className)}>
      {SUM_TERMS.map((id) => {
        const { name, caption, value } = terms[id]

        return (
          <div key={id} className={styles.item}>
            <div className={styles.tile}>
              <IconTile tone="band">
                <Icon name={id} />
              </IconTile>
            </div>
            <p className={styles.label}>
              <span className={styles.name}>{name}</span> <span className={styles.caption}>{caption}</span>
            </p>
            <p className={styles.value}>{value ?? NO_VALUE}</p>
          </div>
        )
      })}
    </div>
  )
}
