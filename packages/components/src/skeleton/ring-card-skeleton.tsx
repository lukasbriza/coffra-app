import { RingCard } from '../ring-card'

import { RING_SLICES, SHARE, shape } from './constants'
import { Skeleton } from './skeleton'

/** The skeleton of one {@link RingCard}. */
export const RingCardSkeleton = () => (
  <Skeleton surface="band">
    <RingCard
      caption={shape(22)}
      chart={{ label: '', centre: { name: shape(8), share: SHARE }, slices: RING_SLICES }}
      emptyText=""
      title={shape(14)}
      total={shape(11)}
    />
  </Skeleton>
)
