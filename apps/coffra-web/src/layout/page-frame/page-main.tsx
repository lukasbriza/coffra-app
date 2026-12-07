import type { PropsWithChildren } from 'react'

import styles from './page-frame.module.css'

/**
 * The main content of a screen, placed in the page grid: the `main` landmark that holds the band and the content below
 * it, so the title, the verdict and the charts are inside it as well as the lists.
 */
export const PageMain = ({ children }: PropsWithChildren) => <main className={styles.main}>{children}</main>
