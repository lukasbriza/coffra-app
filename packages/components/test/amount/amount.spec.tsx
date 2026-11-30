import { webTheme } from '@lukasbriza/coffra-theme'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Amount } from '../../src'

const { palette } = webTheme

describe('Amount', () => {
  it('prints the formatted text as is, on one line and in tabular numerals', () => {
    render(<Amount>312 000,00 Kč</Amount>)

    const amount = screen.getByText('312 000,00 Kč')

    expect(amount.tagName).toBe('SPAN')
    expect(amount).toHaveStyle({ whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' })
  })

  it('takes the colour of its parent when plain', () => {
    render(
      <p style={{ color: palette.band.text.secondary }}>
        <Amount surface="band">100 800,00 Kč</Amount>
      </p>,
    )

    expect(screen.getByText('100 800,00 Kč')).toHaveStyle({ color: palette.band.text.secondary })
  })

  it.each([
    ['positive', 'light', '+158 842,00 Kč', palette.amount.positive],
    ['negative', 'light', '−12 400,00 Kč', palette.amount.negative],
    ['positive', 'band', '+158 842,00 Kč', palette.band.amount.positive],
    ['negative', 'band', '−12 400,00 Kč', palette.band.amount.negative],
  ] as const)('colours a %s net amount on the %s surface', (tone, surface, text, color) => {
    render(
      <Amount surface={surface} tone={tone}>
        {text}
      </Amount>,
    )

    expect(screen.getByText(text)).toHaveStyle({ color })
  })

  it('does not forward its style props to the DOM', () => {
    render(
      <Amount className="extra" surface="band" tone="positive">
        +1,00 Kč
      </Amount>,
    )

    const amount = screen.getByText('+1,00 Kč')

    expect(amount).toHaveClass('extra')
    expect(amount).not.toHaveAttribute('tone')
    expect(amount).not.toHaveAttribute('surface')
  })
})
