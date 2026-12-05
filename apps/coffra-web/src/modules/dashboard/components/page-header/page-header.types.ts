import type { ReactNode } from 'react'

/**
 * Props of {@link PageHeader}.
 *
 * @property title - the name of the screen
 * @property actionLabel - the verb of the primary action
 * @property children - the controls of the screen, shown before the primary action
 */
export type PageHeaderProps = {
  title: string
  actionLabel: string
  children?: ReactNode
}
