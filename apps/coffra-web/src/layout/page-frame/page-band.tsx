import styles from './page-frame.module.css'
import type { PagePartProps } from './page-frame.types'

/** The band of a screen, placed in the page grid. */
export const PageBand = ({ children, busy }: PagePartProps) => (
  <div aria-busy={busy} className={styles.band}>
    <div className={styles.bandInner}>{children}</div>
  </div>
)
