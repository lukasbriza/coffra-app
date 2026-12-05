import type { ReactNode } from 'react'

import type { IconName } from '../icon'

/**
 * One screen of the app in the navigation.
 *
 * @property id - stable key of the item
 * @property href - where the item leads, passed to `renderLink`
 * @property label - the name of the screen, translated by the app
 * @property icon - the icon on the tile of the item
 * @property current - whether this is the screen shown
 */
export type NavigationItem = {
  id: string
  href: string
  label: string
  icon: IconName
  current: boolean
}

/**
 * What the app gets to render one link. All of it has to end up on the anchor.
 *
 * @property href - where the link leads
 * @property aria-current - `page` on the current item
 * @property children - the icon tile and the label
 */
export type NavigationLinkProps = {
  href: string
  'aria-current': 'page' | undefined
  children: ReactNode
}

/**
 * Props of {@link Navigation}.
 *
 * @property label - accessible name of the tab bar
 * @property groupLabel - name of the group of money screens, shown in the sidebar
 * @property items - the screens, in order
 * @property actionLabel - the verb of the primary action in the top bar
 * @property email - the signed-in user, shown at the foot of the sidebar; nothing is shown without it
 * @property renderLink - renders one anchor with the router of the app
 * @property children - the content of the screen, placed between the top bar and the tab bar
 */
export type NavigationProps = {
  label: string
  groupLabel: string
  items: readonly NavigationItem[]
  actionLabel: string
  email?: string | undefined
  renderLink: (link: NavigationLinkProps) => ReactNode
  children?: ReactNode
}
