import { webTheme } from '@lukasbriza/coffra-theme'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Icon } from '../icon'

import { IconTile } from './icon-tile'

const { palette, shape } = webTheme

describe('IconTile', () => {
  it('holds one icon that is hidden from assistive technology', () => {
    const { container } = render(
      <IconTile>
        <Icon name="overview" />
      </IconTile>,
    )

    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it.each([
    ['sunken', palette.background.sunken],
    ['band', palette.band.track],
    ['accent', palette.accent.primary],
  ] as const)('draws the %s plate', (tone, background) => {
    render(<IconTile tone={tone}>tile</IconTile>)

    expect(screen.getByText('tile')).toHaveStyle({ backgroundColor: background })
  })

  it.each([
    ['square', shape.md],
    ['round', shape.full],
  ] as const)('is %s', (outline, radius) => {
    render(<IconTile shape={outline}>tile</IconTile>)

    expect(screen.getByText('tile')).toHaveStyle({ borderRadius: `${radius}px` })
  })

  it('does not forward its style props to the DOM', () => {
    render(
      <IconTile className="extra" shape="round" tone="accent">
        tile
      </IconTile>,
    )

    const tile = screen.getByText('tile')

    expect(tile).toHaveClass('extra')
    expect(tile).not.toHaveAttribute('shape')
    expect(tile).not.toHaveAttribute('tone')
  })
})
