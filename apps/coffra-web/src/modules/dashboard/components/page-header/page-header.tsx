import { PrimaryAction } from '@lukasbriza/coffra-components'

import styles from './page-header.module.css'
import type { PageHeaderProps } from './page-header.types'

/**
 * The head of the band: the name of the screen with a line under it, its controls and, on a wide screen, its primary
 * action. Without a caption there is no line at all (an empty one would still add its gap and move the title).
 */
export const PageHeader = ({ title, caption = '', actionLabel, children }: PageHeaderProps) => (
  <header className={styles.header}>
    <div className={styles.titleBlock}>
      <h1 className={styles.title}>{title}</h1>
      {caption === '' ? null : <p className={styles.caption}>{caption}</p>}
    </div>
    <div className={styles.controls}>
      {children}
      <div className={styles.wideAction}>
        <PrimaryAction>{actionLabel}</PrimaryAction>
      </div>
    </div>
  </header>
)
