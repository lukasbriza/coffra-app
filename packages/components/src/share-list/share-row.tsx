import { Amount } from '../amount'

import { ROW_LAYERS } from './constants'
import styles from './share-list.module.css'
import type { ShareListRow } from './share-list.types'

/** One category: its key, name and amount on the first line, the bar with the shares on the second. */
export const ShareRow = ({ color, uncategorized = false, name, amount, fill, shares }: Omit<ShareListRow, 'id'>) => {
  const rankLayer = color === 'other' ? ROW_LAYERS.other : ROW_LAYERS.ranked

  return (
    <li className={styles.row} data-layer={uncategorized ? ROW_LAYERS.uncategorized : rankLayer}>
      <div className={styles.line}>
        <span className={styles.key} data-color={color} />
        {/* A long name is cut; the pointer still gets the whole of it. */}
        <span className={styles.name} data-uncategorized={uncategorized || undefined} title={name}>
          {name}
        </span>{' '}
        <span className={styles.amount}>
          <Amount>{amount}</Amount>
        </span>
      </div>{' '}
      <div className={styles.line}>
        <span className={styles.indent} />
        <span className={styles.bar}>
          {/* The width is the share of the category: data, not a style of the design. */}
          <span className={styles.fill} data-color={color} style={{ width: fill }} />
        </span>
        <span className={styles.shares}>{shares}</span>
      </div>
    </li>
  )
}
