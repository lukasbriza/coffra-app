import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Icon } from '../icon'

import { IconTile } from './icon-tile'

describe('IconTile', () => {
  it('holds one icon that is hidden from assistive technology', () => {
    const { container } = render(
      <IconTile>
        <Icon name="overview" />
      </IconTile>,
    )

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('is a square sunken plate by default', () => {
    render(<IconTile>tile</IconTile>)

    expect(screen.getByText('tile')).toHaveAttribute('data-shape', 'square')
    expect(screen.getByText('tile')).toHaveAttribute('data-tone', 'sunken')
  })

  it('marks its shape and tone for the stylesheet and takes an extra class', () => {
    render(
      <IconTile className="extra" shape="round" tone="accent">
        tile
      </IconTile>,
    )

    const tile = screen.getByText('tile')

    expect(tile).toHaveClass('extra')
    expect(tile).toHaveAttribute('data-shape', 'round')
    expect(tile).toHaveAttribute('data-tone', 'accent')
  })
})
