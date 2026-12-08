import { MAIN_ID } from '../page-frame'

import styles from './skip-link.module.css'

/**
 * The first stop of the Tab key on every screen: past the navigation, straight to the main content. Out of sight until
 * it has the focus.
 *
 * @param props - `label`, the words of the link
 */
export const SkipLink = ({ label }: { label: string }) => (
  <a className={styles.link} href={`#${MAIN_ID}`}>
    {label}
  </a>
)
