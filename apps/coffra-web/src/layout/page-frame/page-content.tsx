import styles from './page-frame.module.css'
import type { PagePartProps } from './page-frame.types'

/** The main content of a screen, placed in the page grid below the band. */
export const PageContent = ({ children, busy, stale }: PagePartProps) => (
  <main aria-busy={busy} className={styles.content} data-stale={stale === true ? 'true' : undefined}>
    <div className={styles.contentInner}>{children}</div>
  </main>
)
