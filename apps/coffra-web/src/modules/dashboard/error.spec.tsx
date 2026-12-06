// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ErrorPage } from './error'

const { refresh } = vi.hoisted(() => ({ refresh: vi.fn<() => void>() }))

vi.mock('@/i18n/client', () => import('@/mocks/i18n-client.fixture'))
vi.mock('next/navigation', () => ({
  usePathname: () => '/cs',
  useRouter: () => ({ replace: vi.fn(), refresh }),
  useSearchParams: () => new URLSearchParams(),
}))

describe('ErrorPage', () => {
  beforeEach(() => {
    refresh.mockReset()
  })

  it('says the overview could not be loaded, as an alert under the real header', () => {
    render(<ErrorPage error={new Error('boom')} reset={vi.fn()} />)

    expect(screen.getByRole('alert', { name: 'states.failed.title' })).toHaveTextContent('states.failed.text')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('title')
    expect(screen.getByRole('link', { name: 'addTransaction' })).toBeInTheDocument()
  })

  it('never shows the message of the error, its digest, the token or the answer of the server', () => {
    const error = Object.assign(new Error('GET /api/dashboard answered 500: {"token":"eyJsecret"}'), { digest: '4242' })

    const { container } = render(<ErrorPage error={error} reset={vi.fn()} />)

    expect(container).not.toHaveTextContent(/eyJsecret|answered|4242|500|GET/)
  })

  it('asks the server for the page again and renders the route again when the reader retries', () => {
    const reset = vi.fn()

    render(<ErrorPage error={new Error('boom')} reset={reset} />)
    fireEvent.click(screen.getByRole('button', { name: 'states.failed.action' }))

    expect(refresh).toHaveBeenCalledOnce()
    expect(reset).toHaveBeenCalledOnce()
  })
})
