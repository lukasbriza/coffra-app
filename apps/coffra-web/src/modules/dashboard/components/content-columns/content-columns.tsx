import styles from './content-columns.module.css'
import type { ContentColumnsProps } from './content-columns.types'

/** The two columns of the content below the band: a wide one and a narrower one, under each other on a small screen. */
export const ContentColumns = ({ left, right }: ContentColumnsProps) => (
  <div className={styles.columns}>
    <div className={styles.column}>{left}</div>
    {right === undefined ? null : <div className={styles.column}>{right}</div>}
  </div>
)
