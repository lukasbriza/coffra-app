import styles from './page-frame.module.css'
import type { PageBandProps } from './page-frame.types'

/** The band of a screen, at the top of a {@link PageMain}. */
export const PageBand = ({ children, busy, stale, fill }: PageBandProps) => (
  <div
    aria-busy={busy}
    className={styles.band}
    data-fill={fill === true ? 'true' : undefined}
    data-stale={stale === true ? 'true' : undefined}
    data-surface="band"
  >
    <div className={styles.bandInner}>{children}</div>
  </div>
)
