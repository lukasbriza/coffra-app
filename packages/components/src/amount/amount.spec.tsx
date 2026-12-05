import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Amount } from './amount'

describe('Amount', () => {
  it('prints the formatted text as is, plain and on a light surface by default', () => {
    render(<Amount>312 000,00 Kč</Amount>)

    const amount = screen.getByText('312 000,00 Kč')

    expect(amount.tagName).toBe('SPAN')
    expect(amount).toHaveAttribute('data-tone', 'plain')
    expect(amount).toHaveAttribute('data-surface', 'light')
  })

  it.each([
    ['positive', 'light', '+158 842,00 Kč'],
    ['negative', 'light', '−12 400,00 Kč'],
    ['positive', 'band', '+158 842,00 Kč'],
    ['negative', 'band', '−12 400,00 Kč'],
  ] as const)('marks a %s net amount on the %s surface', (tone, surface, text) => {
    render(
      <Amount surface={surface} tone={tone}>
        {text}
      </Amount>,
    )

    expect(screen.getByText(text)).toHaveAttribute('data-tone', tone)
    expect(screen.getByText(text)).toHaveAttribute('data-surface', surface)
  })

  it('takes an extra class', () => {
    render(<Amount className="extra">+1,00 Kč</Amount>)

    expect(screen.getByText('+1,00 Kč')).toHaveClass('extra')
  })
})

describe('Amount as a headline', () => {
  it('sets the currency apart from the figure and keeps a space in the text', () => {
    const { container } = render(<Amount unit="Kč">+158 842,00</Amount>)

    expect(screen.getByText('+158 842,00')).not.toBe(screen.getByText('Kč'))
    expect(container).toHaveTextContent('+158 842,00 Kč')
  })

  it('marks only the figure with the tone, both with the surface', () => {
    render(
      <Amount surface="band" tone="positive" unit="Kč">
        +1,00
      </Amount>,
    )

    expect(screen.getByText('+1,00')).toHaveAttribute('data-tone', 'positive')
    expect(screen.getByText('Kč')).not.toHaveAttribute('data-tone')
    expect(screen.getByText('Kč')).toHaveAttribute('data-surface', 'band')
  })

  it('takes an extra class', () => {
    const { container } = render(
      <Amount className="extra" unit="Kč">
        -1,00
      </Amount>,
    )

    expect(container.firstChild).toHaveClass('extra')
  })
})
