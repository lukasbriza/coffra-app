import type { PropsWithChildren } from 'react'

import styles from './page-frame.module.css'

/** The grid of every screen; the parts of a screen place themselves in its areas. */
export const PageFrame = ({ children }: PropsWithChildren) => <div className={styles.frame}>{children}</div>
