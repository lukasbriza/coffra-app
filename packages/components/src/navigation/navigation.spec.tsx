import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { Navigation } from './navigation'
import type { NavigationLinkProps, NavigationProps } from './navigation.types'

const renderLink = ({ children, ...link }: NavigationLinkProps) => <a {...link}>{children}</a>

const props: NavigationProps = {
  label: 'Hlavní navigace',
  groupLabel: 'Peníze',
  items: [
    { id: 'overview', href: '/cs', label: 'Přehled', icon: 'overview', current: true },
    { id: 'other', href: '/cs/other', label: 'Jiná', icon: 'overview', current: false },
  ],
  actionLabel: 'Přidat transakci',
  email: 'dev@coffra.local',
  renderLink,
}

// The stylesheet hides the bar of the layout the test window is not in, so queries by role include hidden elements.
const getNavigation = (name: string) => screen.getByRole('navigation', { name, hidden: true })

describe('Navigation', () => {
  it.each(['Peníze', 'Hlavní navigace'])('marks only the current item in the navigation "%s"', (name) => {
    render(<Navigation {...props} />)

    const navigation = within(getNavigation(name))

    expect(navigation.getByRole('link', { name: 'Přehled', hidden: true })).toHaveAttribute('aria-current', 'page')
    expect(navigation.getByRole('link', { name: 'Jiná', hidden: true })).not.toHaveAttribute('aria-current')
  })

  it('passes the target of an item to renderLink', () => {
    const spy = vi.fn(renderLink)

    render(<Navigation {...props} renderLink={spy} />)

    expect(spy).toHaveBeenCalledWith(expect.objectContaining({ href: '/cs', 'aria-current': 'page' }))
  })

  it('shows the signed-in user', () => {
    render(<Navigation {...props} />)

    expect(screen.getByText('dev@coffra.local')).toBeInTheDocument()
  })

  it('shows no user without an e-mail', () => {
    const { email, ...anonymous } = props

    render(<Navigation {...anonymous} />)

    expect(screen.queryByText(/@/)).not.toBeInTheDocument()
  })

  it('always has the primary action, disabled', () => {
    render(<Navigation {...props} />)

    expect(screen.getByRole('link', { name: 'Přidat transakci', hidden: true })).toHaveAttribute(
      'aria-disabled',
      'true',
    )
  })

  it('places the content before the tab bar, so the Tab key reaches the bar after it', () => {
    render(
      <Navigation {...props}>
        <main>content</main>
      </Navigation>,
    )

    const content = screen.getByRole('main')

    expect(content.compareDocumentPosition(getNavigation('Hlavní navigace'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
    expect(getNavigation('Peníze').compareDocumentPosition(content)).toBe(Node.DOCUMENT_POSITION_FOLLOWING)
  })

  it('fails with a clear error without renderLink', () => {
    // React reports the thrown error to the console as well.
    vi.spyOn(console, 'error').mockImplementation(vi.fn())
    const { renderLink: _, ...incomplete } = props

    expect(() => render(<Navigation {...(incomplete as NavigationProps)} />)).toThrow(
      'Navigation needs the renderLink prop',
    )

    vi.restoreAllMocks()
  })
})
