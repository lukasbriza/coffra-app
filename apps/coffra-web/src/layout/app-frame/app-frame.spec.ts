// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import { createElement, type ReactElement } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import type { CurrentUser } from '@/lib/api'
import type { WebPageProps } from '@/shared/types'

import { AppFrame } from './app-frame'

const { loadCurrentUser } = vi.hoisted(() => ({ loadCurrentUser: vi.fn<() => Promise<CurrentUser | undefined>>() }))

vi.mock('@/lib/api', () => ({ loadCurrentUser }))
vi.mock('@/i18n/server', () => ({ getScopedI18n: () => Promise.resolve((key: string) => key) }))
vi.mock('next/navigation', () => ({ usePathname: () => '/cs' }))

const callFrame = AppFrame as (props: WebPageProps & { children: ReactElement }) => Promise<ReactElement>

const openFrame = async () => {
  const frame = await callFrame({
    params: Promise.resolve({ locale: 'cs' }),
    children: createElement('main', null, 'content'),
  })
  render(frame)
}

describe('AppFrame', () => {
  beforeEach(() => {
    loadCurrentUser.mockReset()
  })

  it('shows the e-mail of the signed-in user around the screen', async () => {
    loadCurrentUser.mockResolvedValue({ id: '8f5c1c3e-0000-4000-8000-000000000001', email: 'dev@coffra.local' })

    await openFrame()

    expect(screen.getByText('dev@coffra.local')).toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent('content')
  })

  it('starts with a link past the navigation to the main content', async () => {
    loadCurrentUser.mockResolvedValue({ id: '8f5c1c3e-0000-4000-8000-000000000001', email: 'dev@coffra.local' })

    await openFrame()

    const [first] = screen.getAllByRole('link')

    expect(first).toHaveAccessibleName('skip')
    expect(first).toHaveAttribute('href', '#main-content')
  })

  it('renders the screen without a user', async () => {
    const nobody: CurrentUser | undefined = undefined
    loadCurrentUser.mockResolvedValue(nobody)

    await openFrame()

    expect(screen.queryByText(/@/)).not.toBeInTheDocument()
    expect(screen.getByRole('main')).toHaveTextContent('content')
  })
})
