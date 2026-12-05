'use client'

import { Navigation, type NavigationLinkProps } from '@lukasbriza/coffra-components'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { AppNavigationProps } from './app-navigation.types'

const renderLink = ({ href, children, 'aria-current': ariaCurrent }: NavigationLinkProps) => (
  <Link aria-current={ariaCurrent} href={href}>
    {children}
  </Link>
)

/**
 * The navigation bound to the router of the app. It is a client component because `renderLink` is a function, which a
 * server component cannot pass on, and because the current item follows the URL.
 *
 * Only the dashboard is listed: the other screens of the design do not exist yet.
 */
export const AppNavigation = ({
  locale,
  label,
  groupLabel,
  overviewLabel,
  actionLabel,
  email,
  children,
}: AppNavigationProps) => {
  const pathname = usePathname()
  const overview = `/${locale}`

  return (
    <Navigation
      actionLabel={actionLabel}
      email={email}
      groupLabel={groupLabel}
      items={[
        { id: 'overview', href: overview, label: overviewLabel, icon: 'overview', current: pathname === overview },
      ]}
      label={label}
      renderLink={renderLink}
    >
      {children}
    </Navigation>
  )
}
