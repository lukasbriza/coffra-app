import type { ReactNode } from 'react'

import type { Locale } from '@/i18n/config'

/**
 * Props of {@link AppNavigation}.
 *
 * @property locale - locale of the page, the first segment of every link
 * @property label - accessible name of the tab bar
 * @property groupLabel - name of the group of money screens
 * @property overviewLabel - name of the dashboard
 * @property actionLabel - the verb of the primary action
 * @property email - the signed-in user, when known
 * @property children - the content of the screen
 */
export type AppNavigationProps = {
  locale: Locale
  label: string
  groupLabel: string
  overviewLabel: string
  actionLabel: string
  email: string | undefined
  children: ReactNode
}
