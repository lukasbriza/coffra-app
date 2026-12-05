import styles from './ring-pair.module.css'
import type { RingPairProps } from './ring-pair.types'

/** Puts the rings of the two sides next to each other at every width. */
export const RingPair = ({ children }: RingPairProps) => <div className={styles.pair}>{children}</div>
