// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { LoadingPage } from './loading'

vi.mock('@/i18n/client', () => import('@/mocks/i18n-client.fixture'))
vi.mock('next/navigation', () => ({
  usePathname: () => '/cs',
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams('period=3m'),
}))

describe('LoadingPage', () => {
  it('keeps the real header, with the period of the URL', () => {
    render(<LoadingPage />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
    expect(
      within(screen.getByRole('group', { name: 'controls.period' })).getByRole('button', { pressed: true }),
    ).toHaveTextContent('period.3m')
    expect(screen.getByRole('link', { name: 'addTransaction' })).toBeInTheDocument()
  })

  it('draws a skeleton of every card of the dashboard, hidden from assistive technology', () => {
    const { container } = render(<LoadingPage />)

    // The currency switch, the verdict with its sum, two rings, the trend and two lists.
    expect(container.querySelectorAll('[aria-hidden="true"][inert]')).toHaveLength(7)
    expect(screen.queryByRole('region')).not.toBeInTheDocument()
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('is busy but does not dim anything: the skeleton is no old data', () => {
    const { container } = render(<LoadingPage />)

    expect(container.querySelectorAll('[aria-busy="true"]')).toHaveLength(2)
    expect(container.querySelector('[data-stale]')).toBeNull()
  })
})
