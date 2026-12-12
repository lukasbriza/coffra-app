import clsx from 'clsx'

import styles from './notice.module.css'
import type { NoticeButtonProps, NoticeLinkProps } from './notice.types'

/** The retry of a {@link Notice}: a pill on its surface. */
export const NoticeButton = ({ children, onClick }: NoticeButtonProps) => (
  <button className={clsx(styles.action, styles.button)} type="button" onClick={onClick}>
    {children}
  </button>
)

/** The way back of a {@link Notice}: underlined text. The app renders the anchor with its router. */
export const NoticeLink = ({ href, children, renderLink }: NoticeLinkProps) => (
  <>{renderLink({ href, className: clsx(styles.action, styles.link), children })}</>
)
