'use client'

import { SegmentedControl } from '../segmented-control'

import { Skeleton } from './skeleton'

// Capital letters, as wide as the codes of the currencies they stand for.
const OPTIONS = [
  { value: 'first', label: 'XXX' },
  { value: 'second', label: 'XXX' },
]

const noop = () => {
  // A skeleton chooses nothing.
}

/**
 * The skeleton of a {@link SegmentedControl}, for the control whose segments depend on data (the currencies). It takes
 * the room of the real one, so the header does not change its rows when the data arrive.
 */
export const SegmentedControlSkeleton = () => (
  <Skeleton surface="band">
    <SegmentedControl label="" options={OPTIONS} value="" onChange={noop} />
  </Skeleton>
)
