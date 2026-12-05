import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Verdict } from './verdict'
import type { VerdictProps } from './verdict.types'

const props: VerdictProps = {
  text: 'Vydělali jste víc, než jste utratili',
  amount: { value: '+158 842,00', unit: 'Kč', tone: 'positive' },
  caption: 'Rozdíl za 6 měsíců, 1. 6. – 30. 11. 2026',
}

describe('Verdict', () => {
  it('is a region named by the answer, with the net and the window in it', () => {
    render(<Verdict {...props} />)

    const region = screen.getByRole('region', { name: props.text })

    expect(within(region).getByRole('heading', { level: 2 })).toHaveTextContent(props.text)
    expect(region).toHaveTextContent('+158 842,00 Kč')
    expect(region).toHaveTextContent(props.caption)
  })

  it.each(['positive', 'negative'] as const)('marks a %s net for the dark band', (tone) => {
    render(<Verdict {...props} amount={{ ...props.amount, tone }} />)

    expect(screen.getByText('+158 842,00')).toHaveAttribute('data-tone', tone)
    expect(screen.getByText('+158 842,00')).toHaveAttribute('data-surface', 'band')
  })

  it('shows what stands beside it inside the region', () => {
    render(
      <Verdict {...props}>
        <p>beside</p>
      </Verdict>,
    )

    expect(within(screen.getByRole('region')).getByText('beside')).toBeInTheDocument()
  })
})
