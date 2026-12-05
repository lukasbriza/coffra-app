'use client'

import { shouldForwardProp, styled } from '@lukasbriza/coffra-styles'
import type { WebTheme } from '@lukasbriza/coffra-theme'

import type { IconTileShape, IconTileTone } from './icon-tile.types'

/**
 * Style props of {@link IconTileRoot}.
 *
 * @property shape - the outline of the tile
 * @property tone - the plate of the tile
 */
type IconTileRootProps = {
  shape: IconTileShape
  tone: IconTileTone
}

/**
 * Picks the colours of a tile.
 *
 * @param theme - the theme to read the colours from
 * @param tone - the plate of the tile
 * @returns the colour of the plate and of the icon on it
 */
const resolveColours = ({ palette }: WebTheme, tone: IconTileTone) =>
  ({
    sunken: { background: palette.background.sunken, color: palette.text.secondary },
    band: { background: palette.band.track, color: palette.band.text.primary },
    accent: { background: palette.accent.primary, color: palette.text.onAccent },
    none: { background: 'none', color: palette.text.secondary },
  })[tone]

/** The plate one icon sits on. */
export const IconTileRoot = styled('span', {
  shouldForwardProp: shouldForwardProp({ forbiddenProps: ['shape', 'tone'] }),
})<IconTileRootProps>(({ theme, shape, tone }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: theme.size.tile,
  height: theme.size.tile,
  flex: 'none',
  borderRadius: shape === 'round' ? theme.shape.full : theme.shape.md,
  ...resolveColours(theme, tone),
}))
