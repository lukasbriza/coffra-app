import { clsx } from 'clsx'

import { Icon } from '../icon'

import styles from './primary-action.module.css'
import type { PrimaryActionProps } from './primary-action.types'

/**
 * The one action a screen exists to start, always labelled with its verb.
 *
 * It has no target yet: there is no screen to add a transaction on. It is rendered as a disabled link without `href`,
 * so it is announced as one, navigates nowhere and is not a stop of the Tab key.
 */
export const PrimaryAction = ({ children, className }: PrimaryActionProps) => (
  // eslint-disable-next-line jsx-a11y/anchor-is-valid -- a disabled link has no target and no stop of the Tab key
  <a aria-disabled="true" className={clsx(styles.action, className)} role="link">
    <Icon name="plus" />
    {children}
  </a>
)
