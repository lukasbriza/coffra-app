// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { StateScreen } from './state-screen'

const { search } = vi.hoisted(() => ({ search: { current: '' } }))

vi.mock('@/i18n/client', () => import('@/mocks/i18n-client.fixture'))
vi.mock('next/navigation', () => ({
  usePathname: () => '/cs',
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(search.current),
}))

const getPressed = () =>
  within(screen.getByRole('group', { name: 'controls.period' })).getByRole('button', { pressed: true })

describe('StateScreen', () => {
  beforeEach(() => {
    search.current = ''
  })

  it('keeps the header: the title, the period control and the primary action', () => {
    render(<StateScreen>notice</StateScreen>)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
    expect(screen.getByRole('group', { name: 'controls.period' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'addTransaction' })).toHaveAttribute('aria-disabled', 'true')
  })

  it('shows what it is given under the header and the content on the page', () => {
    render(<StateScreen content={<p>below</p>}>notice</StateScreen>)

    expect(screen.getByText('notice')).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('below')).toBeInTheDocument()
  })

  it('has no currency switch, there is no list of currencies', () => {
    render(<StateScreen>notice</StateScreen>)

    expect(screen.queryByRole('group', { name: 'controls.currency' })).not.toBeInTheDocument()
  })

  it.each([
    ['', 'period.6m'],
    ['period=1y', 'period.1y'],
    ['period=2y', 'period.6m'],
    ['period=3m&period=1y', 'period.6m'],
  ])('takes the period of "%s" from the URL: %s', (query, label) => {
    search.current = query

    render(<StateScreen>notice</StateScreen>)

    expect(getPressed()).toHaveTextContent(label)
  })

  it('prefers the period the server gives over the URL', () => {
    search.current = 'period=1y'

    render(<StateScreen period="3m">notice</StateScreen>)

    expect(getPressed()).toHaveTextContent('period.3m')
  })

  it('shows the caption it is given and none otherwise', () => {
    const { rerender } = render(<StateScreen caption="1. 6. – 30. 11. 2026">notice</StateScreen>)

    expect(screen.getByText('1. 6. – 30. 11. 2026')).toBeInTheDocument()

    rerender(<StateScreen>notice</StateScreen>)

    expect(screen.queryByText('1. 6. – 30. 11. 2026')).not.toBeInTheDocument()
  })

  it('draws no empty line under the title when there is no caption', () => {
    const { container } = render(<StateScreen>notice</StateScreen>)

    expect(container.querySelector('header p')).toBeNull()
  })

  it('gives the whole screen to the band when there is nothing below it', () => {
    render(<StateScreen>notice</StateScreen>)
    const main = screen.getByRole('main')

    expect(main.children).toHaveLength(1)
    expect(main.firstElementChild).toHaveAttribute('data-fill', 'true')
  })

  it('lays the band and the page below it out as usual when there is content', () => {
    render(<StateScreen content={<p>below</p>}>notice</StateScreen>)
    const main = screen.getByRole('main')

    expect(main.children).toHaveLength(2)
    expect(main.firstElementChild).not.toHaveAttribute('data-fill')
  })

  it('says in words that it is loading only while it is busy, outside the busy parts', () => {
    const { rerender } = render(<StateScreen content="below">notice</StateScreen>)

    expect(screen.queryByRole('status')).not.toBeInTheDocument()

    rerender(
      <StateScreen busy content="below">
        notice
      </StateScreen>,
    )

    expect(screen.getByRole('status')).toHaveTextContent('states.loading')
    expect(screen.getByRole('status').closest('[aria-busy]')).toBeNull()
  })

  it('announces that it waits for its data only when it is busy', () => {
    const { container, rerender } = render(<StateScreen content="below">notice</StateScreen>)

    expect(container.querySelector('[aria-busy]')).toBeNull()

    rerender(
      <StateScreen busy content="below">
        notice
      </StateScreen>,
    )

    expect(container.querySelectorAll('[aria-busy="true"]')).toHaveLength(2)
  })
})
