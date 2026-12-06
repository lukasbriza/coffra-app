import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Notice } from './notice'
import { NoticeButton, NoticeLink } from './notice-action'

describe('Notice', () => {
  it('names its region by its title and shows the text', () => {
    render(
      <Notice icon="tray" role="status" title="Žádné příjmy ani výdaje">
        V tomto období nic nepřibylo.
      </Notice>,
    )

    const region = screen.getByRole('status', { name: 'Žádné příjmy ani výdaje' })

    expect(region).toHaveTextContent('V tomto období nic nepřibylo.')
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Žádné příjmy ani výdaje')
  })

  it('is announced as an alert when something went wrong', () => {
    render(
      <Notice icon="warning" role="alert" title="Přehled se nepodařilo načíst">
        Zkus to znovu.
      </Notice>,
    )

    expect(screen.getByRole('alert', { name: 'Přehled se nepodařilo načíst' })).toBeInTheDocument()
  })

  it('has no action unless one is given', () => {
    render(
      <Notice icon="tray" role="status" title="Prázdno">
        Nic.
      </Notice>,
    )

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('hides its icon from assistive technology', () => {
    const { container } = render(
      <Notice icon="lock" role="alert" title="Přihlášení vypršelo">
        Přihlas se.
      </Notice>,
    )

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('gives two notices on one page two different title ids', () => {
    render(
      <>
        <Notice icon="tray" role="status" title="První">
          a
        </Notice>
        <Notice icon="tray" role="status" title="Druhý">
          b
        </Notice>
      </>,
    )

    expect(screen.getByRole('status', { name: 'První' })).toBeInTheDocument()
    expect(screen.getByRole('status', { name: 'Druhý' })).toBeInTheDocument()
  })
})

describe('NoticeButton', () => {
  it('calls what it is given when clicked', async () => {
    const onClick = vi.fn()

    render(<NoticeButton onClick={onClick}>Zkusit znovu</NoticeButton>)
    await userEvent.click(screen.getByRole('button', { name: 'Zkusit znovu' }))

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('is a button that submits nothing', () => {
    render(<NoticeButton onClick={vi.fn()}>Zkusit znovu</NoticeButton>)

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })
})

describe('NoticeLink', () => {
  it('lets the app render the anchor with the target and the look', () => {
    render(
      <NoticeLink
        href="/cs"
        renderLink={({ href, className, children }) => (
          <a className={className} href={href}>
            {children}
          </a>
        )}
      >
        Zpět na úvod
      </NoticeLink>,
    )

    const link = screen.getByRole('link', { name: 'Zpět na úvod' })

    expect(link).toHaveAttribute('href', '/cs')
    expect(link.className).not.toBe('')
  })
})
