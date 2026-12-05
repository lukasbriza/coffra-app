'use client'

import { Segment, SegmentedTrack } from './segmented-control.styles'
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
  <SegmentedTrack aria-label={label} className={className} grow={grow} role="group">
    {options.map((option) => {
      const isSelected = option.value === value

      return (
        <Segment
          key={option.value}
          aria-pressed={isSelected}
          type="button"
          onClick={() => {
            if (!isSelected) onChange(option.value)
          }}
        >
          {option.label}
        </Segment>
      )
    })}
  </SegmentedTrack>
)
