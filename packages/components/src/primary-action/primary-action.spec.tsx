import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { PrimaryAction } from './primary-action'

describe('PrimaryAction', () => {
  it('is a labelled link that is disabled', () => {
    render(<PrimaryAction>Přidat transakci</PrimaryAction>)

    expect(screen.getByRole('link', { name: 'Přidat transakci' })).toHaveAttribute('aria-disabled', 'true')
  })

  it('cannot be operated: no target and no stop of the Tab key', () => {
    render(<PrimaryAction>Přidat transakci</PrimaryAction>)

    const action = screen.getByRole('link')

    expect(action).not.toHaveAttribute('href')
    expect(action).not.toHaveAttribute('tabindex')
    action.focus()
    expect(action).not.toHaveFocus()
  })

  it('takes an extra class', () => {
    render(<PrimaryAction className="extra">Přidat transakci</PrimaryAction>)

    expect(screen.getByRole('link')).toHaveClass('extra')
  })
})
