'use client'

import { SegmentedControl } from '../segmented-control'

import { Skeleton } from './skeleton'

// Capital letters, as wide as the codes of the currencies they stand for: `ZZZ` is 27.1 px at the size of a segment
// (`CZK` is 26.9) and `SSS` 26.0 (`EUR` is 25.2), so the control is about 1 px wider than the real one, not 7.
const OPTIONS = [
  { value: 'first', label: 'ZZZ' },
  { value: 'second', label: 'SSS' },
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
