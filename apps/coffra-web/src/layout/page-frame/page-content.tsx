import styles from './page-frame.module.css'
import type { PagePartProps } from './page-frame.types'

/** The light part of a screen, below the band. It sits inside a {@link PageMain}. */
export const PageContent = ({ children, busy, stale }: PagePartProps) => (
  <div aria-busy={busy} className={styles.content} data-stale={stale === true ? 'true' : undefined}>
    <div className={styles.contentInner}>{children}</div>
  </div>
)
