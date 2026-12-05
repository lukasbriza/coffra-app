import type { ReactNode } from 'react'

/**
 * Outline of a tile.
 *
 * - `square` — square with rounded corners, in the sum of the band.
 * - `round` — a circle, in the navigation.
 */
export type IconTileShape = 'square' | 'round'

/**
 * Plate of a tile.
 *
 * - `sunken` — on a light surface.
 * - `band` — on the dark band.
 * - `accent` — the current navigation item.
 * - `none` — no plate, only the room of one: a navigation item that is not current.
 */
export type IconTileTone = 'sunken' | 'band' | 'accent' | 'none'

/**
 * Props of {@link IconTile}.
 *
 * @property children - one icon
 * @property shape - the outline of the tile; `square` by default
 * @property tone - the plate of the tile; `sunken` by default
 * @property className - extra class, merged after the base one
 */
export type IconTileProps = {
  children: ReactNode
  shape?: IconTileShape
  tone?: IconTileTone
  className?: string
}
