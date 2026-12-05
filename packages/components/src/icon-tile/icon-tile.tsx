'use client'

import { IconTileRoot } from './icon-tile.styles'
import type { IconTileProps } from './icon-tile.types'

/** The round-cornered or round plate an icon sits on, so an icon never floats on its own. */
export const IconTile = ({ children, shape = 'square', tone = 'sunken', className }: IconTileProps) => (
  <IconTileRoot className={className} shape={shape} tone={tone}>
    {children}
  </IconTileRoot>
)
