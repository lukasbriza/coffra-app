// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { CurrencySwitch } from './currency-switch'

const { navigation, query } = vi.hoisted(() => ({
  navigation: { isPending: false },
  query: { current: new URLSearchParams() },
}))

vi.mock('next/navigation', () => ({ useSearchParams: () => query.current }))
vi.mock('@/shared/context/period-navigation', () => ({ usePeriodNavigationContext: () => navigation }))

const renderSwitch = (search = '', currencies = ['CZK', 'EUR']) => {
  query.current = new URLSearchParams(search)

  return render(<CurrencySwitch currencies={currencies} label="Měna" />)
}

const getPressed = () => screen.getAllByRole('button', { pressed: true }).map((button) => button.textContent)

describe('CurrencySwitch', () => {
  const replaceState = vi.spyOn(globalThis.history, 'replaceState')

  beforeEach(() => {
    navigation.isPending = false
    replaceState.mockClear()
  })

  afterEach(() => {
    globalThis.history.replaceState(null, '', '/')
  })

  it.each([
    ['', 'CZK'],
    ['currency=EUR', 'EUR'],
    ['currency=XXX', 'CZK'],
    ['currency=eur', 'CZK'],
  ])('presses the currency of "%s": %s', (search, currency) => {
    renderSwitch(search)

    expect(getPressed()).toEqual([currency])
  })

  it('rewrites only the currency in the URL, in the same history entry', () => {
    renderSwitch('period=3m')

    fireEvent.click(screen.getByRole('button', { name: 'EUR' }))

    expect(replaceState).toHaveBeenCalledExactlyOnceWith(null, '', '?period=3m&currency=EUR')
  })

  it('ignores a click while another period is loading, which the change of the URL would cancel', () => {
    navigation.isPending = true
    renderSwitch('period=3m')

    fireEvent.click(screen.getByRole('button', { name: 'EUR' }))

    expect(replaceState).not.toHaveBeenCalled()
  })

  it('shows a single currency', () => {
    renderSwitch('', ['EUR'])

    expect(screen.getAllByRole('button')).toHaveLength(1)
    expect(getPressed()).toEqual(['EUR'])
  })

  it('renders nothing without a currency', () => {
    const { container } = renderSwitch('', [])

    expect(container).toBeEmptyDOMElement()
  })
})
