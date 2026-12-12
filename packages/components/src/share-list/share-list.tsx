import clsx from 'clsx'
import { useId } from 'react'

import styles from './share-list.module.css'
import type { ShareListProps } from './share-list.types'
import { ShareRow } from './share-row'

/**
 * Every category of one side of the money with its amount and share, in the order the app ranked them: the detail behind
 * a ring chart. A card of the light content.
 */
export const ShareList = ({ title, caption, rows, emptyText, className }: ShareListProps) => {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={clsx(styles.card, className)}>
      <div className={styles.head}>
        <div className={styles.heading}>
          <h2 className={styles.title} id={titleId}>
            {title}
          </h2>
          <p className={styles.caption}>{caption}</p>
        </div>
      </div>
      {rows.length === 0 ? (
        <p className={styles.empty}>{emptyText}</p>
      ) : (
        <ol className={styles.list}>
          {rows.map(({ id, ...row }) => (
            <ShareRow key={id} {...row} />
          ))}
        </ol>
      )}
    </section>
  )
}
