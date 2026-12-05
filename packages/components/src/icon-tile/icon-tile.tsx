import clsx from 'clsx'

import styles from './icon-tile.module.css'
import type { IconTileProps } from './icon-tile.types'

/** The round-cornered or round plate an icon sits on, so an icon never floats on its own. */
export const IconTile = ({ children, shape = 'square', tone = 'sunken', className }: IconTileProps) => (
  <span className={clsx(styles.tile, className)} data-shape={shape} data-tone={tone}>
    {children}
  </span>
)
