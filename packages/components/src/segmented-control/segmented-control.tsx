'use client'

import { clsx } from 'clsx'

import styles from './segmented-control.module.css'
import type { SegmentedControlProps } from './segmented-control.types'

/**
 * Picks one value from a short closed list: a group of buttons on the dark band, the selected one pressed.
 *
 * It is controlled: the selection moves only when `value` changes. A click on the selected segment does nothing.
 */
export const SegmentedControl = <Value extends string>({
  label,
  options,
  value,
  onChange,
  grow = false,
  className,
}: SegmentedControlProps<Value>) => (
  <div aria-label={label} className={clsx(styles.track, className)} data-grow={grow || undefined} role="group">
    {options.map((option) => {
      const isSelected = option.value === value

      return (
        <button
          key={option.value}
          aria-pressed={isSelected}
          className={styles.segment}
          type="button"
          onClick={() => {
            if (!isSelected) onChange(option.value)
          }}
        >
          {option.label}
        </button>
      )
    })}
  </div>
)
