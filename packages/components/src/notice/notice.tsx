import clsx from 'clsx'
import { useId } from 'react'

import { Icon } from '../icon'
import { IconTile } from '../icon-tile'

import styles from './notice.module.css'
import type { NoticeProps } from './notice.types'

/**
 * A message in the place of the data a screen could not show: an empty window, a lapsed session, a failed load. One
 * icon on a tile, what happened, why, and at most one action. It stands on the dark band, under the header of the
 * screen, so the screen's primary action and navigation stay where they are.
 */
export const Notice = ({ icon, title, role, children, action, className }: NoticeProps) => {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className={clsx(styles.notice, className)} role={role}>
      <IconTile tone="band">
        <Icon name={icon} />
      </IconTile>
      <div className={styles.body}>
        <div className={styles.message}>
          <h2 className={styles.title} id={titleId}>
            {title}
          </h2>
          <p className={styles.text}>{children}</p>
        </div>
        {action}
      </div>
    </section>
  )
}
