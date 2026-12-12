/**
 * One segment of a segmented control.
 *
 * @property value - what choosing the segment gives
 * @property label - the text of the segment, translated by the app
 */
export type SegmentedOption<Value extends string = string> = {
  value: Value
  label: string
}

/**
 * Props of {@link SegmentedControl}.
 *
 * @property label - accessible name of the group, such as the thing the segments choose
 * @property options - the segments, in order
 * @property value - the value of the selected segment; no segment is selected when it matches none
 * @property onChange - called with the value of a segment that was not selected
 * @property grow - on a narrow screen the control takes the rest of its row and its segments are equally wide;
 *   off by default
 * @property className - extra class of the group
 */
export type SegmentedControlProps<Value extends string = string> = {
  label: string
  options: readonly SegmentedOption<Value>[]
  value: Value
  onChange: (value: Value) => void
  grow?: boolean
  className?: string | undefined
}
