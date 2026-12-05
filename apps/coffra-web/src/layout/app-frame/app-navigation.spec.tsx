// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { AppNavigation } from './app-navigation'
import type { AppNavigationProps } from './app-navigation.types'

const { pathname } = vi.hoisted(() => ({ pathname: { current: '/cs' } }))

vi.mock('next/navigation', () => ({ usePathname: () => pathname.current }))

const props: AppNavigationProps = {
  locale: 'cs',
  label: 'Hlavní navigace',
  groupLabel: 'Peníze',
  overviewLabel: 'Přehled',
  actionLabel: 'Přidat transakci',
  email: 'dev@coffra.local',
  children: <main>content</main>,
}

const getOverviewLink = () => {
  const tabBar = screen.getByRole('navigation', { name: 'Hlavní navigace', hidden: true })

  return within(tabBar).getByRole('link', { name: 'Přehled', hidden: true })
}

describe('AppNavigation', () => {
  it('links the overview to the root of the locale and marks it there', () => {
    pathname.current = '/cs'

    render(<AppNavigation {...props} />)

    expect(getOverviewLink()).toHaveAttribute('href', '/cs')
    expect(getOverviewLink()).toHaveAttribute('aria-current', 'page')
  })

  it('does not mark the overview on another screen', () => {
    pathname.current = '/cs/other'

    render(<AppNavigation {...props} />)

    expect(getOverviewLink()).not.toHaveAttribute('aria-current')
  })
})
