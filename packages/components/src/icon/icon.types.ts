import type { ICON_PATHS } from './constants'

/** Name of an icon of the design. */
export type IconName = keyof typeof ICON_PATHS

/**
 * Props of {@link Icon}.
 *
 * @property name - which icon is drawn
 */
export type IconProps = {
  name: IconName
}
