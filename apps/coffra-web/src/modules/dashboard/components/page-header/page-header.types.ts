import type { ReactNode } from 'react'

/**
 * Props of {@link PageHeader}.
 *
 * @property title - the name of the screen
 * @property caption - the line under the title: what the figures of the screen cover; none when there is no window to name
 * @property actionLabel - the verb of the primary action
 * @property children - the controls of the screen, shown before the primary action
 */
export type PageHeaderProps = {
  title: string
  caption?: string | undefined
  actionLabel: string
  children?: ReactNode
}
