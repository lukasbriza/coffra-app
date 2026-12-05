'use client'

import { ICON_PATHS } from './constants'
import { IconRoot } from './icon.styles'
import type { IconProps } from './icon.types'

/**
 * One icon of the design. It is decoration: the control or the text next to it carries the meaning, so it is hidden
 * from assistive technology.
 */
export const Icon = ({ name }: IconProps) => (
  <IconRoot aria-hidden="true" data-icon={name} viewBox="0 0 24 24">
    <path d={ICON_PATHS[name]} />
  </IconRoot>
)
