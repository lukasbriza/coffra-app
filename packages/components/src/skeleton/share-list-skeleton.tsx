import { ShareList } from '../share-list'

import { AMOUNT, SHARE, shape } from './constants'
import { Skeleton } from './skeleton'
import type { ShareListSkeletonProps } from './skeleton.types'

/** The skeleton of a {@link ShareList}; the number of rows is data, so the page that knows it passes it. */
export const ShareListSkeleton = ({ rows }: ShareListSkeletonProps) => (
  <Skeleton surface="light">
    <ShareList
      caption={shape(34)}
      emptyText=""
      rows={Array.from({ length: rows }, (_, index) => ({
        id: String(index),
        color: 'other' as const,
        name: shape(16),
        amount: AMOUNT,
        fill: '0%',
        shares: shape(SHARE.length * 4),
      }))}
      title={shape(16)}
    />
  </Skeleton>
)
