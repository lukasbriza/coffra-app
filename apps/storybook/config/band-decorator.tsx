import type { Decorator } from '@storybook/react-vite'

import styles from './band-decorator.module.css'

/**
 * Puts a story on the dark band, for components that sit on `band.bg` in the design.
 * A story opts in with `parameters: { surface: 'band' }`.
 */
export const BandDecorator: Decorator = (Story, { parameters }) =>
  parameters.surface === 'band' ? (
    <div className={styles.band} data-surface="band">
      <Story />
    </div>
  ) : (
    <Story />
  )
