import styles from './page-frame.module.css'
import type { PagePartProps } from './page-frame.types'

/** The main content of a screen, placed in the page grid below the band. */
export const PageContent = ({ children, busy }: PagePartProps) => (
  <main aria-busy={busy} className={styles.content}>
    <div className={styles.contentInner}>{children}</div>
  </main>
)
