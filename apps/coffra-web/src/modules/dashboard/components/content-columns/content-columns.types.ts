import type { ReactNode } from 'react'

/**
 * Props of {@link ContentColumns}.
 *
 * @property left - the cards of the wide column
 * @property right - the cards of the narrow column
 */
export type ContentColumnsProps = { left: ReactNode; right: ReactNode }
