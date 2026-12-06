import styles from './skeleton.module.css'
import type { SkeletonProps } from './skeleton.types'

/**
 * Turns a component of the design drawn with placeholder text into its own skeleton: the text goes invisible and every
 * line of it becomes a pulsing shape, so the sizes are the real ones. The wrapper takes no box (`display: contents`),
 * so the component stays an item of the grid or the row it stands in. It is hidden from assistive technology and cannot
 * be focused: the page that shows it says it is busy.
 */
export const Skeleton = ({ surface, children }: SkeletonProps) => (
  <div aria-hidden="true" className={styles.skeleton} data-surface={surface} inert>
    {children}
  </div>
)
