// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { UiStoreProvider, useUiStore } from '../../src/stores/ui-store-provider'

type SidebarProps = { readonly label: string }

const Sidebar = ({ label }: SidebarProps) => {
  const sidebarOpen = useUiStore((state) => state.sidebarOpen)
  const toggleSidebar = useUiStore((state) => state.toggleSidebar)

  return (
    <button type="button" onClick={toggleSidebar}>
      {`${label}: ${sidebarOpen ? 'open' : 'closed'}`}
    </button>
  )
}

describe('UiStoreProvider', () => {
  it('gives a consumer the state of the store', () => {
    render(
      <UiStoreProvider>
        <Sidebar label="sidebar" />
      </UiStoreProvider>,
    )

    expect(screen.getByRole('button')).toHaveTextContent('sidebar: closed')
  })

  it('re-renders a consumer when the state changes', () => {
    render(
      <UiStoreProvider>
        <Sidebar label="sidebar" />
      </UiStoreProvider>,
    )

    fireEvent.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toHaveTextContent('sidebar: open')
  })

  it('keeps a store per provider instead of sharing one', () => {
    render(
      <>
        <UiStoreProvider>
          <Sidebar label="first" />
        </UiStoreProvider>
        <UiStoreProvider>
          <Sidebar label="second" />
        </UiStoreProvider>
      </>,
    )

    fireEvent.click(screen.getByText('first: closed'))

    expect(screen.getByText('first: open')).toBeInTheDocument()
    expect(screen.getByText('second: closed')).toBeInTheDocument()
  })

  it('refuses a consumer outside the provider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {
      // React logs the error it rethrows from the render; keep the test output clean.
    })

    expect(() => render(<Sidebar label="sidebar" />)).toThrow('useUiStore must be used within a UiStoreProvider')

    consoleError.mockRestore()
  })
})
